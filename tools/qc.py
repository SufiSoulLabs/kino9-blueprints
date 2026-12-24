#!/usr/bin/env python3
"""Post-render MP4 quality gate adapted from exhibit-b/docs/handbook.md (standalone, zero Exhibit-B coupling).

Usage:
  /usr/bin/python3 tools/qc.py path/to/reel.mp4 [more.mp4 ...]   # exit 1 on failure

Checks:
  - Integrated loudness: -16 +/- 1 LUFS (-17.0 .. -15.0)
  - True peak: <= -1.0 dBTP
  - Instagram compression survival: re-encode opening (0..5s) + midpoint (if dur >= 10s) at 3.2-3.5 Mbps H.264
    and verify worst-window SSIM >= 0.90 (catches fine grain/weave turning into mush on social upload)
  - Motion telemetry (report only): % still frames and longest frozen hold on blurred thumbnail
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path
import numpy as np

LIMITS = {"lufs": (-17.0, -15.0), "tp_max": -1.0, "ssim_min": 0.90}


def ff(*args):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *args], capture_output=True, text=True).stderr


def probe_duration(p):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)],
        capture_output=True,
        text=True,
        check=True,
    ).stdout
    return float(out.strip())


def loudness(p):
    err = ff("-i", str(p), "-af", "ebur128=peak=true", "-f", "null", "-")
    i_matches = re.findall(r"I:\s+(-?[\d.]+) LUFS", err)
    p_matches = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", err)
    if not i_matches or not p_matches:
        raise RuntimeError(f"Could not measure loudness for {p} (missing audio stream?)")
    return float(i_matches[-1]), float(p_matches[-1])


def motion_report(p, dur, w=27, h=48):
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(p), "-vf", f"fps=30,gblur=sigma=6,scale={w}:{h}:flags=area,format=gray", "-f", "rawvideo", "-"],
        capture_output=True,
    ).stdout
    frames = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.float32)
    if len(frames) < 4:
        return 0.0, 0.0, 0.0
    tail_frames = int(min(2.0, dur * 0.2) * 30)
    diffs = np.abs(np.diff(frames, axis=0)).mean((1, 2))
    if tail_frames > 0 and len(diffs) > tail_frames + 5:
        diffs = diffs[:-tail_frames]
    still = diffs < 0.2
    run = best = at = 0
    for idx, is_still in enumerate(still):
        run = run + 1 if is_still else 0
        if run > best:
            best, at = run, idx - run + 1
    return round(float(still.mean() * 100.0), 1), round(best / 30.0, 2), round(at / 30.0, 2)


def ig_reencode_ssim(p, start=0.0, dur=5.0):
    with tempfile.TemporaryDirectory() as td:
        ig_mp4 = str(Path(td) / "ig_3500k.mp4")
        subprocess.run(
            [
                "ffmpeg", "-v", "error", "-y",
                "-ss", str(start), "-t", str(dur), "-i", str(p),
                "-c:v", "libx264", "-preset", "veryfast",
                "-b:v", "3200k", "-maxrate", "3500k", "-bufsize", "6400k",
                "-an", ig_mp4,
            ],
            check=True,
        )
        err = ff("-ss", str(start), "-t", str(dur), "-i", str(p), "-i", ig_mp4, "-lavfi", "ssim", "-f", "null", "-")
        matches = re.findall(r"All:([\d.]+)", err)
        return float(matches[-1])


def check_file(p):
    dur = probe_duration(p)
    lufs, tp = loudness(p)
    still_pct, max_hold_s, max_hold_at = motion_report(p, dur)
    win = min(5.0, max(1.0, dur - 0.1))
    s_open = ig_reencode_ssim(p, 0.0, win)
    s_mid = ig_reencode_ssim(p, max(0.0, dur * 0.45), min(4.0, dur * 0.4)) if dur >= 10.0 else None

    fails = []
    if not (LIMITS["lufs"][0] <= lufs <= LIMITS["lufs"][1]):
        fails.append(f"loudness {lufs:.1f} LUFS outside [{LIMITS['lufs'][0]}, {LIMITS['lufs'][1]}]")
    if tp > LIMITS["tp_max"]:
        fails.append(f"true peak {tp:.1f} dBTP > {LIMITS['tp_max']}")
    for label, val in (("open", s_open), ("mid", s_mid)):
        if val is not None and val < LIMITS["ssim_min"]:
            fails.append(f"IG 3.5Mbps SSIM {val:.4f} < {LIMITS['ssim_min']} ({label})")

    return {
        "file": str(p),
        "duration_s": round(dur, 2),
        "lufs": lufs,
        "true_peak_dbfs": tp,
        "still_pct": still_pct,
        "max_hold_s": max_hold_s,
        "max_hold_at_s": max_hold_at,
        "ssim_ig_open": round(s_open, 4),
        "ssim_ig_mid": round(s_mid, 4) if s_mid is not None else None,
        "fails": fails,
    }


def main():
    if len(sys.argv) < 2:
        print("Usage: python3 tools/qc.py <reel.mp4> [more.mp4 ...]", file=sys.stderr)
        sys.exit(2)
    bad = False
    for p in sys.argv[1:]:
        rep = check_file(p)
        print(json.dumps(rep))
        bad |= bool(rep["fails"])
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()

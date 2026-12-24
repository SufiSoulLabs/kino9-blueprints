// Step 3 Finalist A: Cloisonne Enamel & Brass Relief — finished Frame 0, lit, with physical weight
K.scene(0, TL.duration, root => {
  K.el(root, { src: 'assets/ground.png' });

  // Top Phone-Safe Editorial Opening (strictly inside x=64..888, y=270..430)
  K.el(root, {
    text: '1822 · FRESNEL LENS',
    x: 84, y: 282, w: 780, read: true,
    css: 'font:600 22px "IBM Plex Mono",monospace;letter-spacing:0.18em;color:#CFA760;'
  });
  K.el(root, {
    html: 'One candle. <span style="font-style:italic;color:#E6A942">Twenty miles.</span>',
    x: 84, y: 318, w: 780, read: true,
    css: 'font:700 62px Newsreader,serif;line-height:1.08;color:#F4EDE0;letter-spacing:-0.01em;'
  });

  // Main Hero Object: isolated circular cloisonne medallion with real dual drop-shadow weight (top-left key light)
  const med = K.el(root, {
    src: 'assets/medallion.png',
    x: 112, y: 422, w: 728, h: 728,
    css: 'filter:drop-shadow(6px 10px 8px rgba(4,6,10,0.72)) drop-shadow(22px 34px 36px rgba(4,6,10,0.68));'
  });

  // Engraved brushed-brass specimen plaque resting cleanly beside lower-left rim (never touching caption rail!)
  const plaque = K.el(root, {
    src: 'assets/plaque.png',
    x: 88, y: 1122, w: 316, h: 62, rot: -1.4, read: true,
    css: 'filter:drop-shadow(3px 5px 5px rgba(4,6,10,0.65)) drop-shadow(10px 16px 18px rgba(4,6,10,0.48));'
  });

  return t => {
    K.camera(root, 1 + 0.018 * K.lin(t, 0, TL.duration), 476, 780);
    // Gentle weight settle on plaque (already landed at t=0 for Frame 0!)
    plaque.style.opacity = '1';
    med.style.opacity = '1';
  };
});

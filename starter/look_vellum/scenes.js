// Step 3 Finalist B: Architectural Vellum Shadow Stage — finished Frame 0, lit, with physical weight
K.scene(0, TL.duration, root => {
  K.el(root, { src: 'assets/ground.png' });

  // Top Phone-Safe Editorial Opening against calm dark studio wall (x=64..888, y=270..405)
  K.el(root, {
    text: '1822 · FRESNEL LENS',
    x: 84, y: 278, w: 780, read: true,
    css: 'font:600 22px "IBM Plex Mono",monospace;letter-spacing:0.18em;color:#DFB26A;'
  });
  K.el(root, {
    html: 'One flame. <span style="font-style:italic;color:#F2BC68">Twenty miles.</span>',
    x: 84, y: 314, w: 780, read: true,
    css: 'font:700 60px Newsreader,serif;line-height:1.08;color:#F7F1E5;letter-spacing:-0.01em;'
  });

  // Main Hero Object: 6-plane backlit architectural cut-paper theatre with grounded studio shadow
  const stageObj = K.el(root, {
    src: 'assets/theatre.png',
    x: 144, y: 424, w: 665, h: 764,
    css: 'filter:drop-shadow(0px 10px 14px rgba(8,4,2,0.68)) drop-shadow(0px 24px 36px rgba(8,4,2,0.48));'
  });

  // Tiny debossed cream-vellum specimen tag resting flat on the walnut workbench at lower-right (zero overlap with caption!)
  K.el(root, {
    src: 'assets/tag.png',
    x: 590, y: 1152, w: 278, h: 56, rot: 1.2, read: true,
    css: 'filter:drop-shadow(2px 4px 5px rgba(8,5,2,0.65)) drop-shadow(8px 12px 16px rgba(8,5,2,0.45));'
  });

  return t => {
    K.camera(root, 1 + 0.018 * K.lin(t, 0, TL.duration), 476, 780);
    stageObj.style.opacity = '1';
  };
});

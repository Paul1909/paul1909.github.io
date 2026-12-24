// Kawaii Anime Vector Art Renderer for Imagynary
// Faithfully models Lampy, Angel, Flyer, and Key from the hand-drawn character sheets,
// plus jungle wildlife, purple alien ships, karate rat bodyguards, and isometric props.
(() => {
  const INK = '#1d1430';

  function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function drawEyes(ctx, lx, rx, y, w, h, dir = 1, expr = 'happy') {
    const shift = dir * 1.4;
    for (const ex of [lx, rx]) {
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(ex + shift, y, w, h, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Pupil
      ctx.fillStyle = expr === 'villain' ? '#3a0a2e' : INK;
      ctx.beginPath();
      ctx.ellipse(ex + shift * 1.35, y + 0.8, w * 0.62, h * 0.68, 0, 0, Math.PI * 2);
      ctx.fill();

      // Anime eye highlight
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(ex + shift * 1.35 - w * 0.24, y - h * 0.26, Math.max(1.3, w * 0.28), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // -------------------------------------------------------------------------
  // 1. LAMPY (M) — Round body, rosy cheeks, stick limbs, tall pointy hat with
  //    lightning zigzag, and 3 floating cloud puffs above the hat tip.
  // -------------------------------------------------------------------------
  function drawLampy(ctx, x, y, opts = {}) {
    const {
      scale = 1,
      dir = 1,
      t = 0,
      moving = false,
      attack = 0,
      hurt = 0,
      cloudReady = true,
      cloudPct = 1,
    } = opts;

    const bob = moving ? Math.abs(Math.sin(t * 11)) * 4 : Math.sin(t * 3.5) * 1.8;
    ctx.save();
    ctx.translate(x, y - bob);
    ctx.scale(scale, scale);

    if (hurt > 0 && Math.floor(hurt * 24) % 2 === 0) {
      ctx.filter = 'brightness(1.85)';
    }

    // Stick legs/arms (from drawing: cute crossed stick limbs on both sides)
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    const swing = moving ? Math.sin(t * 11) * 4 : 0;
    // Left limb
    ctx.beginPath();
    ctx.moveTo(-14, -4);
    ctx.lineTo(-23, 2 + swing * 0.5);
    ctx.moveTo(-21, -2);
    ctx.lineTo(-17, 5 + swing * 0.5);
    // Right limb
    ctx.moveTo(14, -4);
    ctx.lineTo(23, 2 - swing * 0.5);
    ctx.moveTo(21, -2);
    ctx.lineTo(17, 5 - swing * 0.5);
    ctx.stroke();

    // Round body
    const bodyGrad = ctx.createRadialGradient(-4, -10, 2, 0, -6, 18);
    bodyGrad.addColorStop(0, '#fff7d6');
    bodyGrad.addColorStop(1, '#ffd98a');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, -6, 16, 12.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Rosy cheek circles (faithful to drawing's two little cheek circles)
    ctx.fillStyle = '#ff8eb3';
    ctx.strokeStyle = '#d95884';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(-10.5, -4, 2.6, 0, Math.PI * 2);
    ctx.arc(10.5, -4, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Eyes & happy open smile
    drawEyes(ctx, -4.4, 4.4, -8.5, 3.3, 4.6, dir);
    ctx.fillStyle = '#d94862';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(dir * 1.2, -2.6, 3.2, 0, Math.PI);
    ctx.fill();
    ctx.stroke();

    // Tall pointy lamp/wizard hat
    ctx.save();
    if (attack > 0) ctx.rotate(dir * 0.14 * attack);
    const hatGrad = ctx.createLinearGradient(0, -48, 0, -14);
    hatGrad.addColorStop(0, '#38d9ff');
    hatGrad.addColorStop(0.55, '#2b8cff');
    hatGrad.addColorStop(1, '#3144c9');
    ctx.fillStyle = hatGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-18, -14);
    ctx.quadraticCurveTo(-13, -27, -5, -46);
    ctx.lineTo(4, -46);
    ctx.quadraticCurveTo(13, -27, 18, -14);
    ctx.quadraticCurveTo(0, -10, -18, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lightning bolt zigzag across hat (signature detail from drawing)
    ctx.fillStyle = attack > 0 ? '#ffffff' : '#ffe44d';
    ctx.strokeStyle = '#c47b00';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(4, -39);
    ctx.lineTo(-9, -29);
    ctx.lineTo(1, -28);
    ctx.lineTo(-8, -18);
    ctx.lineTo(9, -27);
    ctx.lineTo(0, -28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3 floating cloud puffs rising out of hat top
    const puffAlpha = cloudReady ? 1 : 0.35 + cloudPct * 0.45;
    ctx.globalAlpha = puffAlpha;
    const puffs = [
      { ox: -1, oy: -53, rx: 5.5, ry: 4.2, ph: 0 },
      { ox: -3.5, oy: -64, rx: 4.8, ry: 5.8, ph: 1.4 },
      { ox: -6, oy: -76, rx: 4.5, ry: 6.2, ph: 2.7 },
    ];
    for (const p of puffs) {
      const drift = Math.sin(t * 4 + p.ph) * 2;
      ctx.fillStyle = cloudReady ? '#ffffff' : '#c7e3ff';
      ctx.strokeStyle = cloudReady ? '#4db8ff' : '#5b7699';
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.ellipse(p.ox + drift, p.oy + Math.cos(t * 3 + p.ph) * 1.4, p.rx, p.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // Active Cloud Shield aura around Lampy
    if (cloudReady) {
      ctx.save();
      const pulse = 0.5 + 0.5 * Math.sin(t * 5);
      ctx.strokeStyle = `rgba(120, 230, 255, ${0.42 + pulse * 0.25})`;
      ctx.lineWidth = 2.4;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.ellipse(0, -24, 24 + pulse * 2, 26 + pulse * 2, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  // -------------------------------------------------------------------------
  // 2. ANGEL (M) — Chubby cute body, big round feet, spiky feather crest,
  //    puffy side wings (tuck in to form shield), floating golden halo.
  // -------------------------------------------------------------------------
  function drawAngel(ctx, x, y, opts = {}) {
    const {
      scale = 1,
      dir = 1,
      t = 0,
      moving = false,
      attack = 0,
      hurt = 0,
      shielding = false,
    } = opts;

    const bob = moving ? Math.abs(Math.sin(t * 10)) * 4.5 : Math.sin(t * 3.8) * 2.5;
    ctx.save();
    ctx.translate(x, y - bob);
    ctx.scale(scale, scale);

    if (hurt > 0 && Math.floor(hurt * 24) % 2 === 0) {
      ctx.filter = 'brightness(1.85)';
    }

    const flap = Math.sin(t * (moving ? 14 : 6)) * 0.18;

    // Puffy wings (behind body when open; tucked in front when shielding)
    if (!shielding) {
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 12, -16);
        ctx.rotate(side * (-0.25 + flap));
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2.3;
        ctx.beginPath();
        ctx.moveTo(0, 4);
        ctx.bezierCurveTo(side * 16, -12, side * 24, 4, side * 12, 13);
        ctx.quadraticCurveTo(side * 5, 16, 0, 10);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Feather lines
        ctx.strokeStyle = '#9dd4ff';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(side * 4, 2);
        ctx.lineTo(side * 14, 1);
        ctx.moveTo(side * 4, 7);
        ctx.lineTo(side * 12, 8);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Spiky hair/feather crest on top of head (from drawing)
    ctx.fillStyle = '#8ad4ff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-9, -22);
    ctx.lineTo(-15, -39);
    ctx.lineTo(-4, -27);
    ctx.lineTo(-2, -41);
    ctx.lineTo(3, -27);
    ctx.lineTo(13, -39);
    ctx.lineTo(9, -22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Big round feet (from drawing)
    const step = moving ? Math.sin(t * 10) * 3.5 : 0;
    ctx.fillStyle = '#d9f1ff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.ellipse(-7, 1 + step * 0.4, 8.5, 4.8, 0, 0, Math.PI * 2);
    ctx.ellipse(7, 1 - step * 0.4, 8.5, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Round chubby body
    const bodyGrad = ctx.createRadialGradient(-4, -18, 2, 0, -13, 17);
    bodyGrad.addColorStop(0, '#ffffff');
    bodyGrad.addColorStop(1, '#bce5ff');
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, -13, 14.5, 13.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Eyes, cute round nose, smile
    drawEyes(ctx, -4.2, 4.2, -16, 3.1, 4.8, dir);
    ctx.fillStyle = '#ffb3c7';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(dir * 1.4, -10.5, 3.2, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(dir * 1.4, -7.2, 3.4, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // Tucked wings shield in front!
    if (shielding) {
      ctx.save();
      const glow = ctx.createRadialGradient(0, -14, 4, 0, -14, 26);
      glow.addColorStop(0, 'rgba(255, 236, 128, 0.45)');
      glow.addColorStop(1, 'rgba(130, 215, 255, 0.08)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, -14, 26, 0, Math.PI * 2);
      ctx.fill();

      for (const side of [-1, 1]) {
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#f5b800';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.ellipse(side * 7.5, -13, 9.5, 14, side * -0.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
    }

    // Floating golden halo above head
    const haloY = -46 + Math.sin(t * 4.5) * 1.8;
    ctx.strokeStyle = '#ffd53d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, haloY, 13, 3.6, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#fff9c4';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, haloY, 13, 3.6, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Brief attack crown flash
    if (attack > 0.4) {
      ctx.save();
      ctx.translate(dir * 18, -16);
      drawCrownProjectile(ctx, 0, 0, 0.75, t);
      ctx.restore();
    }

    ctx.restore();
  }

  // -------------------------------------------------------------------------
  // 3. FLYER (F) — Kawaii fox/cat with tall pointed ears, fluffy mane,
  //    multiple spiky fanned tails, whiskers & paws.
  // -------------------------------------------------------------------------
  function drawFlyer(ctx, x, y, opts = {}) {
    const {
      scale = 1,
      dir = 1,
      t = 0,
      moving = false,
      attack = 0,
      hurt = 0,
    } = opts;

    const bob = moving ? Math.abs(Math.sin(t * 13)) * 4.5 : Math.sin(t * 4) * 1.8;
    ctx.save();
    ctx.translate(x, y - bob);
    ctx.scale(scale, scale);

    if (hurt > 0 && Math.floor(hurt * 24) % 2 === 0) {
      ctx.filter = 'brightness(1.85)';
    }

    // Multiple spiky fanned tails behind (3 per side, whipping out on attack)
    const tailSpread = attack > 0 ? 0.35 * attack : 0;
    const tailAngles = [-2.25, -1.9, -1.55, 1.55, 1.9, 2.25];
    tailAngles.forEach((ang, i) => {
      const sway = Math.sin(t * 6 + i * 0.9) * 0.1;
      const side = ang < 0 ? -1 : 1;
      ctx.save();
      ctx.translate(side * 6, -10);
      ctx.rotate(ang + sway + side * tailSpread);
      const tGrad = ctx.createLinearGradient(0, 0, 0, -28);
      tGrad.addColorStop(0, '#ff8833');
      tGrad.addColorStop(0.7, '#ffae42');
      tGrad.addColorStop(1, '#fff2b2');
      ctx.fillStyle = tGrad;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.quadraticCurveTo(-5, -16, 0, -29);
      ctx.quadraticCurveTo(5, -16, 4, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });

    // Fluffy mane behind head (from drawing's shaded fluffy halo behind ears)
    ctx.fillStyle = '#ffe5b8';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -24, 18.5, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tall pointed ears
    for (const side of [-1, 1]) {
      ctx.fillStyle = '#ff8c38';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(side * 4, -30);
      ctx.lineTo(side * 15, -49);
      ctx.lineTo(side * 14, -27);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#ffd1dc';
      ctx.beginPath();
      ctx.moveTo(side * 6.5, -31);
      ctx.lineTo(side * 13, -43);
      ctx.lineTo(side * 12, -29);
      ctx.closePath();
      ctx.fill();
    }

    // Feet
    const step = moving ? Math.sin(t * 13) * 4 : 0;
    ctx.fillStyle = '#ff9a47';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.ellipse(-6.5, 1 + step * 0.4, 7.5, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(6.5, 1 - step * 0.4, 7.5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Body
    ctx.fillStyle = '#ff9442';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.ellipse(0, -10, 12, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cream belly
    ctx.fillStyle = '#fff3d6';
    ctx.beginPath();
    ctx.ellipse(0, -9, 7, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Arms & paws
    ctx.fillStyle = '#ff9442';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(side * 14, -9, 5.5, 3.6, side * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Head
    ctx.fillStyle = '#ffa352';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.ellipse(0, -24, 13.5, 11.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Eyes, triangle nose, whiskers
    drawEyes(ctx, -4.3, 4.3, -26, 3.2, 4.8, dir);
    ctx.fillStyle = '#ff5e7e';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(dir * 1.2, -21);
    ctx.lineTo(dir * 1.2 - 2.6, -18);
    ctx.lineTo(dir * 1.2 + 2.6, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-10, -21); ctx.lineTo(-15, -22);
    ctx.moveTo(-10, -18.5); ctx.lineTo(-15, -18);
    ctx.moveTo(10, -21); ctx.lineTo(15, -22);
    ctx.moveTo(10, -18.5); ctx.lineTo(15, -18);
    ctx.stroke();

    ctx.restore();
  }

  // -------------------------------------------------------------------------
  // 4. KEY (VILLAIN) — Wild spiky hair fanning out both sides, huge oval eyes,
  //    mischievous grin, tunic/dress with 3 golden keys hanging on front,
  //    holding a golden key in hand.
  // -------------------------------------------------------------------------
  function drawKeyVillain(ctx, x, y, opts = {}) {
    const {
      scale = 1,
      dir = -1,
      t = 0,
      moving = false,
      attack = 0,
      hurt = 0,
    } = opts;

    const bob = moving ? Math.abs(Math.sin(t * 9)) * 4 : Math.sin(t * 3.5) * 2;
    ctx.save();
    ctx.translate(x, y - bob);
    ctx.scale(scale, scale);

    if (hurt > 0 && Math.floor(hurt * 24) % 2 === 0) {
      ctx.filter = 'brightness(1.9)';
    }

    // Wild messy spiky hair fanning out on both sides
    ctx.fillStyle = '#24143a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-8, -42);
    ctx.bezierCurveTo(-24, -56, -34, -36, -27, -14);
    ctx.lineTo(-17, -18);
    ctx.lineTo(-22, -9);
    ctx.lineTo(-10, -19);
    ctx.lineTo(10, -19);
    ctx.lineTo(22, -9);
    ctx.lineTo(17, -18);
    ctx.lineTo(27, -14);
    ctx.bezierCurveTo(34, -36, 24, -56, 8, -42);
    ctx.quadraticCurveTo(0, -48, -8, -42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Hair highlight streaks
    ctx.strokeStyle = '#6c3fb5';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-18, -42); ctx.quadraticCurveTo(-26, -30, -22, -18);
    ctx.moveTo(18, -42); ctx.quadraticCurveTo(26, -30, 22, -18);
    ctx.stroke();

    // Little dark feet
    ctx.fillStyle = '#1b102c';
    ctx.beginPath();
    ctx.ellipse(-6, 1, 4.8, 3.2, 0, 0, Math.PI * 2);
    ctx.ellipse(6, 1, 4.8, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dress / tunic
    const dressGrad = ctx.createLinearGradient(0, -22, 0, 0);
    dressGrad.addColorStop(0, '#6a26a8');
    dressGrad.addColorStop(1, '#3b1263');
    ctx.fillStyle = dressGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-10, -21);
    ctx.lineTo(-15, -1);
    ctx.lineTo(15, -1);
    ctx.lineTo(10, -21);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 3 hanging golden keys on front of dress (iconic detail from drawing!)
    for (const kx of [-6.5, 0, 6.5]) {
      ctx.fillStyle = '#ffd43b';
      ctx.strokeStyle = '#8a5300';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(kx, -14.5, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(kx, -12);
      ctx.lineTo(kx, -5);
      ctx.lineTo(kx + 2.4, -5);
      ctx.moveTo(kx, -7.5);
      ctx.lineTo(kx + 2.1, -7.5);
      ctx.stroke();
    }

    // Arms & held giant golden key
    ctx.fillStyle = '#24143a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-13, -15, 4, 2.5, -0.5, 0, Math.PI * 2);
    ctx.ellipse(13, -15, 4, 2.5, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(dir * 16, -15);
    ctx.rotate(attack > 0 ? dir * (-0.9 * attack) : dir * 0.25);
    drawGoldenKey(ctx, 0, 0, 0.9);
    ctx.restore();

    // Big round head
    ctx.fillStyle = '#ffe8d6';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(0, -33, 14.5, 13.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Huge oval villain eyes & mischievous grin
    drawEyes(ctx, -4.6, 4.6, -35.5, 3.8, 6.2, dir, 'villain');

    // Mischievous brow + grin
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-9, -43); ctx.lineTo(-2, -40.5);
    ctx.moveTo(9, -43); ctx.lineTo(2, -40.5);
    ctx.stroke();

    ctx.fillStyle = '#b01e4a';
    ctx.beginPath();
    ctx.arc(0, -27.5, 5.2, 0.05 * Math.PI, 0.95 * Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  // -------------------------------------------------------------------------
  // Props, Projectiles & Enemies
  // -------------------------------------------------------------------------
  function drawGoldenKey(ctx, x, y, scale = 1, glow = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    if (glow) {
      ctx.shadowColor = '#ffe066';
      ctx.shadowBlur = 10;
    }
    ctx.fillStyle = '#ffd43b';
    ctx.strokeStyle = '#784800';
    ctx.lineWidth = 2;
    // Bow
    ctx.beginPath();
    ctx.arc(-6, 0, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff5b8';
    ctx.beginPath();
    ctx.arc(-6, 0, 2, 0, Math.PI * 2);
    ctx.fill();
    // Blade + teeth
    ctx.fillStyle = '#ffd43b';
    ctx.beginPath();
    ctx.moveTo(-1, -2);
    ctx.lineTo(11, -2);
    ctx.lineTo(11, 5);
    ctx.lineTo(8, 5);
    ctx.lineTo(8, 2);
    ctx.lineTo(5, 2);
    ctx.lineTo(5, 5);
    ctx.lineTo(2, 5);
    ctx.lineTo(2, 2);
    ctx.lineTo(-1, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawCrownProjectile(ctx, x, y, scale = 1, t = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 9);
    ctx.scale(scale, scale);
    ctx.fillStyle = '#ffd43b';
    ctx.strokeStyle = '#7a4b00';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-9, 6);
    ctx.lineTo(-10, -5);
    ctx.lineTo(-4, 0);
    ctx.lineTo(0, -8);
    ctx.lineTo(4, 0);
    ctx.lineTo(10, -5);
    ctx.lineTo(9, 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ff4d8d';
    ctx.beginPath();
    ctx.arc(0, 2, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawGorilla(ctx, x, y, opts = {}) {
    const { dir = 1, t = 0, hurt = 0, attack = 0 } = opts;
    const bob = Math.abs(Math.sin(t * 7)) * 3.5;
    ctx.save();
    ctx.translate(x, y - bob);
    if (hurt > 0 && Math.floor(hurt * 24) % 2 === 0) ctx.filter = 'brightness(1.8)';

    // Big chunky body
    ctx.fillStyle = '#333645';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(0, -16, 21, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Silver-grey chest
    ctx.fillStyle = '#6c738a';
    ctx.beginPath();
    ctx.ellipse(0, -14, 12, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Muscular arms (raise up when slamming)
    const armY = attack > 0 ? -24 : -8;
    ctx.fillStyle = '#2a2d3a';
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.ellipse(side * 20, armY, 8, 12, side * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Head
    ctx.fillStyle = '#333645';
    ctx.beginPath();
    ctx.ellipse(0, -32, 13, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Face patch + angry kawaii eyes
    ctx.fillStyle = '#73657a';
    ctx.beginPath();
    ctx.ellipse(dir * 1, -30, 9.5, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    drawEyes(ctx, -4, 4, -33, 2.5, 3.2, dir, 'villain');
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7, -37); ctx.lineTo(-1.5, -35);
    ctx.moveTo(7, -37); ctx.lineTo(1.5, -35);
    ctx.stroke();

    ctx.restore();
  }

  function drawCheetah(ctx, x, y, opts = {}) {
    const { dir = 1, t = 0, hurt = 0, charging = false } = opts;
    const bob = Math.abs(Math.sin(t * 14)) * 4;
    ctx.save();
    ctx.translate(x, y - bob);
    ctx.scale(dir, 1);
    if (hurt > 0 && Math.floor(hurt * 24) % 2 === 0) ctx.filter = 'brightness(1.8)';

    // Tail
    ctx.strokeStyle = '#e5a324';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, -10);
    ctx.quadraticCurveTo(-24, -18 + Math.sin(t * 12) * 3, -20, -24);
    ctx.stroke();

    // Sleek spotted body
    ctx.fillStyle = charging ? '#ffcf40' : '#f4b63d';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.ellipse(0, -11, 17, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cheetah spots
    ctx.fillStyle = '#2d1c10';
    for (const [sx, sy] of [[-7, -13], [-1, -9], [5, -14], [-3, -15], [7, -9]]) {
      ctx.beginPath();
      ctx.arc(sx, sy, 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Running legs
    const run = Math.sin(t * 16) * 5;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-10, -4); ctx.lineTo(-12 - run, 3);
    ctx.moveTo(9, -4); ctx.lineTo(11 + run, 3);
    ctx.stroke();

    // Head + ears
    ctx.fillStyle = '#f8c34c';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(13, -19, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(8, -27, 3.4, 0, Math.PI * 2);
    ctx.arc(17, -27, 3.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Eyes & tear marks
    drawEyes(ctx, 10.5, 16.5, -20, 2.2, 3, 1, 'villain');
    ctx.strokeStyle = '#2d1c10';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(10.5, -17); ctx.lineTo(9.5, -13);
    ctx.moveTo(16.5, -17); ctx.lineTo(17.5, -13);
    ctx.stroke();

    ctx.restore();
  }

  // Karate Rat Bodyguards:
  // Class A: Red rat with 2 swords
  // Class B: Black rat with black nunchucks
  // Class C: Twin black karate rats (3 of them) protecting Key
  function drawKarateRat(ctx, x, y, opts = {}) {
    const {
      ratClass = 'B',
      dir = -1,
      t = 0,
      hurt = 0,
      attack = 0,
    } = opts;

    const bob = Math.abs(Math.sin(t * 10)) * 3;
    ctx.save();
    ctx.translate(x, y - bob);
    if (hurt > 0 && Math.floor(hurt * 24) % 2 === 0) ctx.filter = 'brightness(1.85)';

    const isRed = ratClass === 'A';
    const isTwin = ratClass === 'C';
    const fur = isRed ? '#d63340' : '#23202e';
    const furLight = isRed ? '#ff6b78' : '#3e3a52';

    // Rat tail
    ctx.strokeStyle = isRed ? '#ff99a3' : '#6c627d';
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-dir * 10, -6);
    ctx.quadraticCurveTo(-dir * 22, -10 + Math.sin(t * 9) * 3, -dir * 24, -18);
    ctx.stroke();

    // Body + Karate Gi sash
    ctx.fillStyle = fur;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.ellipse(0, -11, 13, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Karate belt
    ctx.fillStyle = isTwin ? '#ffd43b' : (isRed ? '#1b1426' : '#e63946');
    ctx.fillRect(-12, -10, 24, 4);

    // Big round rat ears
    for (const side of [-1, 1]) {
      ctx.fillStyle = fur;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.arc(side * 10, -32, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isRed ? '#ffadb5' : '#574f6b';
      ctx.beginPath();
      ctx.arc(side * 10, -32, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Head
    ctx.fillStyle = furLight;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.ellipse(0, -24, 12, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Headband (karate!)
    ctx.fillStyle = isTwin ? '#ffd43b' : (isRed ? '#ffffff' : '#ff3b5c');
    ctx.fillRect(-11.5, -31, 23, 3.8);

    // Eyes & pointed rat nose
    drawEyes(ctx, -4, 4, -24.5, 2.6, 3.4, dir, 'villain');
    ctx.fillStyle = '#ff99b8';
    ctx.beginPath();
    ctx.arc(dir * 2, -19.5, 2.4, 0, Math.PI * 2);
    ctx.fill();

    // Weapons by Class!
    const swing = attack > 0 ? Math.sin(attack * Math.PI) * 1.1 : Math.sin(t * 6) * 0.15;
    if (ratClass === 'A') {
      // 2 Swords!
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 14, -14);
        ctx.rotate(side * (0.45 + swing));
        ctx.fillStyle = '#e8f1ff';
        ctx.strokeStyle = INK;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-2, 0);
        ctx.lineTo(-2, -19);
        ctx.lineTo(0, -24);
        ctx.lineTo(2, -19);
        ctx.lineTo(2, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffd43b';
        ctx.fillRect(-5, -1, 10, 3);
        ctx.restore();
      }
    } else if (ratClass === 'B') {
      // Black Nunchucks!
      ctx.save();
      ctx.translate(dir * 14, -13);
      ctx.rotate(dir * (0.3 + swing * 1.8));
      ctx.fillStyle = '#14121c';
      ctx.strokeStyle = '#6c758a';
      ctx.lineWidth = 1.6;
      roundRectPath(ctx, -2.5, -14, 5, 13, 2);
      ctx.fill(); ctx.stroke();
      // Chain
      ctx.strokeStyle = '#cfd8e8';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(7, -18);
      ctx.stroke();
      ctx.save();
      ctx.translate(7, -18);
      ctx.rotate(0.7 + Math.sin(t * 14) * 0.6);
      ctx.fillStyle = '#14121c';
      ctx.strokeStyle = '#6c758a';
      roundRectPath(ctx, -2.5, 0, 5, 13, 2);
      ctx.fill(); ctx.stroke();
      ctx.restore();
      ctx.restore();
    } else {
      // Class C: Karate glowing fist aura
      ctx.save();
      ctx.fillStyle = '#ffd43b';
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(dir * (14 + swing * 6), -14, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  // Hero Spaceship (parked in Jungle & piloted in Act 2)
  function drawSpaceship(ctx, x, y, opts = {}) {
    const { scale = 1, t = 0, flying = false, tilt = 0 } = opts;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);

    // Thruster flames when flying
    if (flying) {
      const fLen = 16 + Math.sin(t * 36) * 5;
      for (const tx of [-9, 9]) {
        const fg = ctx.createLinearGradient(tx, 18, tx, 18 + fLen);
        fg.addColorStop(0, '#ffffff');
        fg.addColorStop(0.4, '#38e8ff');
        fg.addColorStop(1, 'rgba(99, 102, 241, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.moveTo(tx - 4.5, 16);
        ctx.lineTo(tx, 18 + fLen);
        ctx.lineTo(tx + 4.5, 16);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Wings
    ctx.fillStyle = '#ff5470';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-10, -2);
    ctx.lineTo(-27, 16);
    ctx.lineTo(-10, 14);
    ctx.closePath();
    ctx.moveTo(10, -2);
    ctx.lineTo(27, 16);
    ctx.lineTo(10, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Hull
    const hull = ctx.createLinearGradient(-14, -26, 14, 18);
    hull.addColorStop(0, '#ffffff');
    hull.addColorStop(0.6, '#d9ecff');
    hull.addColorStop(1, '#8fb8e8');
    ctx.fillStyle = hull;
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.quadraticCurveTo(16, -6, 13, 18);
    ctx.lineTo(-13, 18);
    ctx.quadraticCurveTo(-16, -6, 0, -28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cockpit glass
    const glass = ctx.createRadialGradient(-2, -9, 1, 0, -6, 10);
    glass.addColorStop(0, '#c8f8ff');
    glass.addColorStop(1, '#2596ff');
    ctx.fillStyle = glass;
    ctx.beginPath();
    ctx.ellipse(0, -6, 7.2, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Nose stripe
    ctx.fillStyle = '#ffd43b';
    ctx.beginPath();
    ctx.moveTo(0, -26);
    ctx.lineTo(4.5, -18);
    ctx.lineTo(-4.5, -18);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Purple Alien Spaceship (Act 2 enemies)
  function drawPurpleAlienShip(ctx, x, y, opts = {}) {
    const { scale = 1, t = 0, hurt = 0, boss = false } = opts;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale * (boss ? 1.55 : 1), scale * (boss ? 1.55 : 1));
    if (hurt > 0 && Math.floor(hurt * 24) % 2 === 0) ctx.filter = 'brightness(1.9)';

    // Saucer underside glow
    ctx.fillStyle = 'rgba(186, 85, 255, 0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 8, 22, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    // Saucer body
    const sGrad = ctx.createLinearGradient(0, -6, 0, 12);
    sGrad.addColorStop(0, '#b565ff');
    sGrad.addColorStop(1, '#581c87');
    ctx.fillStyle = sGrad;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 4, 21, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Blinking rim lights
    for (let i = -2; i <= 2; i++) {
      const lit = (Math.floor(t * 7) + i + 5) % 3 === 0;
      ctx.fillStyle = lit ? '#7bf1a8' : '#ffd43b';
      ctx.beginPath();
      ctx.arc(i * 7.5, 4.5, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Purple Alien inside glass dome!
    ctx.fillStyle = '#c77dff';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, -5, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Alien antennae
    ctx.beginPath();
    ctx.moveTo(-3, -11); ctx.lineTo(-5, -15);
    ctx.moveTo(3, -11); ctx.lineTo(5, -15);
    ctx.stroke();
    // Alien eyes
    ctx.fillStyle = '#180c24';
    ctx.beginPath();
    ctx.ellipse(-2.5, -5, 1.6, 2.4, 0, 0, Math.PI * 2);
    ctx.ellipse(2.5, -5, 1.6, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Glass dome
    ctx.fillStyle = 'rgba(180, 245, 255, 0.36)';
    ctx.strokeStyle = '#d8f3ff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, -2, 11.5, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  // Key Tree (Golden Castle — kick a tree and a key falls!)
  function drawKeyTree(ctx, x, y, opts = {}) {
    const { keysLeft = 1, shake = 0, t = 0 } = opts;
    const sx = shake > 0 ? Math.sin(shake * 42) * 5 * shake : 0;
    ctx.save();
    ctx.translate(x + sx, y);

    // Shadow
    ctx.fillStyle = 'rgba(20, 12, 36, 0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 24, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Golden-brown trunk
    ctx.fillStyle = '#9c6628';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-7, 2);
    ctx.lineTo(-5, -30);
    ctx.lineTo(5, -30);
    ctx.lineTo(7, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lush emerald & gold canopy
    const puffs = [
      { ox: 0, oy: -46, r: 22, c: '#29b368' },
      { ox: -16, oy: -36, r: 16, c: '#229958' },
      { ox: 16, oy: -36, r: 16, c: '#2ec474' },
      { ox: 0, oy: -54, r: 15, c: '#48d988' },
    ];
    for (const p of puffs) {
      ctx.fillStyle = p.c;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(p.ox, p.oy, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Hanging sparkling keys on the branches if keysLeft > 0!
    if (keysLeft > 0) {
      const spots = [[-11, -36], [9, -42], [0, -28]];
      const count = Math.min(3, Math.max(1, keysLeft + 1));
      for (let i = 0; i < count; i++) {
        const [kx, ky] = spots[i];
        const sway = Math.sin(t * 4 + i * 2) * 0.25;
        ctx.save();
        ctx.translate(kx, ky);
        ctx.rotate(Math.PI / 2 + sway);
        drawGoldenKey(ctx, 0, 0, 0.65, true);
        ctx.restore();
      }
    }

    ctx.restore();
  }

  // Jungle Tree
  function drawJungleTree(ctx, x, y, variant = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(15, 28, 22, 0.26)';
    ctx.beginPath();
    ctx.ellipse(0, 4, 22, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#7a4b2a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-6, 2);
    ctx.quadraticCurveTo(-4, -18, -3, -34);
    ctx.lineTo(4, -34);
    ctx.quadraticCurveTo(5, -18, 7, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const greens = variant % 2 === 0
      ? ['#1d8f4e', '#26ab5e', '#43cc74']
      : ['#187d59', '#209e6f', '#38c78a'];
    const blobs = [[-13, -36, 15, greens[0]], [13, -36, 15, greens[0]], [0, -47, 19, greens[1]], [-4, -52, 12, greens[2]]];
    for (const [bx, by, r, c] of blobs) {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(bx, by, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  // Ruined Village Hut
  function drawRuinedHut(ctx, x, y, t = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(18, 14, 24, 0.32)';
    ctx.beginPath();
    ctx.ellipse(0, 6, 30, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Broken walls
    ctx.fillStyle = '#9e7c5a';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-24, 4);
    ctx.lineTo(-24, -18);
    ctx.lineTo(-8, -14);
    ctx.lineTo(0, -24);
    ctx.lineTo(14, -15);
    ctx.lineTo(24, -20);
    ctx.lineTo(24, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Scorched roof beam
    ctx.fillStyle = '#473632';
    ctx.beginPath();
    ctx.moveTo(-28, -16);
    ctx.lineTo(2, -32);
    ctx.lineTo(16, -22);
    ctx.lineTo(-10, -14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Rising smoke puff
    const p = (t * 0.6) % 1;
    ctx.fillStyle = `rgba(110, 105, 125, ${(1 - p) * 0.45})`;
    ctx.beginPath();
    ctx.arc(4 + Math.sin(t * 2) * 4, -28 - p * 26, 6 + p * 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawHero(ctx, id, x, y, opts = {}) {
    if (id === 'lampy') return drawLampy(ctx, x, y, opts);
    if (id === 'angel') return drawAngel(ctx, x, y, opts);
    return drawFlyer(ctx, x, y, opts);
  }

  function renderPortrait(canvas, id) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Kawaii pastel backdrop
    const bgMap = {
      lampy: ['#1b2b59', '#2b5ca8'],
      angel: ['#1b3b66', '#3c8ce0'],
      flyer: ['#4f2318', '#b85324'],
      key: ['#2b1047', '#6c2299'],
    };
    const [c1, c2] = bgMap[id] || bgMap.lampy;
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Subtle sparkles
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    for (const [sx, sy, sr] of [[0.18, 0.2, 3], [0.82, 0.25, 2.5], [0.78, 0.78, 3.5], [0.22, 0.75, 2]]) {
      ctx.beginPath();
      ctx.arc(w * sx, h * sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    const s = Math.min(w, h) / 96;
    if (id === 'key') {
      drawKeyVillain(ctx, w * 0.5, h * 0.84, { scale: s * 1.15, dir: 1, t: 0.5 });
    } else if (id === 'lampy') {
      drawLampy(ctx, w * 0.5, h * 0.88, { scale: s * 0.92, dir: 1, t: 0.4, cloudReady: true });
    } else if (id === 'angel') {
      drawAngel(ctx, w * 0.5, h * 0.82, { scale: s * 1.18, dir: 1, t: 0.4 });
    } else {
      drawFlyer(ctx, w * 0.5, h * 0.82, { scale: s * 1.15, dir: 1, t: 0.4 });
    }
  }

  window.ImagynaryArt = {
    drawHero,
    drawLampy,
    drawAngel,
    drawFlyer,
    drawKeyVillain,
    drawGoldenKey,
    drawCrownProjectile,
    drawGorilla,
    drawCheetah,
    drawKarateRat,
    drawSpaceship,
    drawPurpleAlienShip,
    drawKeyTree,
    drawJungleTree,
    drawRuinedHut,
    renderPortrait,
  };
})();

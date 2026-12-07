// art.js — paints the clocktower scene procedurally, one canvas, no images.
// Everything is drawn from seeded numbers so the same seed always paints the same sky.
(function () {
  'use strict';

  // Mulberry32: a tiny deterministic generator. Seed 1 is the screenshot seed.
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Stars and drifting embers, fixed once per seed so every frame matches.
  function buildSky(seed) {
    const rnd = mulberry32(seed);
    const stars = [];
    for (let i = 0; i < 90; i += 1) {
      stars.push({
        x: 20 + rnd() * 1240,
        y: 8 + rnd() * 300,
        r: 0.6 + rnd() * 1.6,
        tw: 0.35 + rnd() * 0.65,
      });
    }
    const embers = [];
    for (let i = 0; i < 14; i += 1) {
      embers.push({ x: 60 + rnd() * 1160, y: 380 + rnd() * 140, r: 1 + rnd() * 2 });
    }
    return { stars, embers };
  }

  // The night sky: violet gradient, a pale moon, stars, and a far rooftop line.
  function drawSky(ctx, sky, time) {
    const g = ctx.createLinearGradient(0, 0, 0, 540);
    g.addColorStop(0, '#1b1038');
    g.addColorStop(0.45, '#2c1a55');
    g.addColorStop(0.8, '#4a2a6e');
    g.addColorStop(1, '#5d3578');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1280, 540);

    // Moon, upper left, with a soft halo.
    const halo = ctx.createRadialGradient(150, 92, 10, 150, 92, 120);
    halo.addColorStop(0, 'rgba(255, 244, 200, 0.55)');
    halo.addColorStop(1, 'rgba(255, 244, 200, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(20, 0, 260, 220);
    ctx.fillStyle = '#ffeec2';
    ctx.beginPath(); ctx.arc(150, 92, 46, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8d49a';
    ctx.beginPath(); ctx.arc(136, 80, 9, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(164, 104, 6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(158, 74, 4, 0, Math.PI * 2); ctx.fill();

    // Stars twinkle gently with time, but their positions never move.
    for (const s of sky.stars) {
      const a = 0.35 + 0.65 * Math.abs(Math.sin(time * 0.001 * s.tw + s.x));
      ctx.fillStyle = 'rgba(255, 255, 240, ' + a.toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }

    // Far rooftops, dark violet silhouettes with a few lit windows.
    ctx.fillStyle = '#241445';
    ctx.beginPath();
    ctx.moveTo(0, 540); ctx.lineTo(0, 430);
    ctx.lineTo(120, 430); ctx.lineTo(170, 380); ctx.lineTo(220, 430);
    ctx.lineTo(360, 430); ctx.lineTo(400, 400); ctx.lineTo(440, 430);
    ctx.lineTo(840, 430); ctx.lineTo(880, 396); ctx.lineTo(920, 430);
    ctx.lineTo(1080, 430); ctx.lineTo(1130, 384); ctx.lineTo(1180, 430);
    ctx.lineTo(1280, 430); ctx.lineTo(1280, 540); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffd98a';
    const windows = [[60, 452], [300, 452], [950, 452], [1100, 448], [1230, 452]];
    for (const w of windows) ctx.fillRect(w[0], w[1], 14, 18);
  }

  // The clocktower: brass-trimmed stone, a belfry with a bell, and the great clock face.
  function drawTower(ctx, state, time) {
    const solved = state.flags.solved;
    const glow = solved ? 1 : 0;

    // Tower body.
    const body = ctx.createLinearGradient(470, 0, 810, 0);
    body.addColorStop(0, '#3a2a55');
    body.addColorStop(0.5, '#4c3870');
    body.addColorStop(1, '#33224e');
    ctx.fillStyle = body;
    ctx.fillRect(470, 150, 340, 390);
    // Stone courses.
    ctx.strokeStyle = 'rgba(20, 10, 40, 0.5)';
    ctx.lineWidth = 2;
    for (let y = 180; y < 540; y += 34) {
      ctx.beginPath(); ctx.moveTo(470, y); ctx.lineTo(810, y); ctx.stroke();
    }
    // Brass corner trims.
    ctx.fillStyle = '#c9a24a';
    ctx.fillRect(470, 150, 14, 390);
    ctx.fillRect(796, 150, 14, 390);
    ctx.fillRect(470, 150, 340, 12);

    // Belfry: arched opening with the bell inside, brass roof above.
    ctx.fillStyle = '#2c1c50';
    ctx.fillRect(540, 30, 200, 122);
    ctx.fillStyle = '#1d1238';
    ctx.beginPath();
    ctx.moveTo(580, 150); ctx.lineTo(580, 78);
    ctx.arc(640, 78, 60, Math.PI, 0);
    ctx.lineTo(700, 150); ctx.closePath(); ctx.fill();
    // Bell: swings a little once the clock is fixed.
    const swing = solved ? Math.sin(time * 0.004) * 0.22 : 0;
    ctx.save();
    ctx.translate(640, 62); ctx.rotate(swing);
    const bell = ctx.createLinearGradient(-34, -20, 34, 30);
    bell.addColorStop(0, '#f2cd6b');
    bell.addColorStop(0.5, '#c9a24a');
    bell.addColorStop(1, '#8a6a28');
    ctx.fillStyle = bell;
    ctx.beginPath();
    ctx.moveTo(-30, 28); ctx.quadraticCurveTo(-32, -12, -14, -22);
    ctx.lineTo(14, -22); ctx.quadraticCurveTo(32, -12, 30, 28);
    ctx.quadraticCurveTo(0, 38, -30, 28); ctx.fill();
    ctx.fillStyle = '#f7dd8d';
    ctx.beginPath(); ctx.arc(0, 34, 6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    // Belfry roof.
    ctx.fillStyle = '#8a6a28';
    ctx.beginPath();
    ctx.moveTo(520, 34); ctx.lineTo(640, -6); ctx.lineTo(760, 34); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f2cd6b';
    ctx.beginPath(); ctx.arc(640, -4, 7, 0, Math.PI * 2); ctx.fill();

    // The great clock face: cream dial, brass rim, roman ticks, hands at midnight when solved.
    const cx = 640, cy = 300;
    if (solved) {
      const halo = ctx.createRadialGradient(cx, cy, 20, cx, cy, 190);
      halo.addColorStop(0, 'rgba(255, 214, 110, 0.75)');
      halo.addColorStop(1, 'rgba(255, 214, 110, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(cx - 200, cy - 200, 400, 400);
    }
    ctx.fillStyle = '#8a6a28';
    ctx.beginPath(); ctx.arc(cx, cy, 112, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = solved ? '#fff3c4' : '#f4e8c8';
    ctx.beginPath(); ctx.arc(cx, cy, 100, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c1c50';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const numerals = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      ctx.fillText(numerals[i], cx + Math.cos(a) * 78, cy + Math.sin(a) * 78);
    }
    // Brass gear teeth peeking behind the dial once the gear is installed.
    if (state.flags.gearInstalled) {
      ctx.fillStyle = '#c9a24a';
      for (let i = 0; i < 12; i += 1) {
        const a = (i / 12) * Math.PI * 2;
        ctx.save();
        ctx.translate(cx + Math.cos(a) * 106, cy + Math.sin(a) * 106);
        ctx.rotate(a);
        ctx.fillRect(-4, -7, 8, 14);
        ctx.restore();
      }
    }
    // Hands: stopped at ten past ten while broken, both straight up at midnight when solved.
    const minA = solved ? -Math.PI / 2 : -Math.PI / 2 + 0.35;
    const hrA = solved ? -Math.PI / 2 : -Math.PI / 2 - 0.9;
    ctx.strokeStyle = '#2c1c50'; ctx.lineCap = 'round';
    ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(hrA) * 52, cy + Math.sin(hrA) * 52); ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(minA) * 80, cy + Math.sin(minA) * 80); ctx.stroke();
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fill();

    // The bell rope, hanging down the tower's right side, brass-handled.
    const ropeX = 762;
    ctx.strokeStyle = state.flags.oiled ? '#e8c96a' : '#7a5c34';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(ropeX, 150);
    const sway = state.flags.oiled ? Math.sin(time * 0.002) * 4 : 0;
    ctx.quadraticCurveTo(ropeX + 8, 280, ropeX + sway, 402); ctx.stroke();
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath(); ctx.arc(ropeX + sway, 408, 9, 0, Math.PI * 2); ctx.fill();
    // A fresh oil sheen on the rope after it is oiled.
    if (state.flags.oiled) {
      ctx.fillStyle = 'rgba(255, 230, 140, 0.5)';
      ctx.beginPath(); ctx.arc(ropeX + sway, 380, 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(ropeX + 3, 330, 4, 0, Math.PI * 2); ctx.fill();
    }

    // Tower door, shut while broken, swung open and golden once the bell rings.
    ctx.fillStyle = '#241445';
    ctx.fillRect(600, 430, 80, 110);
    if (solved) {
      const doorGlow = ctx.createLinearGradient(600, 430, 680, 540);
      doorGlow.addColorStop(0, '#ffe9a3');
      doorGlow.addColorStop(1, '#c9a24a');
      ctx.fillStyle = doorGlow;
      ctx.fillRect(604, 434, 72, 106);
      ctx.fillStyle = '#2c1c50';
      ctx.font = 'bold 13px Georgia, serif';
      ctx.fillText('MIDNIGHT', 640, 492);
    } else {
      ctx.fillStyle = '#c9a24a';
      ctx.beginPath(); ctx.arc(668, 486, 5, 0, Math.PI * 2); ctx.fill();
    }
    void glow;
  }

  // Cobblestones, the workbench, and a scatter of warm embers at the tower's foot.
  function drawGround(ctx, sky, time) {
    const g = ctx.createLinearGradient(0, 430, 0, 540);
    g.addColorStop(0, '#33224e');
    g.addColorStop(1, '#1d1238');
    ctx.fillStyle = g;
    ctx.fillRect(0, 430, 1280, 110);
    ctx.strokeStyle = 'rgba(15, 8, 32, 0.6)';
    ctx.lineWidth = 2;
    for (let y = 452; y < 540; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
    }
    for (let x = 30; x < 1280; x += 62) {
      ctx.beginPath(); ctx.moveTo(x, 430); ctx.lineTo(x - 14, 540); ctx.stroke();
    }
    // Warm embers glowing at the base of the tower.
    for (const e of sky.embers) {
      const a = 0.4 + 0.6 * Math.abs(Math.sin(time * 0.001 + e.x));
      ctx.fillStyle = 'rgba(255, 170, 80, ' + a.toFixed(3) + ')';
      ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
    }
    // Workbench, left of the tower, cluttered with clockmaker tools.
    ctx.fillStyle = '#4a3220';
    ctx.fillRect(120, 470, 220, 16);
    ctx.fillStyle = '#3a2718';
    ctx.fillRect(132, 486, 12, 54);
    ctx.fillRect(316, 486, 12, 54);
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath(); ctx.arc(170, 458, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(300, 460, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a6a28';
    ctx.fillRect(210, 452, 60, 8);
    ctx.fillStyle = '#f4e8c8';
    ctx.beginPath(); ctx.arc(255, 446, 14, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#2c1c50'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(255, 446); ctx.lineTo(255, 436); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(255, 446); ctx.lineTo(263, 450); ctx.stroke();
  }

  // Solved sky: golden rays fanning out from the belfry, and a few rising sparks.
  function drawSolvedSky(ctx, time) {
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.fillStyle = '#ffd66e';
    for (let i = 0; i < 7; i += 1) {
      const a = -Math.PI / 2 + (i - 3) * 0.22 + Math.sin(time * 0.0006) * 0.02;
      ctx.save();
      ctx.translate(640, 90); ctx.rotate(a);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-16, -420); ctx.lineTo(16, -420); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
    ctx.fillStyle = 'rgba(255, 220, 120, 0.85)';
    for (let i = 0; i < 12; i += 1) {
      const px = 560 + ((i * 67) % 160);
      const py = 300 - ((time * 0.03 + i * 53) % 260);
      ctx.beginPath(); ctx.arc(px, py, 2.4, 0, Math.PI * 2); ctx.fill();
    }
  }

  window.PCArt = { buildSky, drawSky, drawTower, drawGround, drawSolvedSky };
})();

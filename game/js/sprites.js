// sprites.js — the two characters and the inventory item icons, drawn as canvas shapes.
// Wren reads by silhouette: a small hooded apprentice in violet with a brass lantern.
// Horace reads by silhouette: a tall old clockmaker, wide-brimmed hat, long white beard.
(function () {
  'use strict';

  // Wren, the apprentice: hooded cloak, brass lantern swinging at her side.
  function drawWren(ctx, x, y, time) {
    const bob = Math.sin(time * 0.002) * 2;
    ctx.save();
    ctx.translate(x, y + bob);
    // Cloak.
    ctx.fillStyle = '#5b3a8c';
    ctx.beginPath();
    ctx.moveTo(-22, 0); ctx.lineTo(-16, -58); ctx.lineTo(16, -58); ctx.lineTo(22, 0);
    ctx.closePath(); ctx.fill();
    // Hood and face.
    ctx.fillStyle = '#6d47a5';
    ctx.beginPath(); ctx.arc(0, -66, 17, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2c9a0';
    ctx.beginPath(); ctx.arc(2, -64, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c1c50';
    ctx.beginPath(); ctx.arc(5, -66, 1.8, 0, Math.PI * 2); ctx.fill();
    // Brass clasp and belt.
    ctx.fillStyle = '#c9a24a';
    ctx.fillRect(-3, -52, 6, 6);
    ctx.fillRect(-18, -22, 36, 4);
    // Lantern in her right hand, warm glow.
    const sway = Math.sin(time * 0.002 + 1) * 3;
    const lx = 28 + sway, ly = -30;
    const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 26);
    glow.addColorStop(0, 'rgba(255, 214, 110, 0.7)');
    glow.addColorStop(1, 'rgba(255, 214, 110, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lx - 26, ly - 26, 52, 52);
    ctx.strokeStyle = '#8a6a28'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(20, -44); ctx.lineTo(lx, ly - 10); ctx.stroke();
    ctx.fillStyle = '#c9a24a';
    ctx.fillRect(lx - 7, ly - 10, 14, 20);
    ctx.fillStyle = '#ffe9a3';
    ctx.fillRect(lx - 4, ly - 6, 8, 12);
    ctx.restore();
  }

  // Master Horace: tall, stooped a little, wide hat, long white beard, brass pocket watch.
  function drawHorace(ctx, x, y, time) {
    const sway = Math.sin(time * 0.0012) * 1.5;
    ctx.save();
    ctx.translate(x + sway, y);
    // Long coat.
    ctx.fillStyle = '#3d2b5c';
    ctx.beginPath();
    ctx.moveTo(-26, 0); ctx.lineTo(-20, -72); ctx.lineTo(20, -72); ctx.lineTo(26, 0);
    ctx.closePath(); ctx.fill();
    // Wide-brimmed hat.
    ctx.fillStyle = '#2c1c50';
    ctx.beginPath(); ctx.ellipse(0, -92, 30, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -96, 15, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#c9a24a';
    ctx.fillRect(-15, -96, 30, 4);
    // Face and long white beard.
    ctx.fillStyle = '#f2c9a0';
    ctx.beginPath(); ctx.arc(0, -80, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f4f0e0';
    ctx.beginPath();
    ctx.moveTo(-11, -74); ctx.quadraticCurveTo(-8, -48, 0, -44);
    ctx.quadraticCurveTo(8, -48, 11, -74); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2c1c50';
    ctx.beginPath(); ctx.arc(-4, -82, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(5, -82, 1.8, 0, Math.PI * 2); ctx.fill();
    // Brass pocket watch on a chain.
    ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-8, -60); ctx.quadraticCurveTo(-14, -44, -10, -34); ctx.stroke();
    ctx.fillStyle = '#f2cd6b';
    ctx.beginPath(); ctx.arc(-10, -30, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2c1c50';
    ctx.beginPath(); ctx.arc(-10, -30, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#f2cd6b'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-10, -30); ctx.lineTo(-10, -34); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-10, -30); ctx.lineTo(-7, -28); ctx.stroke();
    ctx.restore();
  }

  // A brass gear, drawn with teeth: the first inventory item.
  function drawGearIcon(ctx, cx, cy, r, time) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.sin(time * 0.0008) * 0.08);
    ctx.fillStyle = '#c9a24a';
    for (let i = 0; i < 8; i += 1) {
      ctx.save();
      ctx.rotate((i / 8) * Math.PI * 2);
      ctx.fillRect(-3, -r - 5, 6, 10);
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a6a28';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2cd6b';
    ctx.beginPath(); ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // An oil can with a long spout: the second inventory item.
  function drawOilIcon(ctx, cx, cy, s) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = '#c9a24a';
    ctx.beginPath();
    ctx.moveTo(-14 * s, 10 * s); ctx.lineTo(-14 * s, -6 * s);
    ctx.quadraticCurveTo(-14 * s, -14 * s, -6 * s, -14 * s);
    ctx.lineTo(6 * s, -14 * s); ctx.quadraticCurveTo(14 * s, -14 * s, 14 * s, -6 * s);
    ctx.lineTo(14 * s, 10 * s); ctx.closePath(); ctx.fill();
    // Spout.
    ctx.strokeStyle = '#c9a24a'; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(12 * s, -10 * s); ctx.lineTo(26 * s, -22 * s); ctx.stroke();
    // Handle and cap.
    ctx.strokeStyle = '#8a6a28'; ctx.lineWidth = 4 * s;
    ctx.beginPath(); ctx.arc(-16 * s, -6 * s, 7 * s, Math.PI * 0.6, Math.PI * 1.6); ctx.stroke();
    ctx.fillStyle = '#8a6a28';
    ctx.fillRect(-4 * s, -20 * s, 8 * s, 7 * s);
    // Oil drop on the label.
    ctx.fillStyle = '#ffe9a3';
    ctx.beginPath(); ctx.arc(0, 2 * s, 4 * s, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  window.PCSprites = { drawWren, drawHorace, drawGearIcon, drawOilIcon };
})();

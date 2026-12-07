// scenes.js — the one scene of the game: its hotspots, what each one is, and its label.
// Hotspots are rectangles in canvas space, drawn with a visible brass outline and a big label
// so the player always sees what can be clicked.
(function () {
  'use strict';

  // The three hotspots of the clocktower square. Order is the order they are drawn and tabbed.
  const HOTSPOTS = [
    {
      id: 'mechanism',
      label: 'Clock Mechanism',
      hint: 'The great clock, its gears frozen at ten past ten.',
      rect: { x: 528, y: 178, w: 224, h: 244 },
    },
    {
      id: 'bellrope',
      label: 'Bell Rope',
      hint: 'The rope to the belfry bell, rusted stiff with disuse.',
      rect: { x: 724, y: 150, w: 84, h: 268 },
    },
    {
      id: 'horace',
      label: 'Master Horace',
      hint: 'The old clockmaker, keeper of this tower for forty winters.',
      rect: { x: 196, y: 330, w: 116, h: 210 },
    },
  ];

  function hotspotAt(x, y) {
    for (const h of HOTSPOTS) {
      if (x >= h.rect.x && x <= h.rect.x + h.rect.w && y >= h.rect.y && y <= h.rect.y + h.rect.h) return h;
    }
    return null;
  }

  // Draw a hotspot's brass frame and label. `mode` is 'idle', 'hover' or 'highlight':
  // hovered and highlighted hotspots glow so the player knows what answers back.
  function drawHotspot(ctx, h, mode, time) {
    const r = h.rect;
    const pulse = 0.55 + 0.45 * Math.sin(time * 0.003);
    if (mode === 'hover' || mode === 'highlight') {
      ctx.save();
      ctx.globalAlpha = 0.25 + 0.35 * pulse;
      ctx.fillStyle = '#ffd66e';
      ctx.fillRect(r.x - 6, r.y - 6, r.w + 12, r.h + 12);
      ctx.restore();
    }
    ctx.strokeStyle = mode === 'idle' ? 'rgba(201, 162, 74, 0.75)' : '#ffd66e';
    ctx.lineWidth = mode === 'idle' ? 2 : 4;
    ctx.setLineDash(mode === 'idle' ? [8, 6] : []);
    ctx.strokeRect(r.x, r.y, r.w, r.h);
    ctx.setLineDash([]);
    // Big label above the hotspot, dark pill behind it so it reads over the sky.
    ctx.font = 'bold 19px Georgia, serif';
    const tw = ctx.measureText(h.label).width;
    const lx = Math.max(8, Math.min(1280 - tw - 28, r.x + r.w / 2 - tw / 2 - 12));
    const ly = Math.max(26, r.y - 34);
    ctx.fillStyle = 'rgba(20, 10, 40, 0.85)';
    ctx.fillRect(lx, ly, tw + 24, 28);
    ctx.fillStyle = '#ffe9a3';
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(h.label, lx + 12, ly + 15);
  }

  window.PCScenes = { HOTSPOTS, hotspotAt, drawHotspot };
})();

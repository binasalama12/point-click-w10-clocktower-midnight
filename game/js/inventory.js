// inventory.js — the two-object inventory strip at the bottom of the screen.
// Click a slot to select it (brass highlight), then click a hotspot to use it.
// Keys 1 and 2 select the slots directly.
(function () {
  'use strict';

  // The strip holds exactly two slots, left-aligned, each with an icon and a name.
  function slotRects() {
    return [
      { id: 'gear', x: 28, y: 648, w: 220, h: 60 },
      { id: 'oil', x: 264, y: 648, w: 220, h: 60 },
    ];
  }

  function slotAt(x, y) {
    for (const r of slotRects()) {
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.id;
    }
    return null;
  }

  function drawInventory(ctx, state, time) {
    ctx.fillStyle = '#17102b';
    ctx.fillRect(0, 640, 1280, 80);
    ctx.fillStyle = '#c9a24a';
    ctx.fillRect(0, 640, 1280, 3);
    ctx.fillStyle = '#8f7fb8';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText('INVENTORY  —  click an item, then click where to use it  (keys 1 / 2)', 500, 654);
    ctx.fillStyle = '#8f7fb8';
    ctx.font = '13px Georgia, serif';
    ctx.fillText('Esc closes a conversation', 500, 676);

    const rects = slotRects();
    for (let i = 0; i < state.inventory.length; i += 1) {
      const item = state.inventory[i];
      const r = rects[i];
      const selected = state.selected === item.id;
      const hovered = state.hoverSlot === item.id;
      ctx.fillStyle = selected ? '#4a2a6e' : (hovered ? '#33224e' : '#241445');
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.strokeStyle = selected ? '#ffd66e' : '#c9a24a';
      ctx.lineWidth = selected ? 4 : 2;
      ctx.strokeRect(r.x, r.y, r.w, r.h);
      if (item.id === 'gear') window.PCSprites.drawGearIcon(ctx, r.x + 34, r.y + 30, 17, time);
      else window.PCSprites.drawOilIcon(ctx, r.x + 34, r.y + 30, 1.15);
      ctx.fillStyle = selected ? '#ffd66e' : '#f4e8c8';
      ctx.font = 'bold 18px Georgia, serif';
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(item.name, r.x + 66, r.y + 22);
      ctx.fillStyle = '#b8a8d8';
      ctx.font = '13px Georgia, serif';
      ctx.fillText(selected ? 'selected — click a hotspot' : 'press ' + (i + 1), r.x + 66, r.y + 44);
    }
  }

  window.PCInventory = { slotRects, slotAt, drawInventory };
})();

// dialogue.js — the dialogue bar at the bottom of the screen and the lines the game speaks.
// One line is always showing. Talking to Horace opens two choices; picking one answers it.
(function () {
  'use strict';

  const LINES = {
    open: 'Midnight is coming, and the great clock has stopped. Horace says only you can wake it.',
    mechanismIdle: 'The clock face is frozen at ten past ten. A brass gear is missing from its heart.',
    mechanismGear: 'The brass gear clicks home! The hands shudder — but the bell rope is still rusted stiff.',
    ropeIdle: 'The bell rope hangs stiff with rust. It will not budge — it needs oil before anyone pulls it.',
    ropeOiled: 'You oil the rope and give it a pull — the bell swings, the clock strikes midnight!',
    solved: 'MIDNIGHT! The bell rings out over the rooftops, the tower glows gold, and the town wakes smiling.',
    horaceFirst: 'Horace squints at you. "Wren. You came back. The clock stopped at ten past ten — and only a steady hand can wake it."',
    horaceGear: 'Horace nods slowly. "You brought the brass gear — I forged that one forty winters ago, and I remember every tooth of it."',
    horaceOiled: '"The rope runs free now," Horace chuckles. "Give it a pull, child. Let the whole town hear midnight."',
    horaceSolved: '"There it is," Horace whispers, eyes shining. "Midnight, right on time. You did what I no longer could, Wren."',
    askClock: '"This tower has kept our town\'s time since before you were born," Horace says. "A gear and a little oil — that is all it ever asks."',
    askMidnight: '"At midnight the bell must ring, or the town sleeps through its luck," Horace says. "Forty years I have rung it. Tonight, it is your turn."',
    nothing: 'Nothing here answers. The night is quiet.',
  };

  // The two choices Horace offers while you talk to him.
  function horaceChoices() {
    return [
      { id: 'ask-clock', label: 'Ask about the clock', line: LINES.askClock },
      { id: 'ask-midnight', label: 'Ask about midnight', line: LINES.askMidnight },
    ];
  }

  // Draw the dialogue bar: a dark violet panel, the speaker's name, and the current line,
  // wrapped to fit, plus any open choices as brass buttons.
  function drawDialogueBar(ctx, state) {
    ctx.fillStyle = '#1d1238';
    ctx.fillRect(0, 540, 1280, 100);
    ctx.fillStyle = '#c9a24a';
    ctx.fillRect(0, 540, 1280, 4);
    ctx.fillStyle = '#ffe9a3';
    ctx.font = 'bold 17px Georgia, serif';
    ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText(state.speaker || 'Wren', 28, 556);
    ctx.fillStyle = '#f4e8c8';
    ctx.font = '21px Georgia, serif';
    // When choices are open they sit on the right of the bar, so the line wraps shorter.
    wrapText(ctx, state.dialogue, 28, 582, state.choices ? 820 : 1224, 26);
    if (state.choices) drawChoices(ctx, state.choices, state.hoverChoice);
  }

  function wrapText(ctx, text, x, y, maxW, lh) {
    const words = text.split(' ');
    let line = '';
    let yy = y;
    for (const w of words) {
      const test = line === '' ? w : line + ' ' + w;
      if (ctx.measureText(test).width > maxW && line !== '') {
        ctx.fillText(line, x, yy);
        line = w;
        yy += lh;
      } else line = test;
    }
    if (line !== '') ctx.fillText(line, x, yy);
  }

  // Choice buttons live inside the dialogue bar, right-aligned, one per line.
  function choiceRects(choices) {
    return choices.map((c, i) => ({ id: c.id, x: 860, y: 548 + i * 42, w: 392, h: 36 }));
  }

  function drawChoices(ctx, choices, hoverId) {
    const rects = choiceRects(choices);
    for (let i = 0; i < choices.length; i += 1) {
      const r = rects[i];
      ctx.fillStyle = hoverId === choices[i].id ? '#ffd66e' : '#3a2a55';
      ctx.fillRect(r.x, r.y, r.w, r.h);
      ctx.strokeStyle = '#c9a24a';
      ctx.lineWidth = 2;
      ctx.strokeRect(r.x, r.y, r.w, r.h);
      ctx.fillStyle = hoverId === choices[i].id ? '#2c1c50' : '#ffe9a3';
      ctx.font = 'bold 17px Georgia, serif';
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(choices[i].label, r.x + 14, r.y + r.h / 2);
    }
  }

  function choiceAt(x, y, choices) {
    if (!choices) return null;
    for (const r of choiceRects(choices)) {
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return r.id;
    }
    return null;
  }

  window.PCDialogue = { LINES, horaceChoices, drawDialogueBar, choiceAt, choiceRects };
})();

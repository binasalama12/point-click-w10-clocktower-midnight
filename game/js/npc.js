// npc.js — Master Horace's memory. He is not a vending machine for lines: what he says
// depends on what the player has already done, and he names it back to them.
(function () {
  'use strict';

  // What Horace says when you click him, chosen from the flags the player has set.
  // The order matters: the most recent deed is the one he remembers first.
  function horaceLine(state) {
    if (state.flags.solved) return window.PCDialogue.LINES.horaceSolved;
    if (state.flags.oiled) return window.PCDialogue.LINES.horaceOiled;
    if (state.flags.gearInstalled) return window.PCDialogue.LINES.horaceGear;
    return window.PCDialogue.LINES.horaceFirst;
  }

  // Talking to Horace once marks him met; from then on his greeting shortens into memory.
  function greet(state) {
    state.flags.talked = true;
    state.speaker = 'Master Horace';
    state.dialogue = horaceLine(state);
    state.choices = window.PCDialogue.horaceChoices();
  }

  // Answering a choice keeps the conversation open on Horace's reply.
  function answerChoice(state, choiceId) {
    const found = (state.choices || []).find((c) => c.id === choiceId);
    if (!found) return;
    state.dialogue = found.line;
    state.choices = null;
    state.speaker = 'Master Horace';
  }

  window.PCNpc = { horaceLine, greet, answerChoice };
})();

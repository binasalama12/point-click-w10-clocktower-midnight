// puzzles.js — the two-step puzzle chain, told by the story, not by trying everything.
// Step 1: the Brass Gear belongs in the Clock Mechanism. Step 2: the Oil Can frees the Bell Rope.
// Each step sets a flag the NPC remembers and the scene shows.
(function () {
  'use strict';

  // Use the selected inventory item on a hotspot. Returns true when something happened.
  function useItemOn(state, itemId, hotspotId) {
    if (state.flags.solved) {
      state.dialogue = window.PCDialogue.LINES.solved;
      state.speaker = 'Wren';
      return true;
    }
    if (hotspotId === 'mechanism') return useOnMechanism(state, itemId);
    if (hotspotId === 'bellrope') return useOnBellRope(state, itemId);
    return false;
  }

  function useOnMechanism(state, itemId) {
    if (itemId === 'gear' && !state.flags.gearInstalled) {
      state.flags.gearInstalled = true;
      state.inventory = state.inventory.filter((i) => i.id !== 'gear');
      state.selected = 'oil';
      state.dialogue = window.PCDialogue.LINES.mechanismGear;
      state.speaker = 'Wren';
      state.choices = null;
      window.PCAudio.tick();
      return true;
    }
    if (state.flags.gearInstalled) {
      state.dialogue = 'The gear is in place and the hands tremble, eager to move. Now the bell rope — it needs oil.';
      state.speaker = 'Wren';
      return true;
    }
    state.dialogue = window.PCDialogue.LINES.mechanismIdle;
    state.speaker = 'Wren';
    return true;
  }

  function useOnBellRope(state, itemId) {
    if (itemId === 'oil' && state.flags.gearInstalled && !state.flags.oiled) {
      state.flags.oiled = true;
      state.flags.solved = true;
      state.inventory = state.inventory.filter((i) => i.id !== 'oil');
      state.selected = null;
      state.dialogue = window.PCDialogue.LINES.ropeOiled + ' ' + window.PCDialogue.LINES.solved;
      state.speaker = 'Wren';
      state.choices = null;
      window.PCAudio.chime();
      return true;
    }
    if (itemId === 'oil' && !state.flags.gearInstalled) {
      state.dialogue = 'The rope is oiled and loose — but the clock itself is still missing its gear. Fix the mechanism first.';
      state.speaker = 'Wren';
      return true;
    }
    state.dialogue = window.PCDialogue.LINES.ropeIdle;
    state.speaker = 'Wren';
    return true;
  }

  // Clicking a hotspot with no item selected: examine it, or talk to Horace.
  function clickHotspot(state, hotspotId) {
    if (hotspotId === 'horace') {
      window.PCNpc.greet(state);
      return;
    }
    if (state.selected) {
      useItemOn(state, state.selected, hotspotId);
      return;
    }
    if (hotspotId === 'mechanism') {
      state.dialogue = state.flags.gearInstalled
        ? 'The gear is in place and the hands tremble, eager to move. Now the bell rope — it needs oil.'
        : window.PCDialogue.LINES.mechanismIdle;
    } else if (hotspotId === 'bellrope') {
      state.dialogue = window.PCDialogue.LINES.ropeIdle;
    }
    state.speaker = 'Wren';
    state.choices = null;
  }

  window.PCPuzzles = { useItemOn, clickHotspot };
})();

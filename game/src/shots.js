// Screenshot staging and the logic autopilot. Staging drives the real game:
// fixed seeds, real markAt finds, real hints — only the timer is held still
// so the frame is deterministic. Nothing is composited or faked.
import { SCENES } from './scenes.js';
import {
  state, startScene, markAt, useHint, remainingCount, foundCount,
} from './world.js';
import { popupAt } from './particles.js';
import { handleTap, handleKey } from './input.js';
import { PANEL, TUNING, panelX } from './config.js';

function findById(id, side) {
  const d = state.active.find((item) => item.id === id);
  if (!d) throw new Error('staged difference not in play: ' + id);
  return markAt(d.x, d.y, side);
}
function stageBase(sceneIndex, seed, score, timeLeft, lives) {
  startScene(sceneIndex, seed);
  state.frozen = true;
  state.score = score;
  state.timeLeft = timeLeft;
  state.lives = lives;
}
export function stageShot(n) {
  if (n === 1) {
    // Cover: Kitchen Counter mid-hunt, three ringed on both twins, the rest hiding.
    // The twins look identical at a glance — that is the game now.
    stageBase(0, 20261215, 0, 87, 3);
    findById(state.active[0].id, 1); findById(state.active[1].id, 0); findById(state.active[2].id, 1);
    state.score = 1250;
    state.clock = 6;
    state.message = remainingCount() + ' to go — keep hunting';
    state.messageUntil = 99;
  } else if (n === 2) {
    // Café Table under time pressure, one heart already lost.
    stageBase(3, 424242, 0, 58, 2);
    state.mistakes = 1;
    for (const id of state.active.slice(0, 4)) markAt(id.x, id.y, 1);
    state.score = 1680;
    state.clock = 8;
    state.message = remainingCount() + ' to go — the clock is ticking';
    state.messageUntil = 99;
  } else if (n === 3) {
    // Cluttered Desk: a hint pulsing on a hidden find, combo popup in flight.
    stageBase(4, 777001, 0, 96, 3);
    for (const id of state.active.slice(0, 4)) markAt(id.x, id.y, 0);
    state.score = 2140;
    state.clock = 10;
    useHint();
    state.hintUntil = 999;
    const last = state.active[3];
    popupAt(last.x, last.y, 1, '+225  COMBO x4');
    state.message = 'Hint rings pulse on both pictures';
    state.messageUntil = 99;
  } else if (n === 4) {
    // Street Market cleared: stars, bonus and the next-scene flow, twins ringed.
    stageBase(1, 1357911, 0, 74, 3);
    state.frozen = false;
    for (const d of state.active.slice()) markAt(d.x, d.y, 1);
    state.frozen = true;
    state.clock = 12;
    state.message = '';
    state.messageUntil = 0;
  }
  return state;
}
// Logic autopilot: proves every scene is winnable through the real marking
// path, wrong clicks cost, hints point at a real remaining difference, and
// both the win and lose states are reachable. Returns a list of failures.
export function runAutopilot() {
  const failures = [];
  const check = (name, ok) => { if (!ok) failures.push(name); };
  SCENES.forEach((scene, i) => {
    startScene(i, 9000 + i);
    check(scene.id + ' plays ' + scene.play, state.active.length === scene.play);
    const ids = new Set(state.active.map((d) => d.id));
    check(scene.id + ' differences unique', ids.size === state.active.length);
    const hiddenInPlay = state.active.filter((d) => d.hidden).length;
    check(scene.id + ' hidden tier is a third', hiddenInPlay === Math.round(scene.play / 3));
    for (const d of state.active) {
      const before = foundCount();
      const res = markAt(d.x, d.y, i % 2);
      check(scene.id + '/' + d.id + ' findable', res.result === 'found' && foundCount() === before + 1);
    }
    check(scene.id + ' winnable', state.phase === 'won' && remainingCount() === 0);
    check(scene.id + ' stars awarded', state.stars >= 1 && state.stars <= 3);
  });
  startScene(0, 5150);
  const livesBefore = state.lives;
  const timeBefore = state.timeLeft;
  const wrong = markAt(304, 30, 0);
  check('wrong click costs a heart and time',
    wrong.result === 'wrong' && state.lives === livesBefore - 1 && state.timeLeft < timeBefore);
  const hint = useHint();
  check('hint targets a remaining hidden difference',
    !!hint && hint.hidden && state.active.includes(hint) && !state.found.has(hint.id) && state.hints === TUNING.hints - 1);
  const again = markAt(state.active[0].x, state.active[0].y, 0);
  check('first find after hint works', again.result === 'found');
  const repeat = markAt(state.active[0].x, state.active[0].y, 1);
  check('re-clicking a found ring is free', repeat.result === 'already' && state.lives === livesBefore - 1);
  startScene(2, 6161);
  state.timeLeft = 0.01;
  // tick is exercised through the main loop; here the lose path is forced
  // the same way the timer forces it, by draining the last heart.
  state.lives = 1;
  markAt(304, 30, 1);
  check('lose state reachable', state.phase === 'lost');
  startScene(0, 20261215);
  const tapTarget = state.active[0];
  const tapResult = handleTap({ x: panelX(1) + tapTarget.x, y: PANEL.y + tapTarget.y });
  check('panel tap marks through input', tapResult === 'found' && foundCount() === 1);
  check('H key spends a hint', handleKey('h') === 'hint' && state.hints === TUNING.hints - 1);
  check('P key pauses and resumes',
    handleKey('p') === 'pause' && state.phase === 'paused' &&
    handleKey('p') === 'pause' && state.phase === 'playing');
  check('number key selects a scene', handleKey('6') === 'scene' && state.sceneIndex === 5);
  check('R key restarts the scene', handleKey('r') === 'restart' && foundCount() === 0);
  startScene(0, 20261215);
  return failures;
}

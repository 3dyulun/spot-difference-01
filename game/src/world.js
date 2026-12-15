// Game state and rules: the hunt itself. Marking, hints, timer, lives, streaks,
// score, win and lose. Rendering and input read this state; they never own it.
import { TUNING } from './config.js';
import { SCENES, sceneByIndex, hiddenPerRun } from './scenes.js';
import { shuffledCopy } from './random.js';
import { makeRng, pickSubset } from './random.js';
import { burstAt, popupAt, wrongAt, clearEffects, updateEffects } from './particles.js';
import { playFind, playWrong, playHint, playWin, playLose, playTick } from './audio.js';

export const state = {
  sceneIndex: 0,
  scene: SCENES[0],
  active: [],            // difference objects in play this run
  found: new Set(),      // ids already ringed
  foundAt: new Map(),    // id -> seconds clock, for the ring pop animation
  phase: 'playing',      // playing | won | lost | paused
  score: 0,
  totalScore: 0,
  timeLeft: 0,
  timeLimit: 0,
  lives: TUNING.lives,
  hints: TUNING.hints,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsUsed: 0,
  clock: 0,              // seconds since this scene started, drives animations
  hintTarget: null,
  hintUntil: 0,
  message: '',
  messageUntil: 0,
  stars: 0,
  winBonus: 0,
  completed: new Set(),
  frozen: false,         // screenshot staging: timer held, animations still run
  seed: 1,
  lastTickSecond: -1,
};
export function remainingCount() { return state.active.length - state.found.size; }
export function foundCount() { return state.found.size; }
function say(text, seconds = 2.6) {
  state.message = text;
  state.messageUntil = state.clock + seconds;
}
export function startScene(index, seed) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  state.scene = sceneByIndex(state.sceneIndex);
  state.seed = seed === undefined ? (Date.now() % 1000000000) : seed;
  const rng = makeRng(state.seed + state.sceneIndex * 7919);
  // Stratified hunt: roughly a third of every run is the hidden tier, the
  // rest deceptive-but-findable, shuffled together so order gives nothing away.
  const hiddenPool = state.scene.diffs.filter((d) => d.hidden);
  const plainPool = state.scene.diffs.filter((d) => !d.hidden);
  const hiddenCount = Math.min(hiddenPerRun(state.scene), hiddenPool.length);
  state.active = shuffledCopy(
    pickSubset(hiddenPool, hiddenCount, rng)
      .concat(pickSubset(plainPool, state.scene.play - hiddenCount, rng)), rng);
  state.found = new Set();
  state.foundAt = new Map();
  state.phase = 'playing';
  state.score = 0;
  state.timeLimit = state.scene.time;
  state.timeLeft = state.scene.time;
  state.lives = TUNING.lives;
  state.hints = TUNING.hints;
  state.streak = 0;
  state.bestStreak = 0;
  state.mistakes = 0;
  state.hintsUsed = 0;
  state.clock = 0;
  state.hintTarget = null;
  state.hintUntil = 0;
  state.stars = 0;
  state.winBonus = 0;
  state.lastTickSecond = -1;
  clearEffects();
  say('Find ' + state.active.length + ' differences — a third are deeply hidden', 3.4);
  return state.scene;
}
export function restartScene() { return startScene(state.sceneIndex); }
export function nextScene() { return startScene(state.sceneIndex + 1); }
export function togglePause() {
  if (state.phase === 'playing') state.phase = 'paused';
  else if (state.phase === 'paused') state.phase = 'playing';
  return state.phase;
}
// The one marking path: mouse, touch, keyboard autopilot and screenshot
// staging all land here, in panel-local coordinates on either twin.
export function markAt(x, y, side) {
  if (state.phase !== 'playing') return { result: 'ignored' };
  let best = null;
  let bestDist = Infinity;
  for (const d of state.active) {
    if (state.found.has(d.id)) continue;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = d; bestDist = dist; }
  }
  if (best) {
    state.found.add(best.id);
    state.foundAt.set(best.id, state.clock);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = TUNING.findScore + (state.streak - 1) * TUNING.streakStep + (best.hidden ? 100 : 0);
    state.score += gained;
    if (state.hintTarget && state.hintTarget.id === best.id) state.hintTarget = null;
    burstAt(best.x, best.y, 0);
    burstAt(best.x, best.y, 1);
    popupAt(best.x, best.y, side,
      (best.hidden ? 'HIDDEN +' : '+') + gained + (state.streak >= 3 ? '  COMBO x' + state.streak : ''));
    playFind(state.streak);
    const left = remainingCount();
    if (left === 0) winScene();
    else say(left === 1 ? 'One more to go — you can do it' : left + ' to go — keep hunting');
    return { result: 'found', diff: best, gained, remaining: left };
  }
  // A click on an already-ringed difference is free; anywhere else costs.
  for (const d of state.active) {
    if (state.found.has(d.id) && Math.hypot(x - d.x, y - d.y) <= d.r) {
      say('Already found: ' + d.label);
      return { result: 'already', diff: d };
    }
  }
  state.mistakes += 1;
  state.streak = 0;
  state.lives -= 1;
  state.score = Math.max(0, state.score - TUNING.wrongScorePenalty);
  state.timeLeft = Math.max(0, state.timeLeft - TUNING.wrongTimePenalty);
  wrongAt(x, y, side);
  popupAt(x, y, side, '-' + TUNING.wrongTimePenalty + 's  -' + TUNING.wrongScorePenalty, '#ff8095');
  playWrong();
  if (state.lives <= 0) loseScene('Out of hearts');
  else if (state.timeLeft <= 0) loseScene('Out of time');
  else say('Not there — ' + state.lives + (state.lives === 1 ? ' heart' : ' hearts') + ' left');
  return { result: 'wrong', lives: state.lives };
}
export function useHint() {
  if (state.phase !== 'playing') return null;
  const left = state.active.filter((d) => !state.found.has(d.id));
  if (!left.length) return null;
  if (state.hints <= 0) { say('No hints left — trust your eyes'); return null; }
  state.hints -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - TUNING.hintScoreCost);
  // Hints hunt the hidden tier first: that is what they are for now.
  state.hintTarget = left.find((d) => d.hidden) || left[0];
  state.hintUntil = state.clock + 2.8;
  playHint();
  say('Hint: look where the rings pulse');
  return state.hintTarget;
}
function winScene() {
  state.phase = 'won';
  state.completed.add(state.sceneIndex);
  const timeBonus = Math.ceil(state.timeLeft) * TUNING.timeBonusPerSecond;
  const cleanBonus = state.mistakes === 0 ? TUNING.noMistakeBonus : 0;
  state.winBonus = timeBonus + cleanBonus;
  state.score += state.winBonus;
  state.totalScore += state.score;
  state.stars = 1 + (state.mistakes <= 1 ? 1 : 0) + (state.hintsUsed === 0 && state.mistakes === 0 ? 1 : 0);
  say('Scene complete — every difference found', 6);
  playWin();
}
function loseScene(reason) {
  state.phase = 'lost';
  state.loseReason = reason;
  say(reason + ' — ' + remainingCount() + ' still hiding', 6);
  playLose();
}
export function tick(dt) {
  state.clock += dt;
  updateEffects(dt);
  if (state.phase !== 'playing' || state.frozen) return;
  state.timeLeft -= dt;
  const whole = Math.ceil(state.timeLeft);
  if (whole <= 10 && whole >= 1 && whole !== state.lastTickSecond) {
    state.lastTickSecond = whole;
    playTick();
  }
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    loseScene('Out of time');
  }
}
export function hintActive() {
  return state.hintTarget && state.clock < state.hintUntil ? state.hintTarget : null;
}
export function statusLine() {
  return state.scene.name + ': found ' + foundCount() + ' of ' + state.active.length +
    ', ' + remainingCount() + ' to go, score ' + state.score;
}

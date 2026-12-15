// Twinlight Atelier layout and tuning constants, shared by render, input and shots.
export const VIEW_W = 1280;
export const VIEW_H = 800;
// The two twin pictures: large, side by side, filling most of the frame.
export const PANEL = { leftX: 14, rightX: 658, y: 86, w: 608, h: 512 };
export const HUD_H = 76;
export const STRIP = { y: 610, cardW: 200, cardH: 118, gap: 8, x: 14 };
export const BUTTONS = {
  hint: { x: 1042, y: 14, w: 98, h: 48, label: 'HINT' },
  pause: { x: 1148, y: 14, w: 44, h: 48, label: 'II' },
  mute: { x: 1200, y: 14, w: 66, h: 48, label: 'SOUND' },
  next: { x: 545, y: 470, w: 190, h: 52, label: 'NEXT SCENE' },
  retry: { x: 545, y: 470, w: 190, h: 52, label: 'TRY AGAIN' },
  resume: { x: 545, y: 430, w: 190, h: 52, label: 'RESUME' },
};
export const TUNING = {
  lives: 3,
  hints: 2,
  wrongTimePenalty: 12,
  wrongScorePenalty: 40,
  hintScoreCost: 150,
  findScore: 150,
  streakStep: 25,
  noMistakeBonus: 500,
  timeBonusPerSecond: 5,
};
export const PALETTE = {
  ink: '#2b1d33', cream: '#fff6e8', gold: '#ffb43a', coral: '#ff5d73',
  teal: '#1fb6a6', plum: '#3a2440', plumDeep: '#241a2e', paper: '#f7ead2',
};
export function panelX(side) { return side === 0 ? PANEL.leftX : PANEL.rightX; }
export function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
}

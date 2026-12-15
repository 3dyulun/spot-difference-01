// Scene catalogue: six everyday photorealistic twin pictures, their
// difference pools and rising difficulty. Coordinates are panel-local
// (608 x 512). Each scene ships one local photo (game/photos/); the right
// twin applies each active difference as a small programmatic edit
// (see photo.js): dim, brighten, hue, desat, blur, contrast, clone or shift,
// feathered so the edge vanishes at a glance. Each run plays `play` of the
// pool, shuffled, so a replay hides a slightly different set. Roughly a
// third of every run is the hidden tier (hidden: true): one tile in a grid,
// one jar in a row, one key among many — genuinely hard even when scanning
// carefully, but always a real rendered change inside its click radius.
// The rest stay deceptive-but-findable so a good player makes progress.
export const SCENES = [
  {
    id: 'kitchen', name: 'Kitchen Counter', sub: 'spice jars, kettle and sliced bread', play: 8, time: 140, difficulty: 1,
    photo: 'photos/kitchen.jpg',
    diffs: [
      { id: 'tile', x: 475, y: 125, r: 24, hidden: true, label: 'one backsplash tile darker', edit: { type: 'dim', amt: 0.8, w: 46, h: 46 } },
      { id: 'jar', x: 185, y: 278, r: 24, hidden: true, label: 'one spice jar changed colour', edit: { type: 'hue', deg: 45, w: 30, h: 46 } },
      { id: 'magnet', x: 586, y: 298, r: 22, hidden: true, label: 'fridge magnet missing', edit: { type: 'clone', dx: -6, dy: 52, w: 26, h: 26 } },
      { id: 'knob', x: 492, y: 438, r: 22, hidden: true, label: 'drawer knob dimmer', edit: { type: 'dim', amt: 0.6, w: 30, h: 30 } },
      { id: 'utensil', x: 270, y: 182, r: 28, label: 'spatula missing', edit: { type: 'clone', dx: 62, dy: 0, w: 42, h: 74 } },
      { id: 'orange', x: 35, y: 262, r: 28, label: 'orange turned green', edit: { type: 'hue', deg: 70, w: 46, h: 46 } },
      { id: 'mug', x: 162, y: 332, r: 28, label: 'blue mug changed colour', edit: { type: 'hue', deg: 95, sat: 1.5, w: 58, h: 58 } },
      { id: 'bread', x: 300, y: 330, r: 30, label: 'bread paler', edit: { type: 'desat', sat: 0.35, w: 76, h: 52 } },
      { id: 'handle', x: 405, y: 220, r: 26, label: 'kettle handle darker', edit: { type: 'dim', amt: 0.68, w: 74, h: 28 } },
      { id: 'basil', x: 584, y: 72, r: 26, label: 'basil leaves paler', edit: { type: 'desat', sat: 0.3, w: 52, h: 72 } },
      { id: 'cork', x: 168, y: 368, r: 24, label: 'cork missing', edit: { type: 'clone', dx: 64, dy: 6, w: 32, h: 24 } },
      { id: 'mill', x: 522, y: 305, r: 26, label: 'pepper mill tinted', edit: { type: 'hue', deg: 45, w: 38, h: 72 } },
    ],
  },
  {
    id: 'market', name: 'Street Market', sub: 'fruit crates and price tags', play: 9, time: 160, difficulty: 2,
    photo: 'photos/market.jpg',
    diffs: [
      { id: 'awning', x: 335, y: 32, r: 24, hidden: true, label: 'one awning stripe darker', edit: { type: 'dim', amt: 0.76, w: 34, h: 64 } },
      { id: 'pricetag', x: 482, y: 135, r: 22, hidden: true, label: 'price tag greyer', edit: { type: 'dim', amt: 0.8, w: 36, h: 26 } },
      { id: 'jar', x: 355, y: 208, r: 22, hidden: true, label: 'one jar changed colour', edit: { type: 'hue', deg: 55, w: 30, h: 42 } },
      { id: 'crateslat', x: 140, y: 332, r: 24, hidden: true, label: 'crate slat darker', edit: { type: 'dim', amt: 0.74, w: 72, h: 30 } },
      { id: 'garlic', x: 578, y: 118, r: 22, hidden: true, label: 'garlic string faded', edit: { type: 'desat', sat: 0.3, w: 32, h: 62 } },
      { id: 'oranges', x: 105, y: 200, r: 30, label: 'oranges turned green', edit: { type: 'hue', deg: 65, w: 64, h: 52 } },
      { id: 'cabbage', x: 395, y: 320, r: 30, label: 'cabbage tinted', edit: { type: 'hue', deg: 55, w: 74, h: 62 } },
      { id: 'bananas', x: 520, y: 195, r: 28, label: 'bananas paler', edit: { type: 'desat', sat: 0.3, w: 74, h: 52 } },
      { id: 'scale', x: 448, y: 245, r: 26, label: 'scale dial blurred', edit: { type: 'blur', px: 2.6, w: 46, h: 46 } },
      { id: 'sunflower', x: 468, y: 428, r: 28, label: 'sunflower changed colour', edit: { type: 'hue', deg: 65, w: 52, h: 52 } },
      { id: 'lavender', x: 532, y: 405, r: 28, label: 'lavender tinted', edit: { type: 'hue', deg: 75, w: 62, h: 74 } },
      { id: 'apples', x: 245, y: 195, r: 28, label: 'apples paler', edit: { type: 'desat', sat: 0.4, w: 64, h: 52 } },
      { id: 'herbs', x: 45, y: 105, r: 26, label: 'herb bundle paler', edit: { type: 'desat', sat: 0.12, w: 42, h: 72 } },
    ],
  },
  {
    id: 'living', name: 'Cosy Living Room', sub: 'sofa, bookshelf and lamplight', play: 10, time: 175, difficulty: 2,
    photo: 'photos/living.jpg',
    diffs: [
      { id: 'bookspine', x: 520, y: 128, r: 22, hidden: true, label: 'books on one shelf darker', edit: { type: 'dim', amt: 0.68, w: 28, h: 54 } },
      { id: 'curtain', x: 18, y: 300, r: 22, hidden: true, label: 'curtain pattern faded', edit: { type: 'contrast', amt: 0.68, w: 32, h: 64 } },
      { id: 'remote', x: 195, y: 337, r: 22, hidden: true, label: 'remote control darker', edit: { type: 'dim', amt: 0.62, w: 46, h: 22 } },
      { id: 'rug', x: 300, y: 478, r: 24, hidden: true, label: 'rug diamond tinted', edit: { type: 'hue', deg: 42, w: 64, h: 36 } },
      { id: 'candle', x: 505, y: 145, r: 20, hidden: true, label: 'shelf candle brighter', edit: { type: 'brighten', amt: 1.4, w: 26, h: 26 } },
      { id: 'cushion', x: 195, y: 262, r: 30, label: 'yellow cushion changed colour', edit: { type: 'hue', deg: 65, w: 64, h: 54 } },
      { id: 'lamp', x: 85, y: 128, r: 28, label: 'floor lamp dimmer', edit: { type: 'dim', amt: 0.76, w: 84, h: 58 } },
      { id: 'picture', x: 275, y: 128, r: 28, label: 'picture leaf faded', edit: { type: 'desat', sat: 0.22, w: 58, h: 72 } },
      { id: 'clock', x: 275, y: 42, r: 28, label: 'clock face tinted', edit: { type: 'hue', deg: 42, w: 58, h: 58 } },
      { id: 'plant', x: 55, y: 278, r: 28, label: 'floor plant paler', edit: { type: 'desat', sat: 0.35, w: 52, h: 62 } },
      { id: 'mug', x: 155, y: 332, r: 24, label: 'mug tinted', edit: { type: 'hue', deg: 55, w: 42, h: 42 } },
      { id: 'throw', x: 438, y: 305, r: 28, label: 'throw blanket tinted', edit: { type: 'hue', deg: 45, w: 54, h: 70 } },
      { id: 'owl', x: 545, y: 148, r: 24, label: 'owl ornament darker', edit: { type: 'dim', amt: 0.66, w: 32, h: 38 } },
    ],
  },
  {
    id: 'cafe', name: 'Café Table', sub: 'teapot, macarons and croissants', play: 10, time: 185, difficulty: 3,
    photo: 'photos/cafe.jpg',
    diffs: [
      { id: 'pendant', x: 300, y: 72, r: 26, hidden: true, label: 'pendant lamp dimmer', edit: { type: 'dim', amt: 0.78, w: 74, h: 46 } },
      { id: 'macaron', x: 355, y: 340, r: 22, hidden: true, label: 'macaron missing', edit: { type: 'clone', dx: 40, dy: 4, w: 36, h: 30 } },
      { id: 'sugar', x: 62, y: 398, r: 22, hidden: true, label: 'sugar cube missing', edit: { type: 'clone', dx: 48, dy: 12, w: 28, h: 24 } },
      { id: 'cup', x: 78, y: 212, r: 22, hidden: true, label: 'shelf cup tinted', edit: { type: 'hue', deg: 95, sat: 1.9, w: 42, h: 38 } },
      { id: 'berries', x: 455, y: 392, r: 20, hidden: true, label: 'berries missing', edit: { type: 'clone', dx: -46, dy: 6, w: 28, h: 26 } },
      { id: 'teapot', x: 45, y: 340, r: 30, label: 'teapot tinted', edit: { type: 'hue', deg: 38, w: 70, h: 62 } },
      { id: 'croissant', x: 285, y: 385, r: 30, label: 'croissants paler', edit: { type: 'desat', sat: 0.38, w: 94, h: 62 } },
      { id: 'cherry', x: 462, y: 318, r: 24, label: 'cake cherry missing', edit: { type: 'clone', dx: 6, dy: -48, w: 28, h: 28 } },
      { id: 'flowers', x: 545, y: 255, r: 30, label: 'flowers tinted', edit: { type: 'hue', deg: 52, w: 68, h: 82 } },
      { id: 'coffee', x: 145, y: 345, r: 28, label: 'coffee darker', edit: { type: 'dim', amt: 0.72, w: 64, h: 46 } },
      { id: 'napkin', x: 85, y: 420, r: 28, label: 'napkin tinted', edit: { type: 'hue', deg: 90, sat: 1.7, tint: 'rgba(110,150,255,0.32)', w: 80, h: 50 } },
      { id: 'plates', x: 415, y: 218, r: 26, label: 'plate stack greyer', edit: { type: 'dim', amt: 0.84, w: 74, h: 38 } },
      { id: 'window', x: 205, y: 125, r: 28, label: 'window view tinted', edit: { type: 'hue', deg: 45, w: 62, h: 70 } },
    ],
  },
  {
    id: 'desk', name: 'Cluttered Desk', sub: 'monitor, sticky notes and cold coffee', play: 11, time: 205, difficulty: 3,
    photo: 'photos/desk.jpg',
    diffs: [
      { id: 'icon', x: 305, y: 232, r: 24, hidden: true, label: 'one screen tile changed colour', edit: { type: 'hue', deg: 75, w: 46, h: 42 } },
      { id: 'key', x: 300, y: 415, r: 22, hidden: true, label: 'keyboard patch darker', edit: { type: 'dim', amt: 0.58, w: 42, h: 28 } },
      { id: 'pin', x: 462, y: 92, r: 20, hidden: true, label: 'pinboard pin missing', edit: { type: 'clone', dx: 34, dy: 8, w: 24, h: 24 } },
      { id: 'calendar', x: 575, y: 150, r: 24, hidden: true, label: 'wall calendar faded', edit: { type: 'contrast', amt: 0.58, w: 54, h: 94 } },
      { id: 'sticky2', x: 512, y: 248, r: 22, hidden: true, label: 'sticky note changed colour', edit: { type: 'hue', deg: 65, w: 46, h: 46 } },
      { id: 'sticky', x: 215, y: 88, r: 28, label: 'pink sticky changed colour', edit: { type: 'hue', deg: 85, w: 54, h: 54 } },
      { id: 'lamp', x: 42, y: 155, r: 28, label: 'desk lamp dimmer', edit: { type: 'dim', amt: 0.78, w: 62, h: 62 } },
      { id: 'mug', x: 48, y: 390, r: 26, label: 'mug tinted', edit: { type: 'hue', deg: 58, w: 58, h: 62 } },
      { id: 'books', x: 42, y: 300, r: 28, label: 'book stack tinted', edit: { type: 'hue', deg: 42, w: 64, h: 72 } },
      { id: 'plant', x: 118, y: 345, r: 26, label: 'desk plant paler', edit: { type: 'desat', sat: 0.35, w: 58, h: 72 } },
      { id: 'headphones', x: 520, y: 365, r: 28, label: 'headphones darker', edit: { type: 'dim', amt: 0.68, w: 84, h: 72 } },
      { id: 'mouse', x: 498, y: 418, r: 24, label: 'mouse tinted', edit: { type: 'brighten', amt: 1.55, w: 54, h: 38 } },
      { id: 'tape', x: 345, y: 458, r: 24, label: 'tape roll missing', edit: { type: 'clone', dx: 58, dy: 4, w: 38, h: 30 } },
      { id: 'notebook', x: 530, y: 468, r: 28, label: 'notebook tinted', edit: { type: 'hue', deg: 48, w: 94, h: 52 } },
    ],
  },
  {
    id: 'supermarket', name: 'Supermarket Aisle', sub: 'cans, cartons and a full trolley', play: 12, time: 220, difficulty: 4,
    photo: 'photos/supermarket.jpg',
    diffs: [
      { id: 'jar', x: 72, y: 205, r: 22, hidden: true, label: 'one jar tinted', edit: { type: 'hue', deg: 48, w: 36, h: 50 } },
      { id: 'carton', x: 25, y: 300, r: 22, hidden: true, label: 'milk carton greyer', edit: { type: 'dim', amt: 0.84, w: 36, h: 72 } },
      { id: 'pricetag', x: 118, y: 245, r: 20, hidden: true, label: 'price tag darker', edit: { type: 'dim', amt: 0.78, w: 38, h: 22 } },
      { id: 'floortile', x: 300, y: 455, r: 24, hidden: true, label: 'floor tile darker', edit: { type: 'dim', amt: 0.86, w: 58, h: 42 } },
      { id: 'ceilinglight', x: 305, y: 42, r: 26, hidden: true, label: 'ceiling light dimmer', edit: { type: 'dim', amt: 0.82, w: 88, h: 36 } },
      { id: 'bananas', x: 530, y: 425, r: 28, label: 'trolley bananas paler', edit: { type: 'desat', sat: 0.32, w: 58, h: 62 } },
      { id: 'breadbag', x: 545, y: 465, r: 28, label: 'bread bag tinted', edit: { type: 'hue', deg: 38, w: 72, h: 72 } },
      { id: 'cartons', x: 462, y: 400, r: 28, label: 'trolley cartons greyer', edit: { type: 'dim', amt: 0.86, w: 74, h: 62 } },
      { id: 'cans', x: 492, y: 478, r: 26, label: 'trolley cans darker', edit: { type: 'dim', amt: 0.78, w: 64, h: 46 } },
      { id: 'boxes', x: 95, y: 405, r: 28, label: 'cardboard boxes tinted', edit: { type: 'hue', deg: 32, w: 94, h: 72 } },
      { id: 'bottles', x: 72, y: 300, r: 28, label: 'bottles faded', edit: { type: 'contrast', amt: 0.78, w: 64, h: 84 } },
      { id: 'jarsright', x: 545, y: 205, r: 28, label: 'right shelf jars tinted', edit: { type: 'hue', deg: 42, w: 74, h: 52 } },
      { id: 'bananasleft', x: 145, y: 365, r: 26, label: 'shelf bananas paler', edit: { type: 'desat', sat: 0.38, w: 58, h: 58 } },
      { id: 'backshelf', x: 300, y: 255, r: 28, label: 'back shelf tinted', edit: { type: 'hue', deg: 42, w: 94, h: 52 } },
      { id: 'breadleft', x: 35, y: 455, r: 28, label: 'bread loaves tinted', edit: { type: 'hue', deg: 38, w: 72, h: 62 } },
    ],
  },
];
export function sceneByIndex(index) { return SCENES[((index % SCENES.length) + SCENES.length) % SCENES.length]; }
export function totalDifferences() { return SCENES.reduce((sum, s) => sum + s.play, 0); }
export function hiddenPerRun(scene) { return Math.round(scene.play / 3); }

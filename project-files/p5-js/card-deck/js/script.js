/**
 * Missing Assets
 * Erica Galvez

 *
 * Add ?fast to the page URL to make every timer 10 seconds while testing.
 */

"use strict";

/* ================= APPEARANCE SETTINGS ================= */

// Text and button size. The UI scales up on large screens (PC) and down on small ones (phone).
let UI_SCALE_LARGE = 1.2;
let UI_SCALE_SMALL = 1.05;

// Makes every piece of text bold.
let ALWAYS_BOLD = true;

// Color of the smaller grey/red text (subtitles and hints).
// Grey: '#a8a8a8'   Red: '#e04b3a'
let SUBTEXT_COLOR = '#a8a8a8';

/**
 * FONTS. Each kind of text has its own font:
 * If a font file can't be found, the game uses FALLBACK_FONT instead.
 */

const FONTS = {
    title:   { name: 'NeedForFont', file: 'assets/fonts/need-for-font.regular.ttf', weights: '' },
    heading: { name: 'GameOnlineDemoRegular',     file: 'assets/fonts/GameOnlineDemoRegular.ttf', weights: '400;700' },
    body:    { name: 'Nunito',      file: '', weights: '400;700' },
    button:  { name: 'SupplyCenter',     file: 'assets/fonts/supply-center.regular.ttf', weights: '400;700' },
};
const FALLBACK_FONT = 'Fredoka';

// Optional: one shared card-back image for all decks (or null).
let CARD_BACK_IMAGE = null; // <-- BACK IMAGE FOR ALL DECKS

// If null, CARD_BACK_IMAGE is used, and if that is null too a placeholder back is drawn.
let CATEGORIES = [
  { key: 'genre', back: 'assets/images/GENREBACK.png',   label: 'Genre',   color: '#f6b73c' },
  { key: 'setting', back: 'assets/images/SETTINGBACK.png', label: 'Setting', color: '#1fa6a0' },
  { key: 'action', back: 'assets/images/ACTIONBACK.png',  label: 'Action',  color: '#3348d1' },
  { key: 'twist', back: 'assets/images/TWISTBACK.png',   label: 'Twist',   color: '#8a5cf5', secret: true }, // stays face-down until the twist step
];

/**
 * Card shape. CARD_RATIO is height divided by width, so it must match your art.
 * Landscape 4:3 art (like 974 x 728 px) = 0.75. Portrait 5:7 art = 1.4. Square = 1.
 */
const CARD_RATIO = 0.75;

/**
 * Cream border around your image (as a fraction of the card size) between the edge of the card
 * and your image. The image is never cropped or stretched. Use 0 for no frame.
 */
const CARD_PADDING = 0.045;

/**
 * Makes a card from a name and an image path (null = blank placeholder).
 */
function mk(name, image) {
  return { name: name, image: image };
}

const CARD_DATA = {
  genre: [
    mk('Horror', 'assets/images/HORROR.png'), 
    mk('Puzzle', 'assets/images/PUZZLE.png'), 
    mk('RPG', 'assets/images/RPG.png'), 
    mk('OpenWorld', 'assets/images/OPENWORLD.png'),
    mk('Romance', 'assets/images/ROMANCE.png'), 
    mk('Strategy', 'assets/images/STRAT.png'), 
    mk('Shooter', 'assets/images/SHOOTER.png'), 
    mk('Survival', 'assets/images/SURVIVAL.png'),
    mk('Visual novel', 'assets/images/NOVEL.png'), 
    mk('Fantasy', 'assets/images/FANTASY.png'), 
    mk('Simulation', 'assets/images/SIM.png'), 
    mk('Adventure', 'assets/images/ADVENTURE.png'),
  ],
  setting: [
    mk('Class', 'assets/images/CLASS.png'), 
    mk('Hospital', 'assets/images/HOSPITAL.png'), 
    mk('Music Studio', 'assets/images/STUDIO.png'), 
    mk('Office', 'assets/images/OFFICE.png'),
    mk('Abandoned Ruins ', 'assets/images/RUINS.png'), 
    mk('Alternate Universe', 'assets/images/UNIVERSE.png'), 
    mk('Grocery Store', 'assets/images/STORE.png'), 
    mk('Gym', 'assets/images/GYM.png'),
    mk('Farm', 'assets/images/FARM.png'), 
    mk('Dinner', 'assets/images/DINNER.png'), 
    mk('Cafe', 'assets/images/CAFE.png'), 
    mk('Bus', 'assets/images/BUS.png'),
  ],
  action: [
    mk('Rewind Time', 'assets/images/REWIND.png'), 
    mk('Return by Death', 'assets/images/RETURNBYDEATH.png'), 
    mk('Freeze Time', 'assets/images/FREEZE.png'), 
    mk('Teleport', 'assets/images/TELEPORT.png'),
    mk('Telekinesis', 'assets/images/TELEKENESIS.png'), 
    mk('Flying', 'assets/images/FLYING.png'), 
    mk('Foresight', 'assets/images/FORESIGHT.png'), 
    mk('Psychometry', 'assets/images/PSYCHOMETRY.png'),
    mk('Control Animals', 'assets/images/CONTROL.png'), 
    mk('Building', 'assets/images/BUILDING.png'), 
    mk('Echo Vision', 'assets/images/ECHOVISION.png'), 
    mk('Emotional Empathy', 'assets/images/EMPATHY.png'),
  ],
  twist: [
    mk('OnlyS peaking the Truth', 'assets/images/TRUTH.png'), 
    mk('Time Moving', 'assets/images/TIMEMOVING.png'), 
    mk('A shared Body', 'assets/images/SHAREDBODY.png'), 
    mk('Constant Motion', 'assets/images/MOTION.png'),
    mk('Limited Color Palette', 'assets/images/LIMITEDCOLOR.png'), 
    mk('Hard Loop', 'assets/images/HARDLOOP.png'), 
    mk('A fragile body', 'assets/images/FRAGILE.png'), 
    mk('Game lies to you', 'assets/images/GAMELIES.png'),
    mk('Dead all along', 'assets/images/DEADALONG.png'), 
    mk('Damaged State', 'assets/images/DAMAGED.png'), 
    mk('Antagonist', 'assets/images/ANTAGONIST.png'), 
    mk('Unreliable Memory', 'assets/images/MEMORY.png'),
  ],
};

/* ================= GAME ================= */

let CONFIG = {
  concept: 7 * 60,   // seconds: rough concept (5–10 min range)
  finalize: 7 * 60,  // seconds: finalize the pitch
  present: 5 * 60,   // seconds: per-player presentation
  fanSize: 7,        // cards shown when a deck spreads out (landscape)
};
if (location.search.includes('fast')) CONFIG.concept = CONFIG.finalize = CONFIG.present = 10;

let CREAM = '#f7efdc', INK = '#1d1530', PANEL = '#3a2d63';
let PLAYER_COLORS = ['#f0553f', '#1fa6a0', '#f6b73c', '#8a5cf5'];
let CONGRATS = [
  'Great ideas come from wild places. Keep going!',
  'That pitch had real spark.',
  "I'd play that. Seriously.",
  'Creative, bold, and a little bit weird. Perfect.',
  'A pitch like that deserves a prototype.',
  'Your twist made everyone lean in.',
  'So close! The next round could be yours.',
  'Studios would fight over that concept.',
];

let CAT = {};
CATEGORIES.forEach(cat => (CAT[cat.key] = cat));

let u = 10;                       // layout unit, recomputed every frame
let scene = 'loading', sceneStart = 0, sub = 'pass', transition = null;
let hot = [], lastClick = 0;      // clickable regions, rebuilt every frame
let numPlayers = 1, players = [], cur = 0, decks = {};
let timerEnd = 0, timerTotal = 1, timerRang = false;
let fanCat = 0, fanT0 = 0, pick = null, twistT0 = 0, selectedVote = null;
let activeFonts = {};   // font name in use for each kind of text (filled in at the bottom of this file)
let overlay = null, results = null, backImg = null;

/* ---------------------------------------------------------- setup */
/**
 * Creates the canvas, sets the drawing defaults, loads card images and starts the loading scene.
 */
function setup() {
  createCanvas(windowWidth, windowHeight);
  rectMode(CENTER);
  imageMode(CENTER);
  textWrap(WORD);
  loadAssets();
  enterScene('loading');
}

/**
 * Resizes the canvas whenever the browser window changes size.
 */
function windowResized() { resizeCanvas(windowWidth, windowHeight); }

/**
 * Loads the card-back image and every card image listed in the card data. Missing images fall back to placeholders.
 */
function loadAssets() {
  if (CARD_BACK_IMAGE) loadImage(CARD_BACK_IMAGE, img => (backImg = img), () => (backImg = null));
  CATEGORIES.forEach(cat => {
    if (cat.back) loadImage(cat.back, img => (cat.backImg = img), () => (cat.backImg = null));
    CARD_DATA[cat.key].forEach(d => {
      if (d.image) loadImage(d.image, img => (d.img = img), () => (d.img = null));
    });
  });
}

/**
 * Builds a freshly shuffled deck for each category.
 */
function shuffleDecks() {
  CATEGORIES.forEach(cat => {
    decks[cat.key] = shuffle(CARD_DATA[cat.key].map((d, i) => ({ cat: cat.key, idx: i, data: d })), true);
  });
}

/* ------------------------------------------------ scene handling */
/**
 * Starts a fade transition to another scene. Optionally runs fn once the scene has switched.
 */
function go(to, fn) {
  if (transition) return;
  transition = { to, fn, t0: millis(), switched: false };
}

/**
 * Switches to a scene right away and resets timers and sub-state as that scene needs.
 */
function enterScene(name, fn) {
  scene = name;
  sceneStart = millis();
  sub = 'pass';
  overlay = null;
  pick = null;
  if (name === 'loading') shuffleDecks();            // fresh shuffle every load / restart
  if (name === 'concept') setTimer(CONFIG.concept);
  if (name === 'finalize') setTimer(CONFIG.finalize);
  if (name === 'present') setTimer(CONFIG.present);
  if (name === 'results') buildResults();
  if (fn) fn();
}

/**
 * Draws the fade overlay and performs the scene switch halfway through it.
 */
function updateTransition() {
  if (!transition) return;
  let p = (millis() - transition.t0) / 450;
  let a;
  if (p < 0.5) a = p * 2;
  else {
    if (!transition.switched) { enterScene(transition.to, transition.fn); transition.switched = true; }
    a = 1 - (p - 0.5) * 2;
  }
  if (p >= 1) { transition = null; return; }
  noStroke();
  fill(0, 0, 0, a * 255);
  rect(width / 2, height / 2, width, height);
}

/**
 * Starts a countdown timer of the given number of seconds.
 */
function setTimer(sec) { timerTotal = sec * 1000; timerEnd = millis() + timerTotal; timerRang = false; }
/**
 * Returns the milliseconds left on the current timer (never below 0).
 */
function timeLeft() { return max(0, timerEnd - millis()); }

/* ------------------------------------------------------- main loop */
/**
 * Runs every frame: draws the background and the current scene, then the My cards overlay and any fade.
 */
function draw() {
  u = constrain(height > width ? width / 32 : min(width / 70, height / 38), 8, 34) * (min(width, height) >= 600 ? UI_SCALE_LARGE : UI_SCALE_SMALL);
  hot = [];
  rectMode(CENTER); imageMode(CENTER);
  background(0);

  switch (scene) {
    case 'loading': sceneLoading(); break;
    case 'setup': sceneSetup(); break;
    case 'draw': sceneDraw(); break;
    case 'concept':
      timerScene('Create your game concept',
        'Use your Genre, Setting and Action cards to come up with a rough game concept.\n\nWrite it on paper and keep it to yourself for now. Go into detail or stay vague, it\u2019s up to you.',
        () => go('share'));
      break;
    case 'share':
      header('Share your ideas');
      para('Take turns telling the group your rough concept out loud.\n\nNo twists yet, just the idea so far.', width / 2, height * 0.45, width * 0.84, height * 0.3, 1.5 * u);
      button('Next', width / 2, height * 0.85, () => go('twist', () => { cur = 0; }));
      myCardsButton();
      break;
    case 'twist': sceneTwist(); break;
    case 'finalize':
      timerScene('Finalize your pitch',
        'Think about what you heard, then turn your concept into a finished pitch.\n\nWork your twist in. Write it down on paper.',
        () => go('present', () => { cur = 0; }));
      break;
    case 'present':
      timerScene(`Player ${cur + 1}: pitch your game`,
        `Explain your game to the group like a mini presentation.\n\nEveryone else, listen closely. You\u2019ll be voting soon. (${cur + 1} of ${numPlayers})`,
        nextPresenter);
      break;
    case 'vote': sceneVote(); break;
    case 'results': sceneResults(); break;
  }

  if (overlay) drawOverlay();
  updateTransition();
  cursor(hot.some(h => h.hit(mouseX, mouseY)) ? HAND : ARROW);
}

/**
 * Handles a mouse click or screen tap by triggering the topmost clickable region under it.
 */
function mousePressed() {
  if (transition || millis() - lastClick < 150) return false;
  lastClick = millis();
  for (let i = hot.length - 1; i >= 0; i--) {
    if (hot[i].hit(mouseX, mouseY)) { hot[i].fn(); break; }
  }
  return false;
}

/* ------------------------------------------------------ UI helpers */
/**
 * Switches to the font for a kind of text: 'title', 'heading', 'body' or 'button'.
 */
function useFont(role) {
  textFont(activeFonts[role] || FALLBACK_FONT);
}

/**
 * Registers a clickable region (a hit test function plus a callback) for this frame.
 */
function addHot(hit, fn) { hot.push({ hit, fn }); }
/**
 * Returns a hit test function for a centered rectangle.
 */
function rectHit(cx, cy, w, h) { return (mx, my) => abs(mx - cx) < w / 2 && abs(my - cy) < h / 2; }

/**
 * Counts how many lines a string takes when word-wrapped to a width at a text size.
 */
function countLines(str, w, size) {
  textSize(size);
  let lines = 0;
  for (let p of str.split('\n')) {
    let line = '';
    lines++;
    for (let word of p.split(' ')) {
      let test = line ? line + ' ' + word : word;
      if (line && textWidth(test) > w) { lines++; line = word; } else line = test;
    }
  }
  return lines;
}

/**
 * Draws centered, word-wrapped text inside a box. Text shrinks automatically if it would not fit.
 */
function para(str, cx, cy, w, h, size, col = CREAM, bold = false, role = bold ? 'heading' : 'body') {
  useFont(role);
  noStroke();
  fill(col);
  textAlign(CENTER, CENTER);
  textStyle(ALWAYS_BOLD || bold ? BOLD : NORMAL);
  str = String(str);
  while (size > 8 && countLines(str, w, size) * size * 1.3 > h) size *= 0.94;   // shrink to fit the box
  textSize(size);
  textLeading(size * 1.3);
  text(str, cx, cy, w, h * 1.5);
}

/**
 * Draws a rounded button and registers it as clickable (unless disabled).
 */
function button(label, cx, cy, onClick, o = {}) {
  let size = o.size || 1.3 * u;
  useFont('button');
  textStyle(BOLD); textSize(size);
  let w = o.w || min(max(textWidth(label) + 3.2 * u, 10 * u), width * 0.92);
  let h = o.h || 3.4 * u;
  let col = o.color || '#f0553f';
  noStroke();
  fill(0, 0, 0, 70);
  rect(cx, cy + h * 0.1, w, h, h / 2);
  fill(col);
  rect(cx, cy, w, h, h / 2);
  fill(o.text || (col === '#f6b73c' ? INK : CREAM));
  textAlign(CENTER, CENTER);
  text(label, cx, cy + size * 0.05);
  if (!o.disabled) addHot(rectHit(cx, cy, w, h), onClick);
}

/**
 * Draws a scene title and an optional subtitle.
 */
function header(title, subtitle) {
  para(title, width / 2, height * 0.09, width * 0.84, height * 0.13, 2.4 * u, CREAM, true);
  if (subtitle) para(subtitle, width / 2, height * 0.17, width * 0.86, height * 0.09, 1.15 * u, SUBTEXT_COLOR);
}

/**
 * Draws the My cards button that opens the card overlay.
 */
function myCardsButton() {
  button('My cards', width - 6 * u, 2.2 * u, () => { overlay = { tab: min(cur, numPlayers - 1), peek: false }; },
    { size: 1 * u, h: 2.5 * u, w: 9 * u, color: PANEL });
}

/**
 * Easing function: fast start, slow finish (input and output from 0 to 1).
 */
let easeOutCubic = t => 1 - pow(1 - t, 3);
/**
 * Easing function: slow start and finish, fast middle (input and output from 0 to 1).
 */
let easeInOut = t => (t < 0.5 ? 4 * t * t * t : 1 - pow(-2 * t + 2, 3) / 2);

/* ------------------------------------------------------------ cards */
/**
 * Runs fn with drawing clipped to a rounded rectangle of the given size.
 */
function clipRound(w, h, r, fn) {
  let ctx = drawingContext;
  ctx.save();
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(-w / 2, -h / 2, w, h, r); else ctx.rect(-w / 2, -h / 2, w, h);
  ctx.clip();
  fn();
  ctx.restore();
}

/**
 * Sets up the position, rotation, scale, alpha and shadow for a card, then calls fn to paint it.
 */
function placeCard(cx, cy, w, o, fn) {
  let h = w * CARD_RATIO, ga = drawingContext.globalAlpha;
  drawingContext.globalAlpha = ga * (o.alpha === undefined ? 1 : o.alpha);
  push();
  translate(cx, cy);
  rotate(o.angle || 0);
  let s = o.scale || 1;
  scale(s * (o.sx === undefined ? 1 : o.sx), s);
  noStroke();
  fill(0, 0, 0, 80);
  rect(w * 0.02, h * 0.03, w, h, w * 0.07);
  fn(w, h);
  pop();
  drawingContext.globalAlpha = ga;
}

/**
 * Finds the back image for a deck by its color: the deck's own image first, then the shared one.
 */
function backFor(tint) {
  let cat = CATEGORIES.find(k => k.color === tint);
  return (cat && cat.backImg) || backImg;
}

/**
 * Paints a full-card image: a thin cream border with the image filling the rest.
 * The image is scaled to fit without cropping or stretching (match CARD_RATIO to your art).
 */
function paintImage(img, w, h) {
  let r = w * 0.05, px = w * CARD_PADDING, py = h * CARD_PADDING;
  noStroke(); fill(CREAM); rect(0, 0, w, h, r);
  let s = min((w - px * 2) / img.width, (h - py * 2) / img.height);
  clipRound(img.width * s, img.height * s, max(0, r - px * 0.5), () => image(img, 0, 0, img.width * s, img.height * s));
  noFill(); stroke(247, 239, 220, 200); strokeWeight(w * 0.008); rect(0, 0, w, h, r);
}

/**
 * Paints the back of a card: your image if there is one, otherwise a blank dark placeholder.
 */
function paintBack(w, h, tint) {
  let bi = backFor(tint), r = w * 0.05;
  if (bi) {
    paintImage(bi, w, h);
    return;
  }
  // blank placeholder: same cream frame as a real card, filled with a dark version of the deck color
  noStroke(); fill(CREAM); rect(0, 0, w, h, r);
  fill(lerpColor(color(tint), color(0), 0.55)); rect(0, 0, w * (1 - CARD_PADDING * 2), h * (1 - CARD_PADDING * 2), r * 0.8);
  noFill(); stroke(247, 239, 220, 200); strokeWeight(h * 0.012); rect(0, 0, w, h, r);
}

/**
 * Paints the front of a card: your image if there is one, otherwise a blank colored placeholder.
 */
function paintFace(card, w, h) {
  let cat = CAT[card.cat], d = card.data, r = w * 0.05;
  if (d.img) {
    paintImage(d.img, w, h);
    return;
  }
  // blank placeholder: same cream frame as a real card, filled with the deck color
  noStroke(); fill(CREAM); rect(0, 0, w, h, r);
  fill(cat.color); rect(0, 0, w * (1 - CARD_PADDING * 2), h * (1 - CARD_PADDING * 2), r * 0.8);
  noFill(); stroke(247, 239, 220, 200); strokeWeight(h * 0.012); rect(0, 0, w, h, r);
}

/**
 * Draws a face-down card.
 */
function cardBack(cx, cy, w, o = {}) { placeCard(cx, cy, w, o, (W, H) => paintBack(W, H, o.tint || '#f6b73c')); }
/**
 * Draws a face-up card.
 */
function cardFace(card, cx, cy, w, o = {}) { placeCard(cx, cy, w, o, (W, H) => paintFace(card, W, H)); }
/**
 * Draws a card mid-flip. f goes from 0 (back showing) to 1 (front showing).
 */
function flipCard(card, cx, cy, w, f, o = {}) {
  let sx = max(0.001, abs(cos(f * PI)));
  let oo = { ...o, sx };
  if (f >= 0.5) cardFace(card, cx, cy, w, oo); else cardBack(cx, cy, w, { ...oo, tint: CAT[card.cat].color });
}

/**
 * Returns true if the point is inside a (possibly rotated) card.
 */
function inCard(mx, my, s, cw) {
  let dx = mx - s.x, dy = my - s.y;
  let lx = dx * cos(s.ang) + dy * sin(s.ang), ly = -dx * sin(s.ang) + dy * cos(s.ang);
  return abs(lx) < cw / 2 && abs(ly) < cw * CARD_RATIO / 2;
}

/* Positions of the four decks: a row on wide screens, 2x2 on tall ones */
/**
 * Returns the width of the large card used on the reveal and twist screens.
 */
function bigCardWidth() {
  return min(height * 0.68, width * 0.82);
}

/**
 * Returns the positions of the four decks: a row on wide screens, a 2x2 grid on tall ones.
 */
function deckLayout() {
  if (width > height * 1.05) {
    let w = min(width * 0.22, height * 0.4);
    return [0, 1, 2, 3].map(i => ({ x: width * (0.125 + 0.25 * i), y: height * 0.52, w }));
  }
  let w = min(width * 0.42, height * 0.27);
  return [0, 1, 2, 3].map(i => ({ x: width * (0.27 + 0.46 * (i % 2)), y: height * (0.37 + 0.25 * floor(i / 2)), w }));
}

/* ----------------------------------------------------------- loading */
/**
 * Intro scene: the decks shuffle with a riffle animation until the player presses Play.
 */
function sceneLoading() {
  let t = millis() - sceneStart;
  let portrait = height > width;
  para('Missing Assets', width / 2, height * (portrait ? 0.1 : 0.15), width * 0.9, height * 0.15, 3.6 * u, CREAM, true, 'title');
  para('Shuffling the cards\u2026', width / 2, height * (portrait ? 0.16 : 0.24), width * 0.9, height * 0.06, 1.3 * u, SUBTEXT_COLOR);
  deckLayout().forEach((L, i) => {
    for (let k = 0; k < 5; k++) {
      let ph = t / 240 + i * 1.3 + k * 0.9;
      cardBack(L.x + sin(ph) * L.w * 0.3 * (k % 2 ? 1 : -1), L.y - k * 2 + sin(ph * 0.7) * 4, L.w,
        { tint: CATEGORIES[i].color, angle: sin(ph) * 0.12 * (k % 2 ? 1 : -1) });
    }
  });
  button('Play', width / 2, height * 0.9, () => go('setup'), { color: '#f0553f' });
}

/* ------------------------------------------------------------- setup */
/**
 * Setup scene: the title and the choice of how many players (1 to 4).
 */
function sceneSetup() {
  para('Missing Assets', width / 2, height * 0.14, width * 0.9, height * 0.15, 3.6 * u, CREAM, true, 'title');
  para('Draw cards, invent a game, pitch it to your friends, and vote for the best one. Pass the device around the table.',
    width / 2, height * 0.28, width * 0.8, height * 0.16, 1.3 * u, SUBTEXT_COLOR);
  para('How many players?', width / 2, height * 0.45, width * 0.8, height * 0.08, 1.7 * u, CREAM, true);
  let d = min(width * 0.2, height * 0.2, 11 * u), r = d * 0.4;   // sized by width AND height so nothing overlaps
  for (let i = 1; i <= 4; i++) {
    let x = width / 2 + (i - 2.5) * d, y = height * 0.62, on = numPlayers === i;
    noStroke(); fill(on ? PLAYER_COLORS[i - 1] : PANEL); circle(x, y, r * 2);
    if (on) { noFill(); stroke(CREAM); strokeWeight(0.3 * u); circle(x, y, r * 2 + 0.9 * u); }
    noStroke(); fill(on && i === 3 ? INK : CREAM); useFont('heading'); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(r * 1.1);
    text(i, x, y + r * 0.05);
    addHot((mx, my) => dist(mx, my, x, y) < r * 1.1, () => { numPlayers = i; });
  }
  button('Start game', width / 2, height * 0.85, () => go('draw', () => {
    players = Array.from({ length: numPlayers }, () => ({ hand: {}, twistSeen: false, votes: 0 }));
    cur = 0;
  }), { color: '#f0553f' });
}

/* ------------------------------------------------------ pass screen */
/**
 * Shows a "pass the device to this player" screen with a ready button.
 */
function passScreen(i, ready, note) {
  let col = PLAYER_COLORS[i], r = min(width, height) * 0.15;
  noStroke(); fill(col); circle(width / 2, height * 0.3, r * 2);
  fill(i === 2 ? INK : CREAM); useFont('heading'); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(r * 1.2);
  text(i + 1, width / 2, height * 0.3 + r * 0.05);
  para(`Player ${i + 1}`, width / 2, height * 0.5, width * 0.9, height * 0.1, 2.6 * u, CREAM, true);
  para(numPlayers > 1 ? `Pass the device to Player ${i + 1}.` : 'Get ready.', width / 2, height * 0.6, width * 0.86, height * 0.08, 1.4 * u, SUBTEXT_COLOR);
  if (note) para(note, width / 2, height * 0.68, width * 0.86, height * 0.08, 1.15 * u, SUBTEXT_COLOR);
  button("I\u2019m ready", width / 2, height * 0.84, ready, { color: col, text: i === 2 ? INK : CREAM });
}

/* -------------------------------------------------------- draw scene */
/**
 * Draw scene: each player in turn draws one card from each deck.
 */
function sceneDraw() {
  if (sub === 'pass') {
    passScreen(cur, () => { sub = 'decks'; });
    return;
  }
  if (sub === 'summary') return drawSummary();
  let drawn = CATEGORIES.filter(cat => players[cur].hand[cat.key]).length;
  header(`Player ${cur + 1}: draw your cards`, `Tap a deck to spread it out, then pick one card. (${drawn} of 4 drawn)`);
  drawDecks();
  if (sub === 'fan') drawFan();
  if (sub === 'reveal') drawReveal();
}

/**
 * Draws the four face-down decks and makes the undrawn ones clickable.
 */
function drawDecks() {
  let L = deckLayout();
  CATEGORIES.forEach((cat, i) => {
    let { x, y, w } = L[i], h = w * CARD_RATIO, done = !!players[cur].hand[cat.key];
    let layers = min(4, decks[cat.key].length + (done ? 1 : 0));
    let hover = sub === 'decks' && !done && rectHit(x, y, w, h)(mouseX, mouseY);
    for (let k = layers - 1; k >= 0; k--) {
      cardBack(x - k * 1.5, y - k * 2.5 - (hover ? 6 : 0), w, { tint: cat.color, alpha: done ? 0.35 : 1 });
    }
    if (sub === 'decks' && !done) addHot(rectHit(x, y, w, h), () => { fanCat = i; fanT0 = millis(); sub = 'fan'; });
  });
}

/**
 * Works out where n cards sit when a deck spreads out (an arc on wide screens, a grid on tall ones).
 */
function fanSlots(n) {
  let slots = [];
  let cw;
  if (width > height * 1.05) {
    cw = min(width * 0.2, height * 0.36);
    let step = n > 1 ? min(cw * 0.9, (width * 0.9 - cw) / (n - 1)) : 0;
    for (let i = 0; i < n; i++) {
      let t = n > 1 ? i / (n - 1) : 0.5;
      slots.push({ x: width / 2 + (i - (n - 1) / 2) * step, y: height * 0.56 + pow((t - 0.5) * 2, 2) * cw * 0.18, ang: (t - 0.5) * 0.4 });
    }
  } else {
    cw = min(width * 0.42, height * 0.2);
    for (let i = 0; i < n; i++) slots.push({ x: width * (0.27 + 0.46 * (i % 2)), y: height * (0.33 + 0.17 * floor(i / 2)), ang: 0 });
  }
  return { slots, cw };
}

/**
 * Draws a deck spread out so the player can pick a card.
 */
function drawFan() {
  let cat = CATEGORIES[fanCat], deck = decks[cat.key];
  noStroke(); fill(0, 0, 0, 225); rect(width / 2, height / 2, width, height);
  para(`Pick a ${cat.label.toLowerCase()} card`, width / 2, height * 0.1, width * 0.9, height * 0.12, 2.4 * u, CREAM, true);
  para('Tap any card to reveal it.', width / 2, height * 0.17, width * 0.9, height * 0.06, 1.15 * u, SUBTEXT_COLOR);
  let n = min(width > height * 1.05 ? CONFIG.fanSize : 6, deck.length);
  let { slots, cw } = fanSlots(n);
  let e = easeOutCubic(constrain((millis() - fanT0) / 500, 0, 1));
  let from = deckLayout()[fanCat];
  let hover = -1;
  if (e > 0.95) for (let i = n - 1; i >= 0; i--) if (inCard(mouseX, mouseY, slots[i], cw)) { hover = i; break; }
  for (let i = 0; i < n; i++) {
    let s = slots[i];
    cardBack(lerp(from.x, s.x, e), lerp(from.y, s.y, e) + (hover === i ? -cw * 0.1 : 0), lerp(from.w, cw, e),
      { tint: cat.color, angle: s.ang * e, scale: hover === i ? 1.06 : 1 });
    if (e > 0.8) addHot((mx, my) => inCard(mx, my, s, cw), () => choose(i, s, cw));
  }
  button('Back', width / 2, height * 0.92, () => { sub = 'decks'; }, { color: PANEL });
}

/**
 * Takes the chosen card out of its deck, adds it to the player's hand and starts the reveal.
 */
function choose(i, s, cw) {
  let cat = CATEGORIES[fanCat];
  let card = decks[cat.key].splice(i, 1)[0];
  players[cur].hand[cat.key] = card;
  pick = { card, cat, x0: s.x, y0: s.y, a0: s.ang, w0: cw, t0: millis() };
  sub = 'reveal';
}

/**
 * Animates the chosen card flying to the center and flipping over. The twist stays face-down.
 */
function drawReveal() {
  noStroke(); fill(0, 0, 0, 240); rect(width / 2, height / 2, width, height);
  let k = pick, cat = k.cat, t = (millis() - k.t0) / 1500;
  let fw = bigCardWidth(), fx = width / 2, fy = height * 0.44;
  let m = easeInOut(constrain(t / 0.3, 0, 1));
  let x = lerp(k.x0, fx, m), y = lerp(k.y0, fy, m), w = lerp(k.w0, fw, m), ang = lerp(k.a0, 0, m);
  if (cat.secret) {
    let wob = t > 0.35 ? sin(millis() / 90) * 0.025 * max(0, 1 - (t - 0.35) * 1.5) : 0;
    cardBack(x, y, w, { tint: cat.color, angle: ang + wob });
  } else {
    flipCard(k.card, x, y, w, constrain((t - 0.3) / 0.4, 0, 1), { angle: ang });
  }
  if (t > 0.8) {
    let ty = fy + fw * CARD_RATIO / 2 + 3.2 * u;
    if (cat.secret) {
      para('A secret twist. You\u2019ll reveal it later, so don\u2019t peek yet.', width / 2, ty, width * 0.84, 5 * u, 1.4 * u, CREAM);
    }
    button('Keep card', width / 2, height * 0.92, () => {
      pick = null;
      sub = CATEGORIES.every(c2 => players[cur].hand[c2.key]) ? 'summary' : 'decks';
    });
  }
}

/**
 * Shows the player's drawn cards before the device is passed on.
 */
function drawSummary() {
  header(`Player ${cur + 1}\u2019s hand`, 'Write your genre, setting and action on paper. The twist stays secret.');
  let L = deckLayout();
  CATEGORIES.forEach((cat, i) => {
    let { x, y, w } = L[i];
    if (cat.secret) cardBack(x, y, w, { tint: cat.color }); else cardFace(players[cur].hand[cat.key], x, y, w);
  });
  let last = cur === numPlayers - 1;
  button(last ? 'Start the round' : 'Next player', width / 2, height * 0.92, () => {
    if (last) go('concept'); else go('draw', () => { cur++; });
  });
}

/* ---------------------------------------------------------- timers */
/**
 * Draws the countdown ring and the time remaining.
 */
function drawTimer(cx, cy, r) {
  let left = timeLeft(), frac = left / timerTotal;
  noFill(); stroke(255, 255, 255, 40); strokeWeight(r * 0.14); circle(cx, cy, r * 2);
  stroke(frac > 0.3 ? '#1fa6a0' : frac > 0.1 ? '#f6b73c' : '#f0553f');
  strokeCap(ROUND);
  if (frac > 0) arc(cx, cy, r * 2, r * 2, -HALF_PI, -HALF_PI + TWO_PI * frac);
  noStroke(); fill(CREAM); useFont('heading'); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(r * 0.55);
  let s = ceil(left / 1000);
  text(`${floor(s / 60)}:${nf(s % 60, 2)}`, cx, cy - (left === 0 ? r * 0.1 : 0));
  if (left === 0) {
    fill('#f0553f'); textSize(r * 0.22);
    text('Time\u2019s up', cx, cy + r * 0.38 + sin(millis() / 150) * 2);
    if (!timerRang) { timerRang = true; if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
  }
}

/**
 * Template for the timed scenes: title, instructions, timer and a Skip/Next button.
 */
function timerScene(title, body, nextFn) {
  header(title);
  para(body, width / 2, height * 0.33, width * 0.86, height * 0.24, 1.35 * u);
  drawTimer(width / 2, height * 0.63, min(width, height) * 0.15);
  let up = timeLeft() === 0;
  button(up ? 'Next' : 'I\u2019m done, skip', width / 2, height * 0.89, nextFn, { color: up ? '#f0553f' : '#1fa6a0' });
  myCardsButton();
}

/**
 * Moves to the next presenter, or to voting (or the results if playing solo).
 */
function nextPresenter() {
  if (cur < numPlayers - 1) go('present', () => { cur++; });
  else if (numPlayers > 1) go('vote', () => { cur = 0; });
  else go('results');
}

/* ------------------------------------------------------------ twist */
/**
 * Twist scene: each player privately reveals their secret twist card.
 */
function sceneTwist() {
  let cat = CAT.twist;
  if (sub === 'pass') {
    passScreen(cur, () => { sub = 'ready'; }, 'It\u2019s time to reveal your twist. Keep the screen to yourself.');
    return;
  }
  header(`Player ${cur + 1}: your secret twist`);
  let card = players[cur].hand.twist;
  let fw = bigCardWidth(), fx = width / 2, fy = height * 0.45;
  if (sub === 'ready') {
    cardBack(fx, fy + sin(millis() / 400) * 4, fw, { tint: cat.color });
    button('Reveal my twist', width / 2, height * 0.88, () => { twistT0 = millis(); players[cur].twistSeen = true; sub = 'shown'; }, { color: cat.color,  });
  } else {
    let f = constrain((millis() - twistT0) / 900, 0, 1);
    flipCard(card, fx, fy, fw, easeInOut(f));
    if (f >= 1) {
      button('Hide and continue', width / 2, height * 0.9, () => {
        if (cur < numPlayers - 1) go('twist', () => { cur++; }); else go('finalize');
      });
    }
  }
}

/* ------------------------------------------------------------- vote */
/**
 * Vote scene: each player picks their favorite pitch (not their own).
 */
function sceneVote() {
  if (sub === 'pass') {
    passScreen(cur, () => { sub = 'choose'; selectedVote = null; }, 'Time to vote. Pick your favorite pitch (not your own).');
    return;
  }
  header(`Player ${cur + 1}: cast your vote`, 'Which pitch was the best? You can\u2019t vote for yourself.');
  let opts = [...Array(numPlayers).keys()].filter(i => i !== cur);
  opts.forEach((p, k) => {
    let y = height * 0.35 + k * 5.2 * u, on = selectedVote === p;
    button(`Player ${p + 1}`, width / 2, y, () => { selectedVote = p; },
      { color: on ? PLAYER_COLORS[p] : PANEL, w: 20 * u, h: 3.8 * u, size: 1.5 * u, text: on && p === 2 ? INK : CREAM });
  });
  button('Confirm vote', width / 2, height * 0.88, () => {
    players[selectedVote].votes++;
    if (cur < numPlayers - 1) go('vote', () => { cur++; }); else go('results');
  }, { disabled: selectedVote === null, color: selectedVote === null ? '#4a3f6e' : '#f0553f', text: selectedVote === null ? '#8c80b5' : CREAM });
}

/* ---------------------------------------------------------- results */
/**
 * Counts the votes, finds the winner(s) and picks congrats messages.
 */
function buildResults() {
  if (numPlayers === 1) { results = { solo: true }; return; }
  let top = max(players.map(p => p.votes));
  let winners = players.map((p, i) => i).filter(i => players[i].votes === top);
  let msgs = shuffle([...CONGRATS]);
  let others = players.map((p, i) => i).filter(i => !winners.includes(i)).map((i, k) => ({ i, msg: msgs[k % msgs.length] }));
  results = { solo: false, winners, others, top };
}

/**
 * Results scene: the winner screen, congrats messages for everyone else and the End game button.
 */
function sceneResults() {
  if (results.solo) {
    para('Pitch complete!', width / 2, height * 0.22, width * 0.9, height * 0.12, 3 * u, CREAM, true);
    para('You came up with a whole game idea and pitched it. Nice work. Run it again with friends to see how different the ideas get.',
      width / 2, height * 0.42, width * 0.8, height * 0.25, 1.35 * u, SUBTEXT_COLOR);
  } else {
    let names = results.winners.map(i => i + 1);
    let who = names.length === 1 ? `Player ${names[0]} wins!` : `Players ${names.slice(0, -1).join(', ')} & ${names[names.length - 1]} win!`;
    para(who, width / 2, height * 0.17, width * 0.92, height * 0.14, 3 * u, CREAM, true);
    para(`${results.top} ${results.top === 1 ? 'vote' : 'votes'} for the best game pitch`, width / 2, height * 0.28, width * 0.9, height * 0.06, 1.3 * u, '#f6b73c');
    results.others.forEach((o, k) => {
      let y = height * 0.42 + k * height * 0.105, w = width * 0.86, h = height * 0.09;
      noStroke(); fill(255, 255, 255, 22); rect(width / 2, y, w, h, u);
      fill(PLAYER_COLORS[o.i]); circle(width / 2 - w / 2 + 2.6 * u, y, 3.2 * u);
      fill(o.i === 2 ? INK : CREAM); useFont('heading'); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(1.5 * u);
      text(o.i + 1, width / 2 - w / 2 + 2.6 * u, y + 0.1 * u);
      para(`${o.msg}  (${players[o.i].votes} ${players[o.i].votes === 1 ? 'vote' : 'votes'})`, width / 2 + 2.2 * u, y, w - 8 * u, h, 1.1 * u, CREAM);
    });
  }
  button('End game', width / 2, height * 0.91, () => go('loading'), { color: '#f0553f',  });
}

/* ------------------------------------------------- "My cards" panel */
/**
 * Draws the My cards panel where players can look at their cards (twists are tap-to-peek).
 */
function drawOverlay() {
  hot = [];
  noStroke(); fill(0, 0, 0, 245); rect(width / 2, height / 2, width, height);
  para('Player cards', width / 2, height * 0.06, width * 0.8, height * 0.08, 2 * u, CREAM, true);
  for (let i = 0; i < numPlayers; i++) {
    let x = width / 2 + (i - (numPlayers - 1) / 2) * 8 * u;
    button(`P${i + 1}`, x, height * 0.135, () => { overlay.tab = i; overlay.peek = false; },
      { w: 6.5 * u, h: 3 * u, size: 1.2 * u, color: i === overlay.tab ? PLAYER_COLORS[i] : PANEL, text: i === overlay.tab && i === 2 ? INK : CREAM });
  }
  let p = players[overlay.tab], L = deckLayout();
  CATEGORIES.forEach((cat, i) => {
    let { x, y, w } = L[i], card = p.hand[cat.key];
    if (!card) return;
    if (cat.secret) {
      if (overlay.peek && p.twistSeen) cardFace(card, x, y, w); else cardBack(x, y, w, { tint: cat.color });
      if (p.twistSeen) addHot(rectHit(x, y, w, w * CARD_RATIO), () => { overlay.peek = !overlay.peek; });
    } else cardFace(card, x, y, w);
  });
  para(p.twistSeen ? 'Tap the twist card to peek. Only its owner should look.' : 'Twists are revealed after everyone has shared their idea.',
    width / 2, height * 0.875, width * 0.9, height * 0.05, 1 * u, SUBTEXT_COLOR);
  button('Close', width / 2, height * 0.94, () => { overlay = null; }, { color: '#f0553f' });
}

/* ================= BOOTSTRAP (page styles, fonts and p5) ================= */
/**
 * Runs once when the file loads. Adds the page CSS, loads the fonts, and loads p5.js
 * if your index.html has not already done it.
 */
(function () {
  // page style: no scrolling, black background
  let style = document.createElement('style');
  style.textContent =
    'html,body{margin:0;padding:0;height:100%;overflow:hidden;background:#000;touch-action:none;' +
    '-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}canvas{display:block}';
  document.head.appendChild(style);

  // make the page fit phone screens
  if (!document.querySelector('meta[name=viewport]')) {
    let m = document.createElement('meta');
    m.name = 'viewport';
    m.content = 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no';
    document.head.appendChild(m);
  }
  document.title = 'Missing Assets';

  // Adds a Google font to the page. Each font is only added once.
  let googleFonts = {};
  function addGoogleFont(name, weights) {
    let key = name + weights;
    if (googleFonts[key]) return googleFonts[key];
    let link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(name).replace(/%20/g, '+') +
      (weights ? ':wght@' + weights : '') + '&display=swap';
    document.head.appendChild(link);
    googleFonts[key] = new Promise(function (resolve) {
      link.onload = function () { document.fonts.load('700 20px "' + name + '"').then(resolve, resolve); };
      link.onerror = resolve;
    });
    return googleFonts[key];
  }

  // Loads the font for one kind of text (title, heading, body or button).
  function loadFont(role) {
    let font = FONTS[role];
    activeFonts[role] = font.name;
    if (font.file) {
      // your own font file
      return new FontFace(font.name, 'url("' + font.file + '")').load()
        .then(function (face) { document.fonts.add(face); })
        .catch(function () {
          console.warn('Font file "' + font.file + '" not found. Using ' + FALLBACK_FONT + ' instead.');
          activeFonts[role] = FALLBACK_FONT;
          return addGoogleFont(FALLBACK_FONT, '400;700');
        });
    }
    // a Google font
    return addGoogleFont(font.name, font.weights);
  }

  let fontsReady = Promise.all(Object.keys(FONTS).map(loadFont));

  // Only load p5 here if index.html has not already loaded it.
  if (typeof p5 === 'undefined' && !document.querySelector('script[src*="p5"]')) {
    let s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.4/p5.min.js';
    s.onload = function () { fontsReady.then(function () { new p5(); }); };
    s.onerror = function () { document.body.textContent = 'Could not load p5.js. Check your internet connection.'; };
    document.head.appendChild(s);
  }
})();

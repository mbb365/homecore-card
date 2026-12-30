// The pet feeder's drawing (Matt, 30 Dec 2026), laid out like a trading card (his reference: BIGD Monster Friends):
// sky blue with a band of grass and flowers, a heavy white three-line headline top left that says what to do (FEED
// THE CAT, or JUST EATEN. NOT YET.), the real cat as big as the box allows, cut out of Matt's photo, standing in front
// of the headline, the feeder's hopper beside his bowl, and the two facts each the HomeCore way, a small title over
// its figure (Last fed / 1 h 30 min ago, Amount today / 24 g): a column at the right of a wide tile, a row on the
// grass under his feet in the popup. Feed, and the portions run down the
// tube into the bowl at the cat's feet; the cat leans over, and each one hops up to its mouth and travels the dotted
// line down into its stomach, a patch on its belly that fills. The drawing fills whatever box it's given (Matt: the
// whole usable area): the figures stay put and the colour extends to the box's shape, the words keep to its margins.
// One drawing per place it's shown (a tile, the popup), kept across redraws so the food keeps moving; `update` takes
// the view (which may carry `photos`, a hungry and a fed picture of someone else's pet in place of Vanya: the fed one
// shows once the pet has eaten, and the painted eyes stay off since they are drawn for Vanya's face), `feed` the
// portions just given. The cat itself is the Feed button (Matt: tap the cat inside the image):
// `onFeed` is called when it's tapped or pressed with Enter or Space.
import vanya from './art/vanya.png';

const NS = 'http://www.w3.org/2000/svg';
// the home composition: 320 × 180, extended to the box's shape by `fit`; a 16 margin for the words
const BASE_W = 320, BASE_H = 180, M = 16;
// the photo, 222 × 400, nearly the whole height of the composition, in the middle (Matt: a lot bigger)
const CAT = { x: 118, y: 4, w: 93, h: 168 };
const FEET = CAT.y + CAT.h, MID = CAT.x + CAT.w / 2;
// the stage, hopper to the cat's right side, for centring it in a tall box; the grass starts at its feet
const STAGE_L = 60, STAGE_R = CAT.x + CAT.w, STAGE_W = STAGE_R - STAGE_L, STAGE_MID = (STAGE_L + STAGE_R) / 2, GRASS = FEET - 40; // the grass starts well above the feet: the cat and the feeder stand on it
// the stomach: a patch on the belly, in the cat's own (unleaned) coordinates
const BELLY = { cx: 164.5, cy: 108, rx: 29, ry: 22 };
const STOMACH_TOP = BELLY.cy - BELLY.ry, STOMACH_BOTTOM = BELLY.cy + BELLY.ry;
// the tube from the hopper to the bowl, then from the bowl up to the (leaning) cat's mouth and down into its stomach
const DISPENSE = 'M82 150 C82 160 88 165 100 166 L112 167';
const EAT = 'M112 168 C116 130 120 76 126 42 C136 58 148 84 151 106';
const EASE = 'cubic-bezier(.2,.7,.3,1)';
const canPath = typeof CSS !== 'undefined' && CSS.supports?.('offset-path', 'path("M0 0 L1 1")');

const STYLE = `
.fdArt{--fd-bg:#3aaee8;--fd-green:#5c9a4b;--fd-green2:#3f7a3a;--fd-ink:#1d1a16;--fd-white:#fff;--fd-navy:#1c4259;--fd-red:#d7503c;--fd-orange:#e8853a;--fd-yellow:#f2c04a;--fd-cream:#fbf1d6;--fd-brown:#8a5a2b}
.fdArt .fdTitle{fill:var(--fd-white);font:900 31px/1 var(--font,system-ui);letter-spacing:-.4px;text-transform:uppercase}
.fdArt.tight .fdTitle{font-size:26px}
.fdArt .fdFact text{fill:var(--fd-white);font:800 17px/1 var(--font,system-ui);letter-spacing:-.2px;font-variant-numeric:tabular-nums}
.fdArt .fdFact .fdFactLabel{font:700 9px/1 var(--font,system-ui);letter-spacing:1px;text-transform:uppercase;opacity:.8}
.fdArt .fdFact .fdEnd{text-anchor:end}
.fdArt .fdCat{cursor:pointer;outline:none;transform-box:fill-box;transform-origin:50% 100%;transition:transform .6s ${EASE}}
.fdArt .fdCat:hover{transform:scale(1.02)}
.fdArt .fdCat:active{transform:scale(.97)}
.fdArt .fdCat:focus-visible .fdHit{stroke:var(--fd-white);stroke-width:2;stroke-dasharray:4 4}
.fdArt .fdHit{fill:transparent;stroke:none}
.fdArt.eating .fdCat{cursor:default;transform:rotate(-13deg) translate(2px,3px);animation:fdNibble .5s ease-in-out .6s infinite alternate}
.fdArt .fdBody{transform-box:fill-box;transform-origin:50% 100%;animation:fdBreathe 3.8s ease-in-out infinite alternate;transition:transform .8s}
.fdArt .fdBody{transform:scaleY(calc(1 - .03 * var(--fd-hunger,0)))}
.fdArt .fdPhoto{filter:saturate(calc(1 - .5 * var(--fd-hunger,0))) brightness(calc(1 - .1 * var(--fd-hunger,0)));transition:filter .8s}
.fdArt .fdShadow{fill:var(--fd-navy);opacity:.3}
.fdArt .fdRage{fill:#e0493a;opacity:var(--fd-rage,0);transition:opacity 1s}
.fdArt .fdAngry{opacity:0;transition:opacity .5s}
.fdArt.furious .fdAngry{opacity:1}
.fdArt.furious .fdEyes{opacity:0}
.fdArt .fdSunFace{opacity:0;transition:opacity .6s}
.fdArt.furious .fdSunFace{opacity:1}
.fdArt .fdBrow{stroke:var(--fd-ink);stroke-width:2.6;stroke-linecap:round;fill:none}
.fdArt .fdFull{fill:var(--fd-orange);opacity:.62;transition:height .6s ${EASE},y .6s ${EASE}}
.fdArt .fdStomach{fill:none;stroke:var(--fd-cream);stroke-width:1.4;stroke-dasharray:2 3.5;opacity:.75}
.fdArt .fdGullet{fill:none;stroke:var(--fd-cream);stroke-width:1.4;stroke-dasharray:1.5 4;stroke-linecap:round;opacity:0;transition:opacity .4s}
.fdArt.eating .fdGullet{opacity:.75}
.fdArt .fdPellet{fill:var(--fd-brown);offset-rotate:0deg}
.fdArt .fdEyes{opacity:0;transition:opacity .5s}
.fdArt.starving .fdEyes,.fdArt.hungry .fdEyes{opacity:1}
.fdArt.ownPet .fdEyes,.fdArt.ownPet .fdAngry,.fdArt.ownPet .fdGrumble{display:none}
.fdArt .fdEye{transform-box:fill-box;transform-origin:50% 60%;animation:fdBlink 4.2s ease-in-out infinite}
.fdArt .fdGrumble{fill:none;stroke:var(--fd-white);stroke-width:1.6;stroke-linecap:round;opacity:0}
.fdArt.starving .fdGrumble{animation:fdRumble 1.8s ease-in-out infinite}
.fdArt.eating .fdEyes,.fdArt.eating .fdAngry,.fdArt.eating .fdGrumble{opacity:0;animation:none}
.fdArt .fdBowlFood{opacity:0;transition:opacity .3s}
.fdArt.eating .fdBowlFood,.fdArt.served .fdBowlFood{opacity:1}
@keyframes fdBreathe{from{transform:scaleY(1)}to{transform:scaleY(1.014)}}
@keyframes fdNibble{from{transform:rotate(-13deg) translate(2px,3px)}to{transform:rotate(-15deg) translate(2px,4px)}}
@keyframes fdBlink{0%,90%,100%{transform:scaleY(1)}94%{transform:scaleY(.1)}}
@keyframes fdRumble{0%,60%,100%{opacity:0;transform:translateX(0)}20%{opacity:.7;transform:translateX(-1.5px)}40%{opacity:.7;transform:translateX(1.5px)}}
@media(prefers-reduced-motion:reduce){.fdArt .fdBody,.fdArt.eating .fdCat,.fdArt .fdEye,.fdArt.starving .fdGrumble{animation:none}}
`;

const DEFS = '<defs>' +
  '<clipPath id="fdPaper"><rect class="fdPaperClip" x="0" y="0" width="320" height="180" rx="16"/></clipPath>' +
  '<clipPath id="fdStomachClip"><ellipse cx="' + BELLY.cx + '" cy="' + BELLY.cy + '" rx="' + BELLY.rx + '" ry="' + BELLY.ry + '"/></clipPath>' +
  '</defs>';
const F = (cls) => 'fill="var(--fd-' + cls + ')"';
const flower = (x, y, r, petals = 6, petal = 'red', centre = 'yellow') => {
  let out = '';
  for (let i = 0; i < petals; i++) { const a = (i / petals) * Math.PI * 2, px = (x + Math.cos(a) * r).toFixed(1), py = (y + Math.sin(a) * r).toFixed(1); out += '<ellipse ' + F(petal) + ' cx="' + px + '" cy="' + py + '" rx="' + (r * 0.62).toFixed(1) + '" ry="' + (r * 0.42).toFixed(1) + '" transform="rotate(' + ((a * 180) / Math.PI).toFixed(1) + ' ' + px + ' ' + py + ')"/>'; }
  return out + '<circle ' + F(centre) + ' cx="' + x + '" cy="' + y + '" r="' + (r * 0.5).toFixed(1) + '"/>';
};
const FAR = 1400;
const wave = (y, step, dip) => { let d = 'M' + -FAR + ' ' + y; for (let x = -FAR; x < FAR; x += step) d += ' Q' + (x + step / 2) + ' ' + (y + (((x / step) & 1) ? dip : -dip)) + ' ' + (x + step) + ' ' + y; return d + ' V' + FAR + ' H' + -FAR + ' Z'; };
function scene() {
  // the sun, a cream disc with orange rays, kept in the box's top right corner by `fit`
  let sun = '<g class="fdSun">';
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a); sun += '<path ' + F('orange') + ' d="M' + (c * 17).toFixed(1) + ' ' + (sn * 17).toFixed(1) + ' L' + (Math.cos(a + 0.12) * 26).toFixed(1) + ' ' + (Math.sin(a + 0.12) * 26).toFixed(1) + ' L' + (Math.cos(a - 0.12) * 26).toFixed(1) + ' ' + (Math.sin(a - 0.12) * 26).toFixed(1) + ' Z"/>'; }
  sun += '<circle ' + F('cream') + ' r="17"/><circle ' + F('orange') + ' r="6" opacity=".7"/>' +
    // the sad face it pulls when the cat is furious
    '<g class="fdSunFace"><circle ' + F('ink') + ' cx="-6" cy="-4" r="1.9"/><circle ' + F('ink') + ' cx="6" cy="-4" r="1.9"/><path stroke="var(--fd-ink)" stroke-width="2" stroke-linecap="round" fill="none" d="M-6 8 Q0 2 6 8"/><path stroke="var(--fd-ink)" stroke-width="1.6" stroke-linecap="round" fill="none" d="M-10 -9 L-3 -7 M10 -9 L3 -7"/></g></g>';
  // flowers in the sky at the right, and a sparse scatter far outside the composition for a wide or tall box
  let flowers = flower(238, 98, 5, 6, 'red') + flower(266, 122, 6, 6, 'orange', 'red') + flower(302, 100, 5.5, 5, 'cream', 'orange') + flower(290, 138, 5, 6, 'red', 'cream');
  const tints = ['red', 'orange', 'cream'];
  let i = 0;
  for (let y = -FAR + 30; y < FAR; y += 96) for (let x = -FAR + 20 + ((y / 96) & 1) * 60; x < FAR; x += 128, i++) {
    if (x > -40 && x < 360 && y > -40 && y < 220) continue;
    flowers += flower(x, y, 5 + (i % 3), 5 + (i % 2), tints[i % 3], i % 2 ? 'red' : 'yellow');
  }
  return sun + flowers;
}
// the grass at the stage's feet, running far either way, with flowers and tufts along its edge (none under the feeder
// and the bowl)
function grass() {
  let g = '<path ' + F('green') + ' d="' + wave(GRASS, 80, 4) + '"/><path ' + F('green2') + ' d="' + wave(GRASS + 26, 120, 3) + '" opacity=".7"/>';
  const tints = ['red', 'orange', 'cream', 'yellow'];
  for (let x = -FAR + 8, i = 0; x < FAR; x += 34, i++) {
    const fx = x + ((i * 13) % 11);
    if (fx > 52 && fx < 144) continue;
    if (i % 2) g += flower(fx, GRASS - 7 - (i % 3) * 2, 4.5 + (i % 3) * 0.7, 5 + (i % 2), tints[i % 4], i % 3 ? 'yellow' : 'red') + '<path stroke="var(--fd-green2)" stroke-width="1.6" fill="none" d="M' + fx + ' ' + (GRASS - 3 - (i % 3) * 2) + ' V' + (GRASS + 6) + '"/>';
    else g += '<path ' + F('green2') + ' d="M' + fx + ' ' + (GRASS + 4) + ' q1 -9 3 -1 q1 -10 3 0 q1 -8 3 -1 l0 3 z"/>';
  }
  return g;
}

const DRAWING = DEFS +
  '<g clip-path="url(#fdPaper)">' +
  '<rect x="' + -FAR + '" y="' + -FAR + '" width="' + FAR * 2 + '" height="' + FAR * 2 + '" ' + F('bg') + '/>' +
  // the sky turning red as the cat waits past two hours
  '<rect class="fdRage" x="' + -FAR + '" y="' + -FAR + '" width="' + FAR * 2 + '" height="' + FAR * 2 + '"/>' +
  scene() +
  // the headline, top left (laid out by `fit`), behind the cat
  '<text class="fdTitle" aria-hidden="true"><tspan></tspan><tspan></tspan><tspan></tspan></text>' +
  // the stage: the feeder, the cat and its bowl, the food on its way (scaled down by `fit` in a box too small for it)
  '<g class="fdStage">' +
    grass() +
    // the feeder: a cream hopper with a dark lid and its window of food beside the bowl, the tube down into it
    '<g class="fdFeeder" aria-hidden="true">' +
      '<rect ' + F('cream') + ' x="64" y="106" width="36" height="46" rx="8"/>' +
      '<rect ' + F('navy') + ' x="60" y="98" width="44" height="10" rx="5"/>' +
      '<rect ' + F('navy') + ' x="72" y="114" width="20" height="20" rx="5"/>' +
      [[77, 129], [82, 130], [87, 129], [79.5, 124], [84.5, 124], [77, 119], [82, 119], [87, 119]].map(([x, y]) => '<circle ' + F('orange') + ' cx="' + x + '" cy="' + y + '" r="1.8"/>').join('') +
      '<path stroke="var(--fd-navy)" stroke-width="7" stroke-linecap="round" fill="none" d="M82 152 C82 160 88 164 98 165"/>' +
      '<path stroke="var(--fd-cream)" stroke-width="2.6" stroke-linecap="round" fill="none" d="M82 153 C82 159 88 162 96 163"/>' +
    '</g>' +
    '<ellipse class="fdShadow" cx="' + (MID - 2) + '" cy="' + (FEET - 3) + '" rx="' + (CAT.w * 0.6).toFixed(1) + '" ry="7"/>' +
    // the cat, from Matt's photo, with its stomach painted on and the dotted gullet down to it
    '<g class="fdCat" role="button" tabindex="0">' +
      '<ellipse class="fdHit" cx="' + MID + '" cy="' + (CAT.y + CAT.h / 2) + '" rx="' + (CAT.w / 2 + 14) + '" ry="' + (CAT.h / 2 + 6) + '"/>' +
      '<g class="fdBody">' +
        '<image class="fdPhoto" href="' + vanya + '" x="' + CAT.x + '" y="' + CAT.y + '" width="' + CAT.w + '" height="' + CAT.h + '" preserveAspectRatio="xMidYMax meet"/>' +
        // starving: big pleading eyes painted over the photo's, and a rumbling tummy
        '<g class="fdEyes">' + [[146, 32], [168.5, 31]].map(([x, y]) => '<g class="fdEye"><ellipse ' + F('cream') + ' cx="' + x + '" cy="' + y + '" rx="5.8" ry="6.6"/><circle ' + F('ink') + ' cx="' + (x - 1.4) + '" cy="' + (y - 0.8) + '" r="4.4"/><circle ' + F('cream') + ' cx="' + (x - 3.2) + '" cy="' + (y - 3) + '" r="1.5"/><circle ' + F('cream') + ' cx="' + (x + 0.6) + '" cy="' + (y + 1.8) + '" r=".8"/></g>').join('') + '</g>' +
        '<g class="fdAngry">' + [[146, 32, 1], [168.5, 31, -1]].map(([x, y, d]) => '<ellipse ' + F('cream') + ' cx="' + x + '" cy="' + (y + 1) + '" rx="5.4" ry="4.2"/><circle ' + F('ink') + ' cx="' + (x + d * 1.2) + '" cy="' + (y + 1.2) + '" r="3"/><path class="fdBrow" d="M' + (x - d * 6.5) + ' ' + (y - 7) + ' L' + (x + d * 6) + ' ' + (y - 3.5) + '"/>').join('') + '</g>' +
        '<g class="fdGrumble"><path d="M130 100 q-3 4 0 8 M126 96 q-5 8 0 16 M122 92 q-7 12 0 24"/></g>' +
        '<path class="fdGullet" d="M156 42 C162 62 167 84 165 ' + (STOMACH_TOP + 4) + '"/>' +
        '<rect class="fdFull" clip-path="url(#fdStomachClip)" x="' + (BELLY.cx - BELLY.rx) + '" y="' + STOMACH_BOTTOM + '" width="' + BELLY.rx * 2 + '" height="0"/>' +
        '<ellipse class="fdStomach" cx="' + BELLY.cx + '" cy="' + BELLY.cy + '" rx="' + BELLY.rx + '" ry="' + BELLY.ry + '"/>' +
      '</g>' +
    '</g>' +
    // the bowl, in front of the cat's paws
    '<g aria-hidden="true">' +
      '<path ' + F('red') + ' d="M92 160 H136 Q139 160 138 164 L134.5 171 Q133.5 173 131 173 H97 Q94.5 173 93.5 171 L90 164 Q89 160 92 160 Z"/>' +
      '<path ' + F('orange') + ' d="M94 160 H134 L132.5 163.5 H95.5 Z" opacity=".8"/>' +
      '<g class="fdBowlFood">' + [[106, 165], [114, 163.5], [122, 165], [118, 167.5], [110, 168]].map(([x, y]) => '<circle ' + F('brown') + ' cx="' + x + '" cy="' + y + '" r="2.3"/>').join('') + '</g>' +
    '</g>' +
    '<g class="fdPellets" aria-hidden="true"></g>' +
  '</g>' +
  // the facts, in front of the grass: each its small title over its figure (placed by `fit`)
  '<g class="fdFact" aria-hidden="true"><g class="fdFactFed"><text class="fdFactLabel">Last fed</text><text class="fdFactValue"></text></g><g class="fdFactToday"><text class="fdFactLabel">Amount today</text><text class="fdFactValue"></text></g></g>' +
  '</g>';

let made = 0;
export function createFeederArt({ onFeed } = {}) {
  const el = document.createElementNS(NS, 'svg');
  el.setAttribute('viewBox', '0 0 ' + BASE_W + ' ' + BASE_H);
  el.setAttribute('class', 'fdArt tfFeederArt');
  el.setAttribute('role', 'img');
  // the clips get ids of their own: two drawings on one page (a tile and the popup) would otherwise both use the
  // first one's, and clip to its shape
  const uid = '_' + (++made);
  el.innerHTML = '<style>' + STYLE + '</style>' + DRAWING.replace(/fd(Paper|StomachClip)\b/g, (m) => m + uid);
  const full = el.querySelector('.fdFull'), pellets = el.querySelector('.fdPellets'), cat = el.querySelector('.fdCat'), stage = el.querySelector('.fdStage');
  const paperClip = el.querySelector('.fdPaperClip'), title = el.querySelector('.fdTitle'), titleLines = title.querySelectorAll('tspan'), sun = el.querySelector('.fdSun');
  const factFed = el.querySelector('.fdFactFed'), factToday = el.querySelector('.fdFactToday'), facts = el.querySelector('.fdFact');
  const tap = (ev) => { if (ev.type === 'keydown' && ev.key !== 'Enter' && ev.key !== ' ') return; ev.preventDefault(); ev.stopPropagation(); if (!busy && !view.feeding) onFeed?.(); };
  cat.addEventListener('click', tap);
  cat.addEventListener('keydown', tap);
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); return t; };
  let view = { pet: 'the cat', fullness: 0, hunger: 0, rage: 0, feeding: false, hungry: false, fed: '', today: '', photos: null };
  const photo = el.querySelector('.fdPhoto');
  let busy = 0; // pellets still on their way
  let shown = 0; // the fullness drawn (a rise waits for the food to arrive)

  // the drawing takes the box's shape: the home composition stays put and centred, a wider box shows more colour
  // either side, a taller one more above (a little more than below). The words keep to the box's margins: the
  // headline's three lines from the top left corner, the facts on the bottom edge at the right. Where the box has
  // no room beside the figures and the facts would run under the cat's paws, the stage shrinks from its top so the
  // feet clear the caption lines
  let box = '', place = null; // in a tall box, the middle the facts sit about
  function fit(w, h) {
    if (!(w > 0 && h > 0)) return;
    const a = w / h;
    let W = BASE_W, H = BASE_H, x = 0, y = 0;
    if (a > BASE_W / BASE_H) { W = BASE_H * a; x = -(W - BASE_W) / 2; } else { H = BASE_W / a; y = -(H - BASE_H) * 0.62; }
    const next = [x, y, W, H].map((v) => v.toFixed(1)).join(' ');
    if (next === box) return;
    box = next;
    el.setAttribute('viewBox', next);
    paperClip.setAttribute('x', x.toFixed(1)); paperClip.setAttribute('y', y.toFixed(1)); paperClip.setAttribute('width', W.toFixed(1)); paperClip.setAttribute('height', H.toFixed(1));
    const tight = H < 200;
    el.classList.toggle('tight', tight);
    const lead = tight ? 25 : 30;
    titleLines.forEach((t, i) => { t.setAttribute('x', (x + M).toFixed(1)); t.setAttribute('y', (y + M + (tight ? 22 : 26) + i * lead).toFixed(1)); });
    const base = y + H - M, right = x + W - M;
    sun.setAttribute('transform', 'translate(' + (right - 26).toFixed(1) + ' ' + (y + M + 26).toFixed(1) + ')');
    // a fact is its small title over its figure; `at` puts one with its figure's baseline at by, left- or right-aligned
    const at = (g, gx, by, end) => { const [l, v] = g.children; [l, v].forEach((t) => { t.setAttribute('x', gx.toFixed(1)); t.classList.toggle('fdEnd', Boolean(end)); }); l.setAttribute('y', (by - 19).toFixed(1)); v.setAttribute('y', by.toFixed(1)); };
    const sideRoom = (W - BASE_W) / 2;
    if (sideRoom >= 110) {
      // a wide box (a tile): the composition as drawn, the two facts a column to the right of the cat, the lower one
      // on the bottom margin
      stage.removeAttribute('transform');
      place = null;
      at(factFed, STAGE_R + 40, GRASS - 52); at(factToday, STAGE_R + 40, GRASS - 8);
    } else {
      // a tall box (the popup): the cat as big as it can be, its head behind the headline's lower lines, standing on
      // the grass, the two facts written on the grass under him, side by side about the middle
      const top = y + M + lead * 0.4, feet = base - 44;
      const s = Math.max(0.6, Math.min((feet - top) / CAT.h, (W - 2 * M) / (STAGE_W + 20), 2.4));
      stage.setAttribute('transform', 'translate(' + (x + W / 2 - STAGE_MID * s).toFixed(1) + ' ' + (top - CAT.y * s).toFixed(1) + ') scale(' + s.toFixed(3) + ')');
      const mid = x + W / 2;
      at(factFed, mid - 12, base); at(factToday, mid + 12, base);
      place = { mid };
    }
    layWords();
  }
  const watcher = typeof ResizeObserver === 'function' ? new ResizeObserver((entries) => { const r = entries[entries.length - 1]?.contentRect; if (r) fit(r.width, r.height); }) : null;
  watcher?.observe(el);

  function say() {
    const pct = Math.round((view.fullness || 0) * 100);
    el.setAttribute('aria-label', view.feeding || busy ? view.pet + ' is eating' : view.pet + ' by the feeder, ' + (view.hungry ? 'waiting for a missed meal' : (view.rage || 0) > 0 ? 'furious, unfed for hours' : (view.hunger || 0) >= 0.8 ? 'very hungry' : pct >= 80 ? 'full' : pct >= 40 ? 'part full' : 'hungry'));
    cat.setAttribute('aria-label', view.feeding || busy ? 'Feeding ' + view.pet : 'Feed ' + view.pet + ' now');
    cat.setAttribute('aria-disabled', String(Boolean(view.feeding || busy)));
  }
  // the headline for the moment: time to feed (starving, or a meal missed), eating, or fed not long ago; and the
  // facts' figures
  function layWords() {
    const starving = el.classList.contains('starving'), furious = el.classList.contains('furious'), hunger = view.hunger || 0;
    const lines = view.feeding || busy ? ['Yum,', 'thank', 'you.'] : furious ? ['Feed', 'the cat', 'now!'] : starving || view.hungry ? ['Feed', 'the', 'cat.'] : hunger >= 0.4 ? ['Not', 'quite', 'yet.'] : ['Just', 'eaten.', 'Not yet.'];
    titleLines.forEach((t, i) => { if (t.textContent !== lines[i]) t.textContent = lines[i]; });
    const fed = view.fed || '', today = view.today || '';
    if (factFed.lastElementChild.textContent !== fed) factFed.lastElementChild.textContent = fed;
    if (factToday.lastElementChild.textContent !== today) factToday.lastElementChild.textContent = today;
    // under the cat, Last fed ends a gutter left of the middle, title flush left over its figure like Amount today
    if (place) { const w = factFed.lastElementChild.getComputedTextLength?.() || 110; [...factFed.children].forEach((t) => t.setAttribute('x', (place.mid - 12 - w).toFixed(1))); }
    facts.style.display = fed || today ? '' : 'none';
  }
  function drawFull(v) {
    shown = Math.max(0, Math.min(1, v || 0));
    const h = shown * (STOMACH_BOTTOM - STOMACH_TOP);
    full.setAttribute('y', (STOMACH_BOTTOM - h).toFixed(1));
    full.setAttribute('height', h.toFixed(1));
  }
  function update(v) {
    view = { ...view, ...v };
    if (!(busy && view.fullness > shown)) drawFull(view.fullness);
    const hunger = Math.max(0, Math.min(1, view.hunger || 0)), starving = hunger >= 0.8 && !view.feeding && !busy;
    const rage = Math.max(0, Math.min(1, view.rage || 0)), furious = rage > 0 && !view.feeding && !busy;
    el.style.setProperty('--fd-hunger', hunger.toFixed(2));
    el.style.setProperty('--fd-rage', (furious ? 0.35 + rage * 0.6 : 0).toFixed(2));
    el.classList.toggle('starving', starving);
    el.classList.toggle('furious', furious);
    // someone else's pet: their fed picture once it has eaten (or is eating), their hungry one otherwise
    const own = view.photos && (view.photos.hungry || view.photos.fed), full = Boolean(view.feeding || busy) || hunger < 0.4;
    const href = own ? (full ? view.photos.fed || view.photos.hungry : view.photos.hungry || view.photos.fed) : vanya;
    if (photo.getAttribute('href') !== href) photo.setAttribute('href', href);
    el.classList.toggle('ownPet', Boolean(own));
    el.classList.toggle('eating', Boolean(view.feeding) || busy > 0);
    el.classList.toggle('hungry', Boolean(view.hungry) && !view.feeding && !busy);
    layWords();
    say();
  }
  // the portions given: each a pellet down the tube into the bowl, then (the cat leaning over) up to its mouth and
  // down the gullet into the stomach, which fills as they arrive
  function feed(portions) {
    const n = Math.max(2, Math.min(8, Math.round(portions || 1) * 2));
    el.classList.add('served');
    if (!canPath) { el.classList.add('eating'); later(() => { el.classList.remove('served'); update({}); }, 4000); return; }
    const from = shown;
    for (let i = 0; i < n; i++) {
      const p = document.createElementNS(NS, 'circle');
      p.setAttribute('r', '2.4');
      p.setAttribute('class', 'fdPellet');
      p.style.offsetPath = 'path("' + DISPENSE + '")';
      pellets.appendChild(p);
      busy++;
      const down = p.animate([{ offsetDistance: '0%' }, { offsetDistance: '100%' }], { duration: 850, delay: i * 170, easing: 'cubic-bezier(.4,0,.8,1)', fill: 'forwards' });
      down.finished.then(() => {
        if (!p.isConnected) return;
        p.style.offsetPath = 'path("' + EAT + '")';
        el.classList.add('eating');
        el.classList.remove('hungry');
        layWords();
        return p.animate([{ offsetDistance: '0%' }, { offsetDistance: '45%', offset: 0.4 }, { offsetDistance: '100%', opacity: 0.15 }], { duration: 1200, delay: 700 + i * 140, easing: EASE, fill: 'forwards' }).finished;
      }).then(() => {
        p.remove();
        busy = Math.max(0, busy - 1);
        drawFull(from + ((view.fullness > from ? view.fullness : 1) - from) * ((n - busy) / n));
        if (!busy) { el.classList.remove('served'); update({}); }
      }).catch(() => { p.remove(); busy = Math.max(0, busy - 1); });
    }
  }
  function destroy() {
    watcher?.disconnect();
    timers.forEach(clearTimeout);
    timers.clear();
    el.getAnimations?.({ subtree: true }).forEach((a) => a.cancel());
    el.remove();
  }
  update({});
  return { el, update, feed, destroy };
}

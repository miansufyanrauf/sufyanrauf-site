// "The Operator": Sufyan as a flat vector character, drawn by hand in SVG.
// Every movable part is its own group with a data-part name, so GSAP can move it.
// Plain strings so the same art renders on the server (no client JS) and in quick test pages.
// Coordinates: scene viewBox 0 0 1200 760. Head, hands and arm segments are drawn in local space.

export const C = {
  skin: "#E3AD87", skinLo: "#C98C66", skinHi: "#F2C6A4", skinDeep: "#A86E4E",
  hair: "#1B1411", hairMid: "#2C211B", hairHi: "#4A382D",
  beard: "#3A2A22", brow: "#1B1411",
  navy: "#1D2650", navyLo: "#141A39", navyHi: "#2C3A72",
  shirt: "#F3F2EE", shirtLo: "#C9CEDA",
  trouser: "#151A30", trouserLo: "#0E1224",
  blue: "#3D5AFE", blueHi: "#7C93FF", glow: "#5B7CFF",
  warm: "#FFC46B",
  ink: "#0A0D18",
};

/* ---------------- head (local: eyes on y = -6, chin at y = 84) ---------------- */
export function mouths(show = "neutral") {
  const v = (k) => (k === show ? "" : ' style="opacity:0"');
  return `
  <g data-part="mouth">
    <g data-mouth="neutral"${v("neutral")}>
      <path d="M-13 46 Q0 51 13 45" fill="none" stroke="#8A4337" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M-8 53 Q0 56 8 53" fill="none" stroke="${C.skinLo}" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    </g>
    <g data-mouth="smile"${v("smile")}>
      <path d="M-17 42 Q0 47 17 41 Q14 58 0 60 Q-14 58 -17 42 Z" fill="#6E2A27"/>
      <path d="M-14 43 Q0 47 14 42 L13 47 Q0 50 -13 48 Z" fill="#fff"/>
      <path d="M-8 55 Q0 52 8 55 Q4 59 0 59 Q-4 59 -8 55 Z" fill="#C4555A"/>
    </g>
    <g data-mouth="o"${v("o")}>
      <ellipse cx="0" cy="49" rx="7.5" ry="9.5" fill="#6E2A27"/>
      <ellipse cx="0" cy="54" rx="4.5" ry="3.5" fill="#C4555A"/>
    </g>
  </g>`;
}

export function head(mouth = "neutral") {
  return `
  <g data-part="head">
    <path d="M-24 58 L-24 112 Q0 124 24 112 L24 58 Z" fill="${C.skinLo}"/>
    <path d="M-24 70 Q0 96 24 70 L24 84 Q0 104 -24 84 Z" fill="${C.skinDeep}" opacity=".45"/>
    <ellipse cx="-58" cy="4" rx="10" ry="16" fill="${C.skinLo}"/>
    <ellipse cx="58" cy="4" rx="10" ry="16" fill="${C.skin}"/>
    <path d="M60 -2 q5 6 0 14" fill="none" stroke="${C.skinDeep}" stroke-width="2.4" stroke-linecap="round"/>
    <path data-part="face" d="M-56 -30 C-58 10 -50 44 -32 64 C-20 78 -8 85 4 85 C18 85 32 77 44 63 C56 46 60 12 58 -30 C56 -70 30 -92 0 -92 C-30 -92 -54 -72 -56 -30 Z" fill="${C.skin}"/>
    <path d="M32 -78 C54 -58 60 -12 56 18 C51 48 38 68 22 80 C40 52 46 14 42 -24 C40 -52 36 -68 32 -78 Z" fill="${C.skinLo}" opacity=".55"/>
    <path d="M-50 -40 C-56 0 -50 36 -34 60" fill="none" stroke="${C.blueHi}" stroke-width="3" stroke-linecap="round" opacity=".55"/>
    <path d="M-54 -2 C-54 30 -42 60 -22 76 C-10 84 10 86 22 78 C42 62 54 32 54 -2 C50 22 42 42 30 54 C22 62 12 66 0 66 C-12 66 -22 62 -30 54 C-42 42 -50 22 -54 -2 Z" fill="${C.beard}" opacity=".6"/>
    <path d="M-20 40 C-22 52 -16 62 -8 68 L8 68 C16 62 22 52 20 40 C16 50 12 56 8 58 L-8 58 C-12 56 -16 50 -20 40 Z" fill="${C.beard}" opacity=".55"/>
    <path d="M-12 62 C-8 76 8 76 12 62 C8 70 -8 70 -12 62 Z" fill="${C.beard}" opacity=".75"/>
    <path d="M-5 58 Q0 63 5 58 Q0 60 -5 58 Z" fill="${C.beard}" opacity=".8"/>
    <path d="M-24 37 C-14 30 -5 32 0 34 C5 32 14 30 24 37 C16 41 7 40 0 38 C-7 40 -16 41 -24 37 Z" fill="#2A1D17"/>
    ${mouths(mouth)}
    <path d="M-3 -6 C-5 8 -10 18 -8 24 C-4 28 4 28 9 24" fill="none" stroke="${C.skinDeep}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    <path d="M2 -8 C6 6 10 14 10 20" fill="none" stroke="${C.skinHi}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
    <g data-part="eyes">
      <g data-eye="l" transform="translate(-25 -4)">
        <path d="M-15 0 C-10 -8 8 -9 14 -1 C8 5 -9 6 -15 0 Z" fill="#fff"/>
        <g data-part="pupil"><circle r="6.2" fill="#4A2A18"/><circle r="3.1" fill="#120B08"/><circle cx="2" cy="-2.2" r="1.7" fill="#fff"/></g>
        <path d="M-16 -1 C-10 -10 9 -11 15 -2" fill="none" stroke="#1B1411" stroke-width="3.2" stroke-linecap="round"/>
        <path data-part="lid" d="M-16 -1 C-10 -10 9 -11 15 -2 L15 -2 C9 -11 -10 -10 -16 -1 Z" fill="${C.skin}"/>
      </g>
      <g data-eye="r" transform="translate(25 -4)">
        <path d="M-14 -1 C-8 -9 10 -8 15 0 C9 6 -8 5 -14 -1 Z" fill="#fff"/>
        <g data-part="pupil"><circle r="6.2" fill="#4A2A18"/><circle r="3.1" fill="#120B08"/><circle cx="2" cy="-2.2" r="1.7" fill="#fff"/></g>
        <path d="M-15 -2 C-9 -11 10 -10 16 -1" fill="none" stroke="#1B1411" stroke-width="3.2" stroke-linecap="round"/>
        <path data-part="lid" d="M-15 -2 C-9 -11 10 -10 16 -1 L16 -1 C10 -10 -9 -11 -15 -2 Z" fill="${C.skin}"/>
      </g>
      <g data-part="eyeglow" opacity="0">
        <circle cx="-25" cy="-4" r="13" fill="${C.glow}" opacity=".55"/><circle cx="25" cy="-4" r="13" fill="${C.glow}" opacity=".55"/>
      </g>
    </g>
    <g data-part="brows" fill="${C.brow}">
      <path data-brow="l" d="M-44 -22 C-36 -31 -20 -33 -8 -26 L-9 -20 C-20 -25 -33 -24 -42 -16 Z"/>
      <path data-brow="r" d="M44 -22 C36 -31 20 -33 8 -26 L9 -20 C20 -25 33 -24 42 -16 Z"/>
    </g>
    <g data-part="hair">
      <path d="M-58 4 C-62 -12 -60 -22 -56 -30 L-48 -30 C-52 -18 -54 -6 -52 6 Z" fill="${C.hair}"/>
      <path d="M58 4 C62 -12 60 -22 56 -30 L48 -30 C52 -18 54 -6 52 6 Z" fill="${C.hair}"/>
      <path d="M-60 -10 C-72 -34 -76 -62 -64 -86 C-70 -104 -56 -122 -38 -124 C-30 -140 -6 -146 8 -136 C26 -148 54 -140 62 -120 C80 -114 86 -90 76 -72 C84 -54 76 -30 62 -14 C60 -28 56 -40 50 -48 C50 -40 46 -34 38 -32 C40 -42 36 -50 30 -54 C26 -44 18 -38 8 -36 C12 -46 10 -52 4 -56 C-2 -46 -12 -40 -22 -40 C-16 -48 -16 -54 -20 -58 C-28 -48 -40 -44 -52 -46 C-56 -36 -58 -24 -60 -10 Z" fill="${C.hair}"/>
      <path d="M-50 -88 C-44 -110 -20 -122 4 -118 C-14 -112 -30 -100 -36 -82 C-30 -98 -12 -108 8 -106 C-10 -98 -22 -86 -26 -70 Z" fill="${C.hairMid}" opacity=".55"/>
      <path d="M12 -122 C34 -130 58 -118 64 -98 C52 -110 34 -116 18 -112 C36 -108 50 -96 54 -80 C44 -94 28 -102 12 -100 Z" fill="${C.hairMid}" opacity=".55"/>
      <path d="M-38 -116 C-20 -132 14 -134 36 -122" fill="none" stroke="${C.hairHi}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M-54 -78 C-48 -96 -30 -106 -12 -104" fill="none" stroke="${C.hairHi}" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
      <path d="M20 -104 C40 -102 56 -88 60 -70" fill="none" stroke="${C.hairHi}" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
      <path d="M-4 -86 C6 -74 8 -62 4 -56" fill="none" stroke="${C.hairHi}" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>
      <path d="M30 -84 C40 -72 42 -60 38 -50" fill="none" stroke="${C.hairHi}" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>
      <path d="M-34 -82 C-30 -70 -26 -60 -22 -52" fill="none" stroke="${C.hairHi}" stroke-width="2.4" stroke-linecap="round" opacity=".5"/>
      <path d="M-60 -10 C-72 -34 -76 -62 -64 -86 C-70 -104 -56 -122 -38 -124" fill="none" stroke="${C.blueHi}" stroke-width="2.5" stroke-linecap="round" opacity=".45"/>
    </g>
  </g>`;
}

/* ---------------- hands (local: wrist at 0,0, pointing along +x, palm facing viewer) ---------------- */
function finger(x, y, len, w, rot, fill) {
  return `<rect x="${x}" y="${y - w / 2}" width="${len}" height="${w}" rx="${w / 2}" fill="${fill}" transform="rotate(${rot} ${x} ${y})"/>`;
}
export function handPose(pose) {
  if (pose === "open") {
    return `
    <g data-hand="open">
      ${finger(30, -12, 26, 9, -16, C.skin)}${finger(32, -4, 30, 9, -5, C.skin)}${finger(32, 4, 28, 9, 6, C.skin)}${finger(30, 11, 22, 8.5, 18, C.skin)}
      ${finger(10, -13, 24, 10, -58, C.skinLo)}
      <path d="M-2 -14 C10 -19 26 -18 34 -12 L36 12 C28 18 10 18 -2 14 Z" fill="${C.skin}"/>
      <path d="M10 2 C18 6 26 5 32 0" fill="none" stroke="${C.skinLo}" stroke-width="2" stroke-linecap="round"/>
    </g>`;
  }
  if (pose === "point") {
    return `
    <g data-hand="point">
      ${finger(26, -10, 34, 9, -4, C.skin)}
      <rect x="-2" y="-15" width="38" height="31" rx="13" fill="${C.skin}"/>
      <path d="M30 -2 h6 M30 6 h6 M30 13 h4" stroke="${C.skinLo}" stroke-width="2" stroke-linecap="round"/>
      ${finger(6, -14, 22, 9.5, -12, C.skinLo)}
    </g>`;
  }
  return `
    <g data-hand="grab">
      <rect x="-2" y="-16" width="40" height="32" rx="14" fill="${C.skin}"/>
      <path d="M30 -8 h7 M30 0 h8 M30 8 h7" stroke="${C.skinLo}" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="22" y="-17" width="18" height="34" rx="9" fill="${C.skin}"/>
      <path d="M26 -9 h10 M26 0 h11 M26 9 h10" stroke="${C.skinLo}" stroke-width="2" stroke-linecap="round" opacity=".8"/>
      ${finger(4, -13, 28, 10, 4, C.skinLo)}
    </g>`;
}
export function hand(show = "open") {
  return ["open", "point", "grab"].map((p) => `<g data-handpose="${p}"${p === show ? "" : ' style="opacity:0"'}>${handPose(p).replace(/<g data-hand="\w+">/, "<g>")}</g>`).join("");
}

/* ---------------- arm: shoulder > elbow > wrist, each a rotating group ---------------- */
function arm(id, x, y, a1, a2, a3, pose, shade) {
  const sleeve = shade ? C.navyLo : C.navy, sleeveHi = shade ? C.navy : C.navyHi;
  return `
  <g data-part="arm-${id}" transform="translate(${x} ${y}) rotate(${a1})">
    <rect x="-22" y="-25" width="132" height="50" rx="25" fill="${sleeve}"/>
    <rect x="-10" y="-25" width="110" height="10" rx="5" fill="${sleeveHi}" opacity=".6"/>
    <g data-part="forearm-${id}" transform="translate(108 0) rotate(${a2})">
      <rect x="-20" y="-22" width="116" height="44" rx="22" fill="${sleeve}"/>
      <rect x="86" y="-17" width="14" height="34" rx="4" fill="${C.shirt}"/>
      <g data-part="hand-${id}" transform="translate(98 0) rotate(${a3})">${hand(pose)}</g>
    </g>
  </g>`;
}

/* ---------------- torso (local: neck base at 0,0) ---------------- */
export function torso() {
  return `
  <g data-part="torso">
    <path d="M-114 62 C-114 26 -92 8 -58 2 L-30 -4 L32 -4 L62 2 C96 8 118 26 118 62 L118 226 L-112 226 Z" fill="${C.navy}"/>
    <path d="M40 0 C80 6 116 20 118 62 L118 226 L72 226 C78 150 72 60 40 0 Z" fill="${C.navyLo}"/>
    <path d="M-104 44 C-98 12 -70 2 -30 -2 C-60 10 -86 26 -96 60 Z" fill="${C.blueHi}" opacity=".18"/>
    <path d="M-30 -4 L0 92 L32 -4 Z" fill="${C.shirt}"/>
    <path d="M14 -4 L0 92 L32 -4 Z" fill="${C.shirtLo}" opacity=".6"/>
    <path d="M-34 -8 L-6 34 L-2 2 Z" fill="${C.shirt}"/>
    <path d="M36 -8 L8 34 L4 2 Z" fill="${C.shirtLo}"/>
    <path d="M-32 -2 L-2 94 L-14 132 L-58 34 L-40 26 Z" fill="${C.navyHi}"/>
    <path d="M34 -2 L4 94 L18 132 L60 34 L42 26 Z" fill="${C.navy}"/>
    <path d="M-2 94 L-14 226" stroke="${C.navyLo}" stroke-width="3"/>
    <circle cx="-8" cy="160" r="5" fill="${C.ink}"/><circle cx="-10" cy="196" r="5" fill="${C.ink}"/>
    <path d="M30 168 L72 162" stroke="${C.navyLo}" stroke-width="3" stroke-linecap="round"/>
    <g data-part="circuit" fill="none" stroke="${C.blueHi}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity="0">
      <path pathLength="1" d="M-86 70 L-60 70 L-44 92 L-44 140 L-26 158"/>
      <path pathLength="1" d="M-90 120 L-70 120 L-60 132 L-60 200"/>
      <path pathLength="1" d="M92 80 L66 80 L54 100 L54 150 L36 168"/>
      <path pathLength="1" d="M96 140 L78 140 L70 152 L70 210"/>
      <circle cx="-26" cy="158" r="4" fill="${C.blueHi}"/><circle cx="-60" cy="200" r="4" fill="${C.blueHi}"/>
      <circle cx="36" cy="168" r="4" fill="${C.blueHi}"/><circle cx="70" cy="210" r="4" fill="${C.blueHi}"/>
    </g>
  </g>`;
}

/* ---------------- the seated character, assembled ---------------- */
export function character({ mouth = "neutral", handL = "open", handR = "open" } = {}) {
  return `
  <g data-part="char">
    <g data-part="legs">
      <path d="M880 598 L742 606 C712 608 696 632 702 660 L716 760 L772 760 L764 670 L880 652 Z" fill="${C.trouserLo}"/>
      <path d="M940 604 L792 616 C760 618 744 644 750 672 L762 760 L820 760 L812 682 L944 662 Z" fill="${C.trouser}"/>
      <path d="M792 616 C760 618 744 644 750 672" fill="none" stroke="${C.navyHi}" stroke-width="3" opacity=".5"/>
    </g>
    ${arm("far", 950, 420, 120, 49, 8, handR, true)}
    <g transform="translate(872 386)">${torso()}</g>
    <g transform="translate(866 286) rotate(-4)">${head(mouth)}</g>
    ${arm("near", 800, 418, 106, 62, -12, handL, false)}
  </g>`;
}

/* ---------------- props ---------------- */
function monitor(x, y, w, h, screen) {
  return `
  <g>
    <rect x="${x + w / 2 - 10}" y="${y + h}" width="20" height="${548 - y - h - 8}" fill="#151821"/>
    <path d="M${x + w / 2 - 50} 548 L${x + w / 2 + 50} 548 L${x + w / 2 + 40} 538 L${x + w / 2 - 40} 538 Z" fill="#1A1E29"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#0C0F17"/>
    <rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="3" fill="url(#scr)"/>
    ${screen(x + 8, y + 8, w - 16, h - 16)}
  </g>`;
}
const kanban = (x, y, w, h) => {
  const cols = ["#3D5AFE", "#FF8A3D", "#8B5CF6", "#22C55E"], cw = (w - 50) / 4;
  let s = `<rect x="${x + 10}" y="${y + 10}" width="${w * 0.4}" height="8" rx="4" fill="#2B3B7A"/>`;
  cols.forEach((c, i) => {
    const cx = x + 10 + i * (cw + 10);
    s += `<rect x="${cx}" y="${y + 30}" width="${cw}" height="14" rx="3" fill="${c}"/>`;
    for (let k = 0; k < 4 - i; k++) s += `<rect x="${cx}" y="${y + 52 + k * 32}" width="${cw}" height="26" rx="4" fill="#1A2550"/><rect x="${cx + 6}" y="${y + 59 + k * 32}" width="${cw * 0.6}" height="5" rx="2.5" fill="#3A4C94"/>`;
  });
  return s;
};
const charts = (x, y, w, h) => {
  let s = `<path d="M${x + 20} ${y + 30} L${x + 110} ${y + 30} L${x + 80} ${y + 90} L${x + 50} ${y + 90} Z" fill="#3D5AFE" opacity=".9"/><path d="M${x + 38} ${y + 60} L${x + 92} ${y + 60} L${x + 80} ${y + 90} L${x + 50} ${y + 90} Z" fill="#7CC8FF"/>`;
  for (let i = 0; i < 9; i++) { const bh = 14 + i * 7 + (i % 3) * 5; s += `<rect x="${x + 130 + i * 11}" y="${y + 92 - bh}" width="7" height="${bh}" rx="2" fill="#4FB6FF" opacity="${0.5 + i * 0.05}"/>`; }
  s += `<path d="M${x + 20} ${y + h - 20} L${x + 60} ${y + h - 44} L${x + 100} ${y + h - 34} L${x + 150} ${y + h - 64} L${x + 200} ${y + h - 52} L${x + w - 16} ${y + h - 86}" fill="none" stroke="#7C93FF" stroke-width="3"/>`;
  return s;
};

export function props() {
  return `
  <g data-part="lamp">
    <path d="M150 340 L60 548 L560 548 L300 340 Z" fill="url(#cone)"/>
    <ellipse cx="92" cy="546" rx="44" ry="8" fill="#20242F"/>
    <path d="M92 540 L120 420 L196 352" fill="none" stroke="#2A2F3C" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="120" cy="420" r="8" fill="#353B4A"/>
    <path d="M184 334 C196 326 214 330 222 340 L244 392 C226 404 178 396 160 378 Z" fill="#2E3442"/>
    <path d="M160 378 C178 396 226 404 244 392 C230 384 180 374 160 378 Z" fill="${C.warm}"/>
  </g>
  ${monitor(214, 226, 300, 214, kanban)}
  ${monitor(526, 226, 300, 214, charts)}
  <g data-part="mug">
    <rect x="160" y="500" width="40" height="46" rx="6" fill="#151821"/>
    <path d="M200 510 C216 510 216 534 200 534" fill="none" stroke="#151821" stroke-width="6"/>
    <rect x="164" y="504" width="6" height="36" rx="3" fill="${C.warm}" opacity=".35"/>
  </g>
  <g data-part="keyboard">
    <path d="M590 546 L760 546 L752 536 L600 536 Z" fill="#232836"/>
    <rect x="602" y="538" width="146" height="3" rx="1.5" fill="${C.blueHi}" opacity=".35"/>
  </g>`;
}

export function chair() {
  return `
  <g data-part="chair">
    <path d="M928 236 C990 230 1014 262 1012 300 L1004 560 C1000 584 980 594 956 594 L930 594 Z" fill="#14161D"/>
    <path d="M940 252 C984 250 998 274 996 304 L990 548" fill="none" stroke="#262A35" stroke-width="5" stroke-linecap="round"/>
    <rect x="886" y="660" width="16" height="70" fill="#1B1E27"/>
    <g data-part="chair-base"><path d="M820 742 L894 726 L980 742 M894 726 L894 752 M894 726 L850 752 M894 726 L948 752" stroke="#1B1E27" stroke-width="10" stroke-linecap="round" fill="none"/></g>
    <path d="M780 600 C800 590 980 590 1008 600 L1012 650 C960 668 820 668 784 652 Z" fill="#191C24"/>
  </g>`;
}

export function defs() {
  return `
  <defs>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0D1534"/><stop offset="1" stop-color="#070B1C"/></linearGradient>
    <linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101E52"/><stop offset="1" stop-color="#0A1236"/></linearGradient>
    <radialGradient id="mglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3D5AFE" stop-opacity=".45"/><stop offset="1" stop-color="#3D5AFE" stop-opacity="0"/></radialGradient>
    <radialGradient id="lglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${C.warm}" stop-opacity=".35"/><stop offset="1" stop-color="${C.warm}" stop-opacity="0"/></radialGradient>
    <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.warm}" stop-opacity=".22"/><stop offset="1" stop-color="${C.warm}" stop-opacity="0"/></linearGradient>
  </defs>`;
}

export function room() {
  return `
  <rect width="1200" height="760" fill="url(#wall)"/>
  <ellipse cx="520" cy="330" rx="420" ry="240" fill="url(#mglow)"/>
  <ellipse cx="190" cy="400" rx="220" ry="180" fill="url(#lglow)"/>
  <g opacity=".9">
    <rect x="1010" y="90" width="120" height="150" rx="4" fill="#0B0F22" stroke="#1E2647" stroke-width="6"/>
    <rect x="1026" y="106" width="88" height="118" fill="#141B3C"/>
    <path d="M1026 190 Q1070 160 1114 186 L1114 224 L1026 224 Z" fill="#E0703C" opacity=".55"/>
    <circle cx="1070" cy="180" r="12" fill="${C.warm}" opacity=".7"/>
  </g>
  <path d="M0 548 L1200 548 L1200 760 L0 760 Z" fill="#090C16"/>
  <path d="M0 536 L880 536 L880 560 L0 560 Z" fill="#1A1E2A"/>
  <path d="M0 536 L880 536 L880 540 L0 540 Z" fill="#2B3142"/>
  <path d="M0 560 L880 560 L880 760 L0 760 Z" fill="#0E111A"/>`;
}

/* The whole idle scene. */
export function scene(opts = {}) {
  return `<svg viewBox="0 0 1200 760" xmlns="http://www.w3.org/2000/svg" data-part="scene">
  ${defs()}${room()}${props()}${chair()}${character(opts)}
  </svg>`;
}

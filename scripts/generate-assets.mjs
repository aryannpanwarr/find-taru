import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const outDir = path.resolve('public/assets/levels/taru-city');
const W = 1440;
const H = 2560;
const SX = W / 900;
const SY = H / 1600;

const objects = [
  { id: 'taru', label: 'Taru', kind: 'taru', x: 656, y: 1090, radius: 34 },
  { id: 'kite', label: 'Kite', kind: 'kite', x: 292, y: 374, radius: 30 },
  { id: 'laddu', label: 'Laddu', kind: 'laddu', x: 734, y: 806, radius: 30 },
  { id: 'rickshaw', label: 'Rickshaw', kind: 'rickshaw', x: 184, y: 1210, radius: 34 },
  { id: 'umbrella', label: 'Umbrella', kind: 'umbrella', x: 522, y: 604, radius: 32 },
  { id: 'drum', label: 'Drum', kind: 'drum', x: 356, y: 968, radius: 30 },
  { id: 'lotus', label: 'Lotus', kind: 'lotus', x: 708, y: 1390, radius: 30 },
  { id: 'tea', label: 'Tea', kind: 'tea', x: 116, y: 708, radius: 28 },
];

const palette = ['#ef476f', '#118ab2', '#ffd166', '#06d6a0', '#9b5de5', '#f9844a', '#4cc9f0', '#ff70a6'];

function s(value) {
  return Number((value * SX).toFixed(2));
}

function t(value) {
  return Number((value * SY).toFixed(2));
}

function esc(text) {
  return text.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]);
}

function svgObject(kind, size = 100) {
  const stroke = 6;
  const content = {
    taru: `
      <path d="M50 9l25 23-9 42H34l-9-42z" fill="#b685ff" stroke="#3f315d" stroke-width="${stroke}" stroke-linejoin="round"/>
      <circle cx="50" cy="43" r="21" fill="#ffd0a6" stroke="#3f315d" stroke-width="${stroke}"/>
      <path d="M34 62c11 13 21 13 32 0l14 26H20z" fill="#7b50e8" stroke="#3f315d" stroke-width="${stroke}" stroke-linejoin="round"/>
      <circle cx="43" cy="41" r="4" fill="#3f315d"/><circle cx="57" cy="41" r="4" fill="#3f315d"/>
      <path d="M42 53c5 4 12 4 16 0" stroke="#3f315d" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    kite: `
      <path d="M50 7l36 38-36 47-36-47z" fill="#ff5d8f" stroke="#3f315d" stroke-width="${stroke}" stroke-linejoin="round"/>
      <path d="M50 7v85M14 45h72" stroke="#ffe66d" stroke-width="8"/>
      <path d="M50 92c-6 10-14 9-16 20" stroke="#3f315d" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    laddu: `
      <circle cx="50" cy="53" r="33" fill="#f7b731" stroke="#68431b" stroke-width="${stroke}"/>
      <circle cx="38" cy="43" r="5" fill="#fff3b0"/><circle cx="61" cy="61" r="5" fill="#fff3b0"/><circle cx="55" cy="37" r="4" fill="#c56b18"/>
      <path d="M20 83h60" stroke="#68431b" stroke-width="8" stroke-linecap="round"/>`,
    rickshaw: `
      <path d="M16 58h57l12 19H20z" fill="#0acb8e" stroke="#263247" stroke-width="${stroke}" stroke-linejoin="round"/>
      <path d="M29 31h36l17 27H14z" fill="#ffd166" stroke="#263247" stroke-width="${stroke}" stroke-linejoin="round"/>
      <circle cx="27" cy="81" r="13" fill="#263247"/><circle cx="77" cy="81" r="13" fill="#263247"/>
      <circle cx="27" cy="81" r="6" fill="#eef7ff"/><circle cx="77" cy="81" r="6" fill="#eef7ff"/>`,
    umbrella: `
      <path d="M15 50a35 35 0 0 1 70 0z" fill="#45d5ff" stroke="#263247" stroke-width="${stroke}" stroke-linejoin="round"/>
      <path d="M28 50a22 22 0 0 1 44 0" fill="#ff6b6b" stroke="#263247" stroke-width="${stroke}" stroke-linejoin="round"/>
      <path d="M50 50v34c0 11 19 11 19-2" stroke="#263247" stroke-width="${stroke}" fill="none" stroke-linecap="round"/>`,
    drum: `
      <ellipse cx="50" cy="24" rx="31" ry="14" fill="#fff0a3" stroke="#3f315d" stroke-width="${stroke}"/>
      <path d="M19 24l11 55c12 10 28 10 40 0l11-55" fill="#ff6b6b" stroke="#3f315d" stroke-width="${stroke}" stroke-linejoin="round"/>
      <path d="M32 39l36 28M68 39L32 67" stroke="#fff3bf" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="50" cy="79" rx="20" ry="10" fill="#c44569"/>`,
    lotus: `
      <path d="M50 20c17 19 15 40 0 56-15-16-17-37 0-56z" fill="#ff5fc7" stroke="#3f315d" stroke-width="${stroke}" stroke-linejoin="round"/>
      <path d="M27 38c19 4 31 20 29 43-23-2-35-18-29-43z" fill="#ff91da" stroke="#3f315d" stroke-width="${stroke}" stroke-linejoin="round"/>
      <path d="M73 38c-19 4-31 20-29 43 23-2 35-18 29-43z" fill="#ff91da" stroke="#3f315d" stroke-width="${stroke}" stroke-linejoin="round"/>
      <path d="M23 83h54" stroke="#20bf6b" stroke-width="9" stroke-linecap="round"/>`,
    tea: `
      <path d="M25 40h41v27c0 15-41 15-41 0z" fill="#fff4d6" stroke="#4b2e2e" stroke-width="${stroke}" stroke-linejoin="round"/>
      <path d="M66 48h10c12 0 12 20 0 20H66" fill="none" stroke="#4b2e2e" stroke-width="${stroke}"/>
      <path d="M31 40h30" stroke="#b5651d" stroke-width="9" stroke-linecap="round"/>
      <path d="M36 24c-8-10 10-12 2-22M52 26c-8-10 10-12 2-22" stroke="#6c5ce7" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M20 83h59" stroke="#4b2e2e" stroke-width="7" stroke-linecap="round"/>`,
  }[kind];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 100 100">${content}</svg>`;
}

function placedObject(object, factor = 1) {
  const size = object.radius * 2.45 * SX * factor;
  return `
    <g transform="translate(${s(object.x) - size / 2} ${t(object.y) - size / 2})">
      <g filter="url(#softShadow)">
        ${svgObject(object.kind, size).replace('<svg xmlns="http://www.w3.org/2000/svg"', '<svg').replace('viewBox="0 0 100 100">', 'viewBox="0 0 100 100">')}
      </g>
    </g>`;
}

function person(index) {
  const col = index % 22;
  const row = Math.floor(index / 22);
  const x = 30 + col * 41 + ((row * 37 + col * 19) % 22);
  const y = 110 + row * 81 + ((row * 31 + col * 23) % 42);
  const shirt = palette[index % palette.length];
  const scale = 0.6 + ((index * 7) % 5) * 0.08;
  return `
    <g transform="translate(${s(x)} ${t(y)}) scale(${scale * SX})">
      <ellipse cx="0" cy="38" rx="17" ry="5" fill="rgba(45,36,56,.18)"/>
      <circle cx="0" cy="0" r="10" fill="#6b3f2a"/>
      <circle cx="0" cy="-3" r="8" fill="#ffd2a6"/>
      <path d="M-12 12c4-15 20-15 24 0l7 28h-38z" fill="${shirt}" stroke="#4d3c5f" stroke-width="3" stroke-linejoin="round"/>
      <path d="M-10 40h20" stroke="#4d3c5f" stroke-width="4" stroke-linecap="round"/>
    </g>`;
}

function prop(index) {
  const x = 22 + ((index * 113) % 856);
  const y = 130 + ((index * 173) % 1360);
  const color = palette[(index + 3) % palette.length];
  const kind = index % 6;
  const shape = [
    `<rect x="-12" y="-12" width="24" height="24" rx="5" fill="${color}" stroke="#4d3c5f" stroke-width="4"/>`,
    `<circle cx="0" cy="0" r="13" fill="${color}" stroke="#4d3c5f" stroke-width="4"/>`,
    `<path d="M0-16l16 30h-32z" fill="${color}" stroke="#4d3c5f" stroke-width="4"/>`,
    `<path d="M-15 8c12-28 18-28 30 0-12 10-18 10-30 0z" fill="${color}" stroke="#4d3c5f" stroke-width="4"/>`,
    `<path d="M-15-8h30v20h-30zM-8-18h16v10h-16z" fill="${color}" stroke="#4d3c5f" stroke-width="4" stroke-linejoin="round"/>`,
    `<path d="M-16 12h32l-6-28h-20z" fill="${color}" stroke="#4d3c5f" stroke-width="4" stroke-linejoin="round"/>`,
  ][kind];
  return `<g transform="translate(${s(x)} ${t(y)}) rotate(${(index * 29) % 360}) scale(${SX})">${shape}</g>`;
}

function building([x, y, w, h, fill], index) {
  const roof = index % 2 ? '#e8505b' : '#2f80ed';
  const panes = Array.from({ length: 8 }, (_, pane) => {
    const px = x + 18 + (pane % 4) * (w / 4);
    const py = y + 38 + Math.floor(pane / 4) * 58;
    return `<rect x="${s(px)}" y="${t(py)}" width="${s(21)}" height="${t(32)}" rx="${s(5)}" fill="#fff7c8" stroke="#51425f" stroke-width="${s(3)}"/>`;
  }).join('');
  return `
    <g>
      <rect x="${s(x)}" y="${t(y)}" width="${s(w)}" height="${t(h)}" rx="${s(16)}" fill="${fill}" stroke="#51425f" stroke-width="${s(5)}"/>
      <path d="M${s(x - 10)} ${t(y + 20)}h${s(w + 20)}l-${s(22)}-${t(52)}h-${s(w - 24)}z" fill="${roof}" stroke="#51425f" stroke-width="${s(5)}" stroke-linejoin="round"/>
      ${panes}
    </g>`;
}

function stall([x, y, color]) {
  return `
    <g>
      <rect x="${s(x)}" y="${t(y)}" width="${s(112)}" height="${t(82)}" rx="${s(10)}" fill="#fff4d6" stroke="#513b56" stroke-width="${s(5)}"/>
      <path d="M${s(x - 10)} ${t(y + 8)}h${s(132)}l-${s(18)}-${t(46)}H${s(x + 8)}z" fill="${color}" stroke="#513b56" stroke-width="${s(5)}" stroke-linejoin="round"/>
      <path d="M${s(x + 6)} ${t(y - 20)}h${s(100)}" stroke="#fff" stroke-width="${s(12)}" stroke-dasharray="${s(18)} ${s(14)}"/>
    </g>`;
}

function tree([x, y], index) {
  return `
    <g>
      <rect x="${s(x - 10)}" y="${t(y + 34)}" width="${s(20)}" height="${t(58)}" rx="${s(8)}" fill="#9c6644"/>
      <circle cx="${s(x)}" cy="${t(y)}" r="${s(46)}" fill="${index % 2 ? '#2ecc71' : '#7bed9f'}" stroke="#2d6a4f" stroke-width="${s(5)}"/>
      <circle cx="${s(x - 24)}" cy="${t(y + 18)}" r="${s(28)}" fill="#57cc99"/>
      <circle cx="${s(x + 28)}" cy="${t(y + 16)}" r="${s(28)}" fill="#38b000"/>
    </g>`;
}

function sceneSvg() {
  const buildings = [
    [34, 88, 150, 205, '#ff8f7e'],
    [206, 86, 174, 176, '#ffd166'],
    [408, 72, 162, 214, '#69d2e7'],
    [604, 92, 204, 196, '#b98cff'],
    [42, 1348, 190, 186, '#63cdda'],
    [276, 1308, 174, 226, '#f9ca6b'],
    [500, 1280, 156, 230, '#ff9f80'],
    [690, 1236, 164, 264, '#78e08f'],
  ];
  const stalls = [
    [92, 468, '#f66d9b'],
    [662, 474, '#3ac1d6'],
    [126, 916, '#ffb84d'],
    [694, 930, '#ff6b6b'],
    [232, 1110, '#6c5ce7'],
    [596, 1136, '#00b894'],
    [54, 1210, '#00cec9'],
    [740, 1090, '#fd79a8'],
  ];
  const trees = [
    [88, 766],
    [820, 696],
    [84, 1102],
    [804, 1128],
    [518, 1016],
    [304, 704],
    [720, 1470],
    [136, 1458],
  ];
  const confetti = Array.from({ length: 620 }, (_, index) => {
    const x = (index * 97) % 900;
    const y = 55 + ((index * 149) % 1460);
    const fill = ['#ff6384', '#36a2eb', '#ffce56', '#4bc0c0', '#9966ff'][index % 5];
    return `<rect x="${s(x)}" y="${t(y)}" width="${s(6)}" height="${s(6)}" rx="${s(2)}" fill="${fill}" opacity=".66" transform="rotate(${index * 17} ${s(x)} ${t(y)})"/>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="skywash" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="#9de2ff"/><stop offset="52%" stop-color="#fff0a8"/><stop offset="100%" stop-color="#ffb7cf"/>
      </linearGradient>
      <pattern id="tile" width="${s(36)}" height="${t(36)}" patternUnits="userSpaceOnUse">
        <path d="M0 0h${s(36)}v${t(36)}H0z" fill="#f7d88b"/>
        <path d="M0 0h${s(36)}M0 ${t(18)}h${s(36)}M0 ${t(36)}h${s(36)}M0 0v${t(36)}M${s(18)} 0v${t(36)}M${s(36)} 0v${t(36)}" stroke="#e7b66b" stroke-width="${s(2)}" opacity=".45"/>
      </pattern>
      <filter id="softShadow" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="${s(4)}" stdDeviation="${s(2)}" flood-color="#211c2d" flood-opacity=".28"/>
      </filter>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#skywash)"/>
    <g opacity=".22">
      <path d="M0 ${t(214)}h${W}M0 ${t(434)}h${W}M0 ${t(654)}h${W}M0 ${t(874)}h${W}M0 ${t(1094)}h${W}M0 ${t(1314)}h${W}" stroke="#fff" stroke-width="${s(8)}"/>
      <path d="M${s(120)} 0v${H}M${s(320)} 0v${H}M${s(520)} 0v${H}M${s(720)} 0v${H}" stroke="#fff" stroke-width="${s(8)}"/>
    </g>
    <path d="M${s(-80)} ${t(1050)}C${s(140)} ${t(920)} ${s(232)} ${t(860)} ${s(392)} ${t(890)}c${s(150)} ${t(28)} ${s(258)} ${t(156)} ${s(590)} ${t(50)}v${t(740)}H${s(-80)}z" fill="#a4e4a4"/>
    <path d="M${s(-40)} ${t(1180)}C${s(160)} ${t(1050)} ${s(400)} ${t(1006)} ${s(610)} ${t(1076)}c${s(122)} ${t(40)} ${s(210)} ${t(28)} ${s(340)}-${t(20)}v${t(566)}H${s(-40)}z" fill="#74c783"/>
    <path d="M${s(-80)} ${t(290)}C${s(148)} ${t(362)} ${s(262)} ${t(452)} ${s(394)} ${t(612)}c${s(92)} ${t(112)} ${s(210)} ${t(170)} ${s(586)} ${t(180)}" fill="none" stroke="#6f717c" stroke-width="${s(126)}"/>
    <path d="M${s(-40)} ${t(1290)}C${s(160)} ${t(1114)} ${s(326)} ${t(1024)} ${s(548)} ${t(970)}c${s(116)}-${t(28)} ${s(252)}-${t(82)} ${s(418)}-${t(224)}" fill="none" stroke="#5f626d" stroke-width="${s(132)}"/>
    <path d="M${s(956)} ${t(292)}C${s(720)} ${t(392)} ${s(600)} ${t(480)} ${s(520)} ${t(640)}c-${s(82)} ${t(164)}-${s(190)} ${t(230)}-${s(560)} ${t(248)}" fill="none" stroke="#686b77" stroke-width="${s(84)}" opacity=".9"/>
    <path d="M${s(-80)} ${t(290)}C${s(148)} ${t(362)} ${s(262)} ${t(452)} ${s(394)} ${t(612)}c${s(92)} ${t(112)} ${s(210)} ${t(170)} ${s(586)} ${t(180)}" fill="none" stroke="#e9edf5" stroke-width="${s(12)}" stroke-dasharray="${s(48)} ${s(46)}"/>
    <path d="M${s(-40)} ${t(1290)}C${s(160)} ${t(1114)} ${s(326)} ${t(1024)} ${s(548)} ${t(970)}c${s(116)}-${t(28)} ${s(252)}-${t(82)} ${s(418)}-${t(224)}" fill="none" stroke="#e9edf5" stroke-width="${s(12)}" stroke-dasharray="${s(48)} ${s(46)}"/>
    <path d="M0 ${t(776)}h${W}v${t(540)}H0z" fill="url(#tile)" opacity=".86"/>
    ${buildings.map(building).join('')}
    <g>
      <path d="M${s(450)} ${t(326)}l${s(142)} ${t(160)}H${s(308)}z" fill="#e74c3c" stroke="#5a374b" stroke-width="${s(7)}" stroke-linejoin="round"/>
      <path d="M${s(326)} ${t(494)}h${s(248)}l-${s(34)} ${t(46)}H${s(360)}z" fill="#48dbfb" stroke="#5a374b" stroke-width="${s(6)}" stroke-linejoin="round"/>
      <path d="M${s(450)} ${t(224)}l${s(92)} ${t(118)}H${s(358)}z" fill="#f8c74a" stroke="#5a374b" stroke-width="${s(7)}" stroke-linejoin="round"/>
      <path d="M${s(386)} ${t(340)}h${s(128)}M${s(362)} ${t(392)}h${s(176)}M${s(338)} ${t(444)}h${s(224)}" stroke="#ffd166" stroke-width="${s(9)}" stroke-linecap="round"/>
      <rect x="${s(328)}" y="${t(486)}" width="${s(244)}" height="${t(248)}" rx="${s(14)}" fill="#fff3bf" stroke="#5a374b" stroke-width="${s(7)}"/>
      <path d="M${s(366)} ${t(734)}h${s(168)}l-${s(18)} ${t(156)}H${s(384)}z" fill="#f48c45" stroke="#5a374b" stroke-width="${s(7)}" stroke-linejoin="round"/>
      <path d="M${s(418)} ${t(622)}c0-${t(42)} ${s(64)}-${t(42)} ${s(64)} 0v${t(112)}h-${s(64)}z" fill="#4ecdc4" stroke="#5a374b" stroke-width="${s(6)}"/>
      <path d="M${s(288)} ${t(744)}h${s(324)}" stroke="#5a374b" stroke-width="${s(8)}"/>
      <circle cx="${s(450)}" cy="${t(194)}" r="${s(28)}" fill="#ffed66" stroke="#5a374b" stroke-width="${s(6)}"/>
    </g>
    ${stalls.map(stall).join('')}
    ${trees.map(tree).join('')}
    ${Array.from({ length: 118 }, (_, index) => prop(index)).join('')}
    ${confetti}
    ${Array.from({ length: 262 }, (_, index) => person(index)).join('')}
    ${objects.map((object) => placedObject(object, 0.82)).join('')}
    <path d="M0 ${t(1518)}c${s(76)}-${t(56)} ${s(134)}-${t(20)} ${s(196)}-${t(48)} ${s(74)}-${t(32)} ${s(142)} ${t(26)} ${s(210)}-${t(20)} ${s(78)}-${t(52)} ${s(150)} ${t(34)} ${s(224)}-${t(8)} ${s(80)}-${t(46)} ${s(172)}-${t(8)} ${s(270)}-${t(18)}v${t(176)}H0z" fill="#dff2ff" opacity=".9"/>
    <path d="M0 ${t(1548)}c${s(92)}-${t(38)} ${s(136)} ${t(16)} ${s(208)}-${t(12)} ${s(74)}-${t(28)} ${s(142)} ${t(20)} ${s(210)}-${t(10)} ${s(72)}-${t(34)} ${s(138)} ${t(26)} ${s(222)}-${t(8)} ${s(82)}-${t(34)} ${s(154)} 0 ${s(260)}-${t(8)}v${t(90)}H0z" fill="#b8dcff" opacity=".92"/>
  </svg>`;
}

async function main() {
  await mkdir(outDir, { recursive: true });
  await sharp(Buffer.from(sceneSvg())).webp({ quality: 92, effort: 5 }).toFile(path.join(outDir, 'scene.webp'));
  await sharp(Buffer.from(sceneSvg())).png().toFile(path.join(outDir, 'scene.png'));
  await Promise.all(
    objects.map(async (object) => {
      const icon = svgObject(object.kind, 256);
      await sharp(Buffer.from(icon)).webp({ quality: 96 }).toFile(path.join(outDir, `${object.id}.webp`));
      await sharp(Buffer.from(icon)).png().toFile(path.join(outDir, `${object.id}.png`));
    }),
  );
  console.log(`Generated ${esc(objects.length.toString())} icons and scene assets in ${outDir}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

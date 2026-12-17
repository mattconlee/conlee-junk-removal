// Hand-built SVG illustrations: the Conlee truck, roll-off dumpsters and the service-area map.
import { readFileSync } from 'node:fs';
const map = JSON.parse(readFileSync(new URL('./map.json', import.meta.url)));

const O = '#FF5B1F', T = '#0E3A43';

// Junk pile shown inside the truck body (local coords 0..230 x 0..100, origin at body interior).
const pile = `
<path d="M0 100V16Q18 6 36 12Q58 2 84 10Q108 3 128 10Q152 1 176 9Q202 2 230 13V100Z" fill="#B9C7CA"/>
<path d="M0 100V58Q60 46 120 56T230 54V100Z" fill="#A3B4B8"/>
<g transform="rotate(-7 44 30)"><rect x="6" y="16" width="78" height="24" rx="8" fill="#F3F6F7" stroke="#C3D0D3" stroke-width="2"/><path d="M18 28h54" stroke="#D5DFE1" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/></g>
<g><rect x="96" y="22" width="38" height="30" rx="3" fill="#D9A866"/><rect x="96" y="22" width="38" height="7" fill="#C8924F"/><rect x="112" y="22" width="6" height="30" fill="#E9C48E"/></g>
<g><rect x="130" y="34" width="30" height="26" rx="3" fill="#E4B678"/><rect x="142" y="34" width="5" height="26" fill="#F0D3A6"/></g>
<g><rect x="160" y="13" width="62" height="22" rx="7" fill="#2C6E78"/><rect x="154" y="30" width="74" height="16" rx="6" fill="#245F68"/><circle cx="157" cy="34" r="8" fill="#1F5059"/><circle cx="225" cy="34" r="8" fill="#1F5059"/><rect x="162" y="18" width="58" height="4" rx="2" fill="#3C8590" opacity=".7"/></g>
<g><rect x="62" y="40" width="30" height="58" rx="4" fill="#FBFCFC" stroke="#C3D0D3" stroke-width="2"/><path d="M62 60h30" stroke="#C3D0D3" stroke-width="2"/><rect x="86" y="46" width="2.5" height="10" rx="1" fill="#9FB0B4"/><rect x="86" y="64" width="2.5" height="16" rx="1" fill="#9FB0B4"/></g>
<g><path d="M14 52h30l-4 22H18z" fill="${O}"/><rect x="16" y="74" width="4" height="22" fill="#D8470F"/><rect x="38" y="74" width="4" height="22" fill="#D8470F"/><rect x="12" y="46" width="34" height="8" rx="3" fill="#FF7A45"/></g>
<g><rect x="104" y="58" width="48" height="30" rx="3" fill="#20292C"/><rect x="108" y="62" width="40" height="22" rx="2" fill="#35474C"/><path d="M110 64l14 0" stroke="#5B7177" stroke-width="2"/></g>
<g fill="#26363A"><ellipse cx="190" cy="70" rx="24" ry="17"/><ellipse cx="214" cy="82" rx="16" ry="14"/><path d="M186 54q4-6 8 0" stroke="#26363A" stroke-width="4" fill="none"/></g>
<g><rect x="156" y="72" width="22" height="26" rx="3" fill="#D9A866"/><rect x="164" y="72" width="5" height="26" fill="#E9C48E"/></g>`;

export function truck({ fill = true, id = 'tk' } = {}) {
  const ticks = fill ? [[0.25, '¼'], [0.5, '½'], [0.75, '¾']].map(([q, l]) => {
    const y = 156 - 100 * q;
    return `<path d="M32 ${y}H258" stroke="${T}" stroke-width="1.5" stroke-dasharray="5 6" opacity=".35"/><text x="38" y="${y - 5}" class="tk-l">${l}</text>`;
  }).join('') : '';
  const body = fill
    ? `<rect x="30" y="56" width="230" height="100" rx="3" fill="#F4F8F8"/>
       <g clip-path="url(#${id}-clip)"><g class="tk-pile" style="transform:translateY(100px)"><g transform="translate(30 56)">${pile}</g></g></g>
       ${ticks}
       <g class="tk-drop" aria-hidden="true"><rect x="-9" y="-9" width="18" height="18" rx="3" fill="#D9A866"/><rect x="-2" y="-9" width="4" height="18" fill="#F0D3A6"/></g>`
    : `<rect x="30" y="56" width="230" height="100" rx="3" fill="#FFFFFF"/>
       <path d="M53 56v100M76 56v100M99 56v100M122 56v100M145 56v100M168 56v100M191 56v100M214 56v100M237 56v100" stroke="#EDF2F3" stroke-width="2"/>
       <use href="#logo" x="50" y="70" width="190" height="44.5"/>
       <text x="56" y="138" class="tk-ph">(615) 555-0186 · conleejunk.com</text>`;
  return `<svg class="truck" viewBox="0 0 420 206" role="img" aria-label="${fill ? 'Conlee junk truck showing how full your load is' : 'Conlee Junk Removal truck in company colors'}">
<defs><clipPath id="${id}-clip"><rect x="30" y="56" width="230" height="100" rx="3"/></clipPath>
<linearGradient id="${id}-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFEAF0"/><stop offset="1" stop-color="#7FB3BF"/></linearGradient>
<linearGradient id="${id}-c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9EEEF"/><stop offset=".25" stop-color="#FFFFFF"/></linearGradient></defs>
<ellipse cx="212" cy="190" rx="192" ry="9" fill="${T}" opacity=".13"/>
<rect x="22" y="158" width="356" height="12" rx="3" fill="#1C2A2E"/>
<rect x="20" y="46" width="250" height="118" rx="7" fill="${T}"/>
${body}
<rect x="14" y="38" width="262" height="12" rx="5" fill="${O}"/>
<rect x="14" y="38" width="262" height="4" rx="2" fill="#FF8A5C"/>
<rect x="16" y="132" width="6" height="16" rx="2" fill="#E8463A"/>
<path d="M276 168V84Q276 72 288 72H332Q344 72 352 82L380 118Q394 121 394 136V160Q394 168 386 168Z" fill="url(#${id}-c)"/>
<path d="M276 146H394V160Q394 168 386 168H276Z" fill="${T}"/>
<path d="M276 138H394V146H276Z" fill="${O}"/>
<path d="M336 80H341Q347 80 351 86L373 116H336Z" fill="url(#${id}-g)"/>
<path d="M340 84l6 0 6 9" stroke="#fff" stroke-width="2.5" opacity=".55" fill="none" stroke-linecap="round"/>
<rect x="288" y="82" width="38" height="30" rx="5" fill="url(#${id}-g)"/>
<path d="M294 88l8 0" stroke="#fff" stroke-width="2.5" opacity=".55" stroke-linecap="round"/>
<path d="M284 116V160" stroke="#D6DFE1" stroke-width="2"/>
<rect x="314" y="122" width="12" height="3.5" rx="1.75" fill="#94A6AA"/>
<use href="#mark" x="290" y="118" width="17" height="17"/>
<rect x="385" y="124" width="9" height="9" rx="2" fill="#FFE29A"/>
<rect x="372" y="160" width="26" height="9" rx="3" fill="#1C2A2E"/>
<path d="M356 90l6-3v18h-3z" fill="#1C2A2E"/>
<g class="tk-w"><circle cx="96" cy="170" r="27" fill="#0A2C33"/><circle cx="96" cy="170" r="22" fill="#1D2629"/><circle cx="96" cy="170" r="11" fill="#C9D3D5"/><circle cx="96" cy="170" r="4" fill="#7E8E92"/></g>
<g class="tk-w"><circle cx="338" cy="170" r="27" fill="#0A2C33"/><circle cx="338" cy="170" r="22" fill="#1D2629"/><circle cx="338" cy="170" r="11" fill="#C9D3D5"/><circle cx="338" cy="170" r="4" fill="#7E8E92"/></g>
</svg>`;
}

// One roll-off dumpster in side view, drawn at s px per foot. Returns {svg, w, h}.
export function dumpsterShape(d, s, x0, ground, { dim = false } = {}) {
  const L = d.len * s, H = d.h * s, c = Math.min(H * 0.55, 2.4 * s);
  const top = ground - H - 0.5 * s; // rails lift it 0.5 ft
  const rail = 0.32 * s;
  const ribs = [];
  for (let f = 2; f < d.len - 0.5; f += 2) ribs.push(`<path d="M${(x0 + f * s).toFixed(1)} ${(top + rail).toFixed(1)}V${(top + H).toFixed(1)}" stroke="#D8470F" stroke-width="${(0.16 * s).toFixed(1)}"/>`);
  const logoW = Math.min(L * 0.5, 9 * s);
  return `<g class="dz" data-yd="${d.yd}">
<path d="M${x0 + 0.6 * s} ${ground - 0.5 * s}H${x0 + L - 0.2 * s}V${ground}H${x0 + 0.6 * s}Z" fill="#1C2A2E"/>
<circle cx="${x0 + L - 1.2 * s}" cy="${ground - 0.25 * s}" r="${0.42 * s}" fill="#1C2A2E"/><circle cx="${x0 + L - 1.2 * s}" cy="${ground - 0.25 * s}" r="${0.18 * s}" fill="#7E8E92"/>
<path d="M${x0} ${top}H${x0 + L}V${top + H}H${x0 + c}Z" fill="${O}"/>
<path d="M${x0} ${top}H${x0 + L}V${top + H * 0.35}H${x0 + c * 0.35}Z" fill="#FF6F38"/>
${ribs.join('')}
<rect x="${x0 - 0.15 * s}" y="${top - rail * 0.4}" width="${L + 0.3 * s}" height="${rail * 1.4}" rx="${rail * 0.4}" fill="${T}"/>
<path d="M${x0 + L - 0.3 * s} ${top + rail}V${top + H}" stroke="${T}" stroke-width="${0.3 * s}"/>
<use href="#logo-w" x="${x0 + (L - logoW) / 2 + c / 3}" y="${top + H * 0.5 - logoW * 0.117 + rail / 2}" width="${logoW}" height="${logoW * 0.234}"/>
${dim ? `<g class="dz-dim"><path d="M${x0} ${top - 1.1 * s}H${x0 + L}" /><path d="M${x0} ${top - 1.5 * s}v0.8${''}"/><text x="${x0 + L / 2}" y="${top - 1.5 * s}" text-anchor="middle">${d.len} ft</text></g>` : ''}
</g>`;
}

// Person silhouette, 6 ft tall at s px per foot, feet at ground.
export function person(x, ground, s) {
  const h = 6 * s, k = h / 72;
  return `<g class="dz-p" transform="translate(${x} ${ground - h}) scale(${k})"><circle cx="12" cy="7" r="6.5"/><path d="M3 18q0-4 4-4h10q4 0 4 4v22q0 2-2 2h-2v28q0 2-2 2h-2.5l-.5-26h-1l-.5 26H6q-2 0-2-2V42H5q-2 0-2-2z"/></g>`;
}

export function dumpsterLineup(ds) {
  const s = 11, gap = 3.2 * s, ground = 118;
  let x = 40 + 2.5 * s;
  const parts = [person(30, ground, s)];
  const labels = [];
  ds.forEach(d => {
    parts.push(dumpsterShape(d, s, x, ground));
    labels.push(`<text class="dz-t" x="${x + d.len * s / 2}" y="${ground + 30}" text-anchor="middle">${d.yd} yard</text><text class="dz-s" x="${x + d.len * s / 2}" y="${ground + 52}" text-anchor="middle">${d.len} × ${d.wid} × ${d.h} ft</text>`);
    x += d.len * s + gap;
  });
  const W = Math.round(x - gap + 30);
  return `<svg class="dz-line" viewBox="0 0 ${W} 180" role="img" aria-label="Our four dumpster sizes drawn to scale next to a 6-foot person: 10, 15, 20 and 30 yard">
<path d="M0 ${ground}H${W}" stroke="#C7D3D5" stroke-width="3"/>${parts.join('')}${labels.join('')}</svg>`;
}

// One dumpster, centred, with a person for scale (used in the size picker).
export function dumpsterSolo(d, maxLen = 22) {
  const s = 14, ground = 150, W = maxLen * s + 150;
  const L = d.len * s, x0 = (W - L) / 2 + 10;
  return `<svg class="dz-solo" viewBox="0 0 ${W} 190" role="img" aria-label="${d.yd}-yard dumpster, ${d.len} by ${d.wid} by ${d.h} feet, next to a 6-foot person">
<path d="M0 ${ground}H${W}" stroke="#C7D3D5" stroke-width="3"/>${person(x0 - 46, ground, s)}${dumpsterShape(d, s, x0, ground)}
<g class="dz-dim"><path d="M${x0} ${ground + 16}H${x0 + L}M${x0} ${ground + 10}v12M${x0 + L} ${ground + 10}v12"/><text x="${x0 + L / 2}" y="${ground + 36}" text-anchor="middle">${d.len} ft long</text>
<path d="M${x0 + L + 14} ${ground - 0.5 * s - d.h * s}V${ground - 0.5 * s}M${x0 + L + 8} ${ground - 0.5 * s - d.h * s}h12M${x0 + L + 8} ${ground - 0.5 * s}h12"/><text x="${x0 + L + 26}" y="${ground - 0.5 * s - d.h * s / 2 + 6}">${d.h} ft</text></g></svg>`;
}

const cityLab = { Nashville: [16, 'start', 1], Franklin: [-16, 'end', 1], Murfreesboro: [16, 'start', 1], Brentwood: [12, 'start'], Hendersonville: [12, 'start'], Gallatin: [12, 'start'], 'Mt. Juliet': [12, 'start'], Lebanon: [12, 'start'], Smyrna: [12, 'start'], 'Spring Hill': [-12, 'end'], Columbia: [12, 'start'], Springfield: [12, 'start'], 'Ashland City': [-12, 'end'], Goodlettsville: [-12, 'end'], Nolensville: [12, 'start'], 'La Vergne': [12, 'start'] };
const countyLab = { Maury: [300, 690], Sumner: [615, 92], Robertson: [420, 62], Williamson: [360, 455], Davidson: [392, 352], Wilson: [690, 372], Rutherford: [640, 566], Cheatham: [306, 192] };

export function areaMap({ links = true } = {}) {
  const zf = { n: T, s: '#1F6B73', e: '#3E8C95', x: '#B8D5D8' };
  const counties = map.counties.map(c => `<path class="mc z-${c.zone}" data-county="${c.name}" d="${c.d}" fill="${zf[c.zone]}"><title>${c.name} County</title></path>`).join('');
  const clabels = map.counties.map(c => { const [x, y] = countyLab[c.name]; return `<text class="mcl${c.zone === 'x' ? ' dk' : ''}" x="${x}" y="${y}" text-anchor="middle">${c.name}</text>`; }).join('');
  const cities = map.cities.map(c => {
    const [dx, anchor, big] = cityLab[c.n] || [12, 'start'];
    const slug = c.n.toLowerCase().replace(/\. /g, '-').replace(/ /g, '-');
    const linked = links && ['franklin', 'brentwood', 'murfreesboro', 'hendersonville', 'mt-juliet', 'spring-hill'].includes(slug);
    const dot = c.yard ? `<circle cx="${c.x}" cy="${c.y}" r="15" fill="${O}" stroke="#fff" stroke-width="4"/><path d="M${c.x - 6} ${c.y + 3}h12v-4l-6-5-6 5z" fill="#fff"/>` : `<circle cx="${c.x}" cy="${c.y}" r="6" fill="#fff" stroke="${T}" stroke-width="3"/>`;
    const lab = `<text class="mct${big ? ' big' : ''}" x="${c.x + dx}" y="${c.y + (big ? 8 : 6)}" text-anchor="${anchor}">${c.n}</text>`;
    return linked ? `<a href="{{root}}areas/${slug}.html">${dot}${lab}</a>` : `<g>${dot}${lab}</g>`;
  }).join('');
  return `<svg class="amap" viewBox="170 10 680 735" role="img" aria-label="Map of the eight Middle Tennessee counties Conlee serves, with yards in Nashville, Franklin and Murfreesboro">
<g fill="#E4ECED" stroke="#fff" stroke-width="2">${map.context.map(d => `<path d="${d}"/>`).join('')}</g>
<g stroke="#fff" stroke-width="2.5">${counties}</g>
<path d="${map.outline}" fill="none" stroke="${T}" stroke-width="3"/>
${clabels}${cities}</svg>`;
}

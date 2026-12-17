// Builds an SVG of the Middle Tennessee service area from real US Census county shapes (us-atlas).
import { readFileSync, writeFileSync } from 'node:fs';
import { feature, merge } from 'topojson-client';
import { geoMercator, geoPath } from 'd3-geo';
const topo = JSON.parse(readFileSync(new URL('../node_modules/us-atlas/counties-10m.json', import.meta.url)));
const all = feature(topo, topo.objects.counties).features;
const served = { '47037': 'Davidson', '47187': 'Williamson', '47149': 'Rutherford', '47189': 'Wilson', '47165': 'Sumner', '47147': 'Robertson', '47021': 'Cheatham', '47119': 'Maury' };
const zone = { '47037': 'n', '47021': 'n', '47147': 'n', '47165': 'n', '47189': 'n', '47187': 's', '47119': 's', '47149': 'e' };
const near = ['47043', '47125', '47081', '47117', '47003', '47015', '47159', '47169', '47111', '47055', '47101', '47031', '47041', '47099', '47085', '47083', '47127', '47035', '47141', '47027'];
const sel = all.filter(f => served[f.id]);
const ctx = all.filter(f => near.includes(f.id));
const W = 1000, H = 760;
const proj = geoMercator().fitExtent([[40, 30], [W - 40, H - 30]], { type: 'FeatureCollection', features: sel });
const path = geoPath(proj).digits(1);
const cities = [
  ['Nashville', 36.1627, -86.7816, 1], ['Franklin', 35.9251, -86.8689, 1], ['Murfreesboro', 35.8456, -86.3903, 1],
  ['Brentwood', 36.0331, -86.7828], ['Hendersonville', 36.3048, -86.6200], ['Gallatin', 36.3884, -86.4467],
  ['Mt. Juliet', 36.2001, -86.5186], ['Lebanon', 36.2081, -86.2911], ['Smyrna', 35.9828, -86.5186],
  ['Spring Hill', 35.7512, -86.9300], ['Columbia', 35.6151, -87.0353], ['Springfield', 36.5092, -86.8850],
  ['Ashland City', 36.2742, -87.0642], ['Goodlettsville', 36.3231, -86.7133], ['Nolensville', 35.9523, -86.6694], ['La Vergne', 36.0156, -86.5819]
].map(([n, lat, lon, yard]) => { const [x, y] = proj([lon, lat]); return { n, x: +x.toFixed(1), y: +y.toFixed(1), yard: !!yard }; });
const outline = path(merge(topo, topo.objects.counties.geometries.filter(g => served[g.id])));
const labels = sel.map(f => { const [x, y] = path.centroid(f); return { id: f.id, name: served[f.id], x: +x.toFixed(1), y: +y.toFixed(1) }; });
const out = {
  W, H, outline,
  context: ctx.map(f => path(f)).filter(Boolean),
  counties: sel.map(f => ({ id: f.id, name: served[f.id], zone: zone[f.id], d: path(f) })),
  labels, cities,
};
writeFileSync(new URL('../src/map.json', import.meta.url), JSON.stringify(out));
console.log('map ok', out.counties.length, 'counties', out.context.length, 'context', JSON.stringify(out.cities.slice(0, 3)), JSON.stringify(labels));

// Run from the unpacked project with Node.js. No browser, network or packages needed.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const lab = read('index.html');
const table = read('Headset-Vergleich.html');
const refs = read('hinweise.html');

for (const page of [lab, table, refs]) {
  assert(page.includes("connect-src 'none'"));
  assert(page.includes("default-src 'none'"));
  assert(!/data:image\/(?:jpeg|webp|png)|\b(?:fetch|eval|WebSocket|localStorage|indexedDB|sessionStorage|getUserMedia)\b/i.test(page));
  for (const [, body] of page.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) new vm.Script(body);
}
const scope = {URLSearchParams, btoa, window: {}, location: {hash: ''}};
vm.runInNewContext(read('vorschau.js'), scope);
const model = lab.match(/<script id="modell">([\s\S]*?)<\/script>/)[1];
const {catalog, factory, simulate, basePads, resizePad, scoreModels, selectionFrom, tableHref, manikinScene} =
  vm.runInNewContext(model + '\n;({catalog,factory,simulate,basePads,resizePad,scoreModels,selectionFrom,tableHref,manikinScene})', {URLSearchParams});
const js = table.match(/<script>([\s\S]*?)<\/script>/)[1];
const {data, category, target, parseSelection} =
  vm.runInNewContext(js.slice(0,js.indexOf('function init()')) + '\n;({data,category,target,parseSelection})', scope);
assert.equal(category.flatMap(c => c[2]).length, 13);
assert.equal(catalog.length, 19);
assert.equal(data.map(m=>m.id).join(),catalog.map(m=>m.id).join());
const expected = new Map([['pc363','70,40'],['mmx130','60,50'],['mmx230','60,45'],['atlas','60,55']]);
const state = factory();
const icons = new Set();
const rank = scoreModels(state,catalog.map(m=>m.i));
assert.equal(rank.length,catalog.length);
for (const m of catalog) {
  const product = data[m.i];
  assert.equal(product.inside?.join(), expected.get(m.id));
  assert.equal(m.measured?.join(),expected.get(m.id));
  assert.equal([m.h,m.w].join(),expected.get(m.id) || '62,42');
  assert.equal(state.depths[m.i],23);
  assert.equal(m.force,null);
  assert(product.refs.length);
  for (const [, url] of product.refs) {
    assert.equal(new URL(url).protocol,'https:');
    assert(refs.includes('href="'+url.replaceAll('&','&amp;')+'"'));
  }
  const icon = scope.window.ohrVorschau(m.id);
  assert(icon.startsWith('data:image/svg+xml'));
  icons.add(icon);
  const pair = [0,1].map(side=>simulate(state,side,m));
  for (const result of pair) {
    assert(Number.isFinite(result.min.d + result.driver + result.pad + result.lobe.d));
  }
  const scene = manikinScene(state,m,pair);
  assert(scene.head.length && scene.ears.length && scene.shell.length);
  for (const mesh of scene.shell) {
    for (const [x,y,z] of mesh.v) assert(Number.isFinite(x+y+z), m.id);
  }
  const group = [m.i, (m.i+1)%catalog.length].sort((a,b)=>a-b);
  const ids = group.map(i => catalog[i].id);
  const hash = target(ids,m.id).slice('index.html'.length);
  const sel = selectionFrom(hash);
  assert.equal(sel.chosen[0],m.i);
  assert.equal(parseSelection(tableHref(sel.ids).slice('Headset-Vergleich.html'.length)).join(), ids.join());
}
assert.equal(icons.size,19);
assert.equal(selectionFrom('#modelle=unknown,unknown').ids.length,19);
const ref = catalog[0];
const before = simulate(state,0,ref);
resizePad(ref,60,40);
const after = simulate(state,0,ref);
assert(after.min.d < before.min.d);
assert(after.lobe.d < before.lobe.d);
basePads();
assert.equal(simulate(state,0,ref).min.d,before.min.d);
console.log('OK · 19 models · 38 ears · 19 illustrations · 13 features · 4 hand measurements · table ↔ lab · resize & reset');

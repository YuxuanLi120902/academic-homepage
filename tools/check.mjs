import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const base = path.resolve('dist');
const html = fs.readFileSync('dist/index.html','utf8');
const css = fs.readFileSync('dist/style.css','utf8');
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length);
const links = [...html.matchAll(/(?:src|href)="([^"]+)"/g),...css.matchAll(/url\("([^"]+)"\)/g)].map(m=>m[1]);
for(const target of links){
  if(target.startsWith('#')) assert.ok(ids.includes(target.slice(1)),target);
  else if(target.startsWith('https:') || target.startsWith('mailto:')) new URL(target);
  else {
    const file = path.resolve(base,target);
    assert.ok(file.startsWith(base+'/') && fs.statSync(file).size>0,target);
    if(file.endsWith('.pdf')) {
      const pdf=fs.readFileSync(file);
      assert.equal(pdf.toString('ascii',0,5),'%PDF-');
      assert.ok(pdf.subarray(-100).toString().includes('%%EOF'));
    }
  }
}
const pubs=html.split('id="publications"')[1].split('</section>')[0];
const ai=html.split('id="ai-notes"')[1].split('</section>')[0];
for (const note of ['synthetic-james-periodicity.pdf', 'smith-toda.pdf', 'smith-toda-euler-division.pdf']) {
  assert.ok(!pubs.includes(note) && ai.includes(note),note);
}
assert.ok(ai.includes('https://github.com/openai/math/') && ai.includes('Finite Smith–Toda Complexes at Varying Primes'));
for (const id of ['2612.18149', '2602.20184']) {
  assert.ok(pubs.includes(`href="https://arxiv.org/abs/${id}">arXiv:${id}</a>`), id);
  assert.ok(pubs.includes(`href="https://arxiv.org/pdf/${id}"`), id);
}
assert.ok(!fs.existsSync('dist/layout-test.html'));
console.log('Checked '+links.length+' references, PDF signatures, duplicate ids and publication categories.');

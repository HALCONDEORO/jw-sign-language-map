const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const catalog=JSON.parse(fs.readFileSync('jw-sign-language-catalog.json'));
test('Catalog entries carry exactly name, url and locatorExactName, all well formed',()=>{
 assert.ok(catalog.length>100);
 for(const e of catalog){
  assert.deepEqual(Object.keys(e).sort(),['locatorExactName','name','url']);
  assert.equal(typeof e.name,'string');assert.ok(e.name.trim().length>0);
  assert.equal(typeof e.locatorExactName,'boolean');
  assert.match(e.url,/^https:\/\/www\.jw\.org\/open\?locale=[^&]+&prefer=lang&srcid=langpicker$/);
 }
});
test('Catalog names and locale params are unique',()=>{
 const names=catalog.map(e=>e.name);assert.equal(new Set(names).size,names.length);
 const locales=catalog.map(e=>e.url.match(/locale=([^&]+)/)[1]);assert.equal(new Set(locales).size,locales.length);
});
test('Catalog stays sorted by name (case-insensitive)',()=>{
 const names=catalog.map(e=>e.name);
 assert.deepEqual(names,names.slice().sort((a,b)=>a.toLowerCase().localeCompare(b.toLowerCase())));
});

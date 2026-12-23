import fs from "node:fs";
import assert from "node:assert/strict";

const html=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
const css=fs.readFileSync(new URL("../assets/refrain-cosmic-chrome.css",import.meta.url),"utf8");
const scripts=[...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map(m=>m[1]);
const expected={
  "vnv-333-ticker.js":"https://vervenveda.com/assets/vnv-333-ticker.js",
  "vnv-ticker-autopopulate.js":"https://vervenveda.com/assets/vnv-ticker-autopopulate.js",
  "vnv-header-autopopulate.js":"https://vervenveda.com/assets/vnv-header-autopopulate.js",
  "vnv-class-tools-toolbar.js":"https://vervenveda.com/assets/vnv-class-tools-toolbar.js?v=1.6.4",
  "vnv-ecosystem-toolbar.js":"https://vervenveda.com/assets/vnv-ecosystem-toolbar.js",
  "khaemenes-translator-loader.js":"https://vervenveda.com/Khaemenes_Linguistics.github.io/assets/khaemenes-translator-loader.js?v=1.1.2",
  "vnv-language.js":"https://vervenveda.com/assets/vnv-language.js?v=20261203-universal-rc12"
};
for(const [name,expectedSrc] of Object.entries(expected)){
  assert.equal(scripts.filter(src=>src.includes(name)).length,1,"Exactly one canonical component: "+name);
  assert.ok(scripts.includes(expectedSrc),"Incorrect canonical reference for "+name);
}
const orders=["vnv-333-ticker.js","vnv-ticker-autopopulate.js","vnv-header-autopopulate.js"];
assert.ok(orders.every((name,i)=>i===0||scripts.findIndex(x=>x.includes(orders[i-1]))<scripts.findIndex(x=>x.includes(name))),"333 → auto ticker → header order");
assert.equal((html.match(/href="assets\/refrain-cosmic-chrome\.css"/g)||[]).length,1);
assert.ok(!html.includes('body[data-refrain-title="The Refrain"] #vnvHeaderAutoPopulate .vnv-header-inner{'),"Legacy inline header override must be absent");
assert.match(css,/#vnvHeaderAutoPopulate \.vnv-header-language/,"Embedded translator slot must be styled and visible");
assert.match(css,/#vnvHeaderAutoPopulate \.vnv-header-menu-button/,"Single branched hamburger must be retained");
assert.match(css,/#vnvHeaderMenu \.vnv-header-menu-panel/,"Official dropdown must be themed");
assert.match(css,/#vnvClassToolsToolbar #vnvClassToolsToggle/,"Official lower-left toggle must be themed");
assert.match(css,/#vnvEcosystemUtilityDock/,"Official lower-right dock must be themed");
assert.match(css,/#vnvEcosystemDockToggle/,"Official dock toggle must be themed");
assert.match(css,/body\[data-refrain-title="The Refrain"\]/,"Landing-only skin must be scoped");
assert.equal((html.match(/<details class="room(?: |")/g)||[]).length,11,"Keep eleven À La Carte apps");
assert.ok(html.includes('id="refrain-two-doors"')&&html.includes('id="refrainAppSearch"'),"Do not regress two-door landing");
assert.ok(html.includes("refrain.favorites.v1"),"Do not reset user favourites");
assert.ok(!css.includes("@import")&&!css.includes("url("),"No additional external media dependencies");
console.log("PASS Refrain canonical blue header, embedded translator, tickers, docks and music entry points");

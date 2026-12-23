import assert from "node:assert/strict";
import fs from "node:fs";

const html=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
const css=fs.readFileSync(new URL("../assets/refrain-cosmic-landing.css",import.meta.url),"utf8");
assert.match(html,/<meta name="theme-color" content="#041027">/);
assert.equal((html.match(/href="assets\/refrain-cosmic-landing\.css"/g)||[]).length,1);
assert.match(css,/body\[data-refrain-title="The Refrain"\]/,"CSS must be scoped to the official Music House");
for(const token of ["--rf-space:","--rf-card:","--rf-white:","--rf-accent:"])assert.ok(css.includes(token),"Missing palette token "+token);
for(const selector of [".rf-hero","#refrain-two-doors",".rf-catalog",".rf-catalog-controls input",".room summary",".room-body",".rf-footer"])assert.ok(css.includes(selector),"Missing cosmic skin element "+selector);
assert.match(css,/prefers-reduced-motion:reduce/);
assert.match(css,/#refrain-two-doors a/);
assert.match(html,/<nav class="rf-core-actions" id="refrain-two-doors"[^>]*><a href="#a-la-carte">À La Carte/);
assert.match(html,/https:\/\/artist1970\.github\.io\/Ditty\.github\.io\//);
assert.equal((html.match(/<details class="room(?: |")/g)||[]).length,11,"Preserve all À La Carte app rooms");
for(const name of ["refrain.favorites.v1","id=\"refrainAppSearch\"","vnv-333-ticker.js","vnv-header-autopopulate.js","vnv-ecosystem-toolbar.js","vnv-language.js","vnv-support.js"])assert.ok(html.includes(name),"Required functionality absent: "+name);
assert.ok(!css.includes("@import")&&!css.includes("url("),"No remote imagery or font dependency introduced");
console.log("PASS cosmic music house CSS: scoped, two entrances, eleven rooms, no remote assets");

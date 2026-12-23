import assert from "node:assert/strict";
import fs from "node:fs";

const css=fs.readFileSync(new URL("../assets/refrain-hero-panels.css",import.meta.url),"utf8");
const html=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
assert.match(css,/font:400 clamp\(52px,7vw,76px\)\/1\.15 Cinzel,Georgia,serif!important/,"Hero title +10px");
assert.match(css,/\.rf-hero \.rf-eyebrow\{[\s\S]*?margin-bottom:5px!important/,"Eyebrow gap +5px");
assert.match(html,/<h1>The Refrain<\/h1>/);
assert.ok(html.includes('href="assets/refrain-hero-panels.css"'),"Existing hero stylesheet stays linked");
assert.ok(html.includes('src="https://vervenveda.com/assets/vnv-support.js?v=20261216-personal"'),"Use canonical VNV support component");
assert.ok(!html.includes("refrain-support-identity.js"),"Do not duplicate or override universal support card");
assert.ok(html.includes('id="refrain-two-doors"'),"Keep the two main paths");
assert.equal((html.match(/<details class="room(?: |")/g)||[]).length,11,"Keep all À La Carte apps");
console.log("PASS +10px hero title and +5px eyebrow margin; canonical support preserved");

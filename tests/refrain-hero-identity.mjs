import assert from "node:assert/strict";
import fs from "node:fs";

const html=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
const css=fs.readFileSync(new URL("../assets/refrain-hero-panels.css",import.meta.url),"utf8");
const script=fs.readFileSync(new URL("../assets/refrain-support-identity.js",import.meta.url),"utf8");

assert.match(css,/font:400 clamp\(52px,7vw,76px\)\/1\.15 Cinzel/,"Hero title increased exactly 10px at min/max");
assert.match(css,/margin-bottom:5px!important/,"Eyebrow-to-title gap increased by 5px");
assert.match(html,/<h1>The Refrain<\/h1>/);
assert.equal((html.match(/id="refrain-two-doors"/g)||[]).length,1);
assert.equal((html.match(/<details class="room(?: |")/g)||[]).length,11);

const globalSupport=html.indexOf('src="https://vervenveda.com/assets/vnv-support.js?v=20261216-personal" defer');
const localSupport=html.indexOf('src="assets/refrain-support-identity.js" defer');
assert.ok(globalSupport>=0&&localSupport>globalSupport,"Page-specific adjustment should defer after the global support module");
assert.match(script,/document\.body\?\.dataset\.refrainTitle !== "The Refrain"/,"Must not affect other pages");
assert.match(script,/const account = "\$jenniferkaypearl"/);
assert.match(script,/const cashUrl = "https:\/\/cash\.app\/\$jenniferkaypearl"/);
assert.match(script,/link\.href = cashUrl/,"Visible button destination and displayed handle must agree");
assert.match(script,/label\.textContent = "Official personal Cash App: " \+ account/);
assert.match(script,/I have no other Cash App accounts or donation links/);
assert.match(script,/should be considered fraudulent/);
assert.match(script,/I will never charge an access fee unless a particular paid offering is clearly identified/);
assert.match(script,/Personal Cash App gifts are for Jennifer Pearl and her family/);
assert.match(script,/card\.dataset\.refrainIdentity = "confirmed"/,"Idempotent adjustment");
assert.doesNotThrow(()=>new Function(script),"Browser code must parse");
assert.ok(!html.includes('cash.app/$jenniferkaypearl'),"No unrelated second donation link added in page markup");
for(const key of ["vnv-header-autopopulate.js","vnv-language.js?v=20261203-universal-rc12","vnv-class-tools-toolbar.js?v=1.6.4","vnv-ecosystem-toolbar.js"])assert.ok(html.includes(key),"Core component retained: "+key);
console.log("PASS Refrain title +10px, gap +5px, page-specific verified support identity and free-resource notice");

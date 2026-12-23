import assert from "node:assert/strict";
import fs from "node:fs";

const html=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
const css=fs.readFileSync(new URL("../assets/refrain-hero-panels.css",import.meta.url),"utf8");
const styles=[...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map(x=>x[1]);
assert.equal(styles.at(-1),"assets/refrain-hero-panels.css","Hero/panels overrides must load last");
assert.equal(styles.filter(x=>x==="assets/refrain-hero-panels.css").length,1,"Only one hero override");
assert.match(css,/min-height:max\(520px, calc\(100svh - var\(--vnv-header-top/,"Hero fills initial viewport after canonical ticker/header");
assert.match(css,/justify-content:center/,"Hero content centered vertically");
assert.match(css,/body\[data-refrain-title="The Refrain"\]/,"All styling scoped to music-house page");
for(const target of [
  "section.rf-core-about",
  "section#favorites .rf-panel",
  "section#moirai .rf-panel",
  "section#vnv-global-support"
]) assert.ok(css.includes(target),"Missing panel override: "+target);
assert.ok(css.includes("html:root:root body[data-refrain-title"),"Support override must exceed dynamic VNV specificity");
assert.ok(!css.includes("display:none"),"No sections removed from the landing");
assert.ok(!css.includes("@import")&&!css.includes("url("),"No external assets");
assert.ok(html.includes('id="refrain-two-doors"')&&html.includes('id="refrainAppSearch"'),"Retain two entrances and directory search");
assert.equal((html.match(/<details class="room(?: |")/g)||[]).length,11,"Retain all eleven specialized apps");
assert.ok(html.includes("refrain.favorites.v1"),"Retain favorites storage identity");
for(const name of ["vnv-333-ticker.js","vnv-ticker-autopopulate.js","vnv-header-autopopulate.js","vnv-class-tools-toolbar.js?v=1.6.4","vnv-ecosystem-toolbar.js","vnv-language.js?v=20261203-universal-rc12","vnv-support.js"])assert.ok(html.includes(name),"Preserve VNV core component: "+name);
const colorToRgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
const linear=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
const lum=hex=>{const [r,g,b]=colorToRgb(hex).map(linear);return .2126*r+.7152*g+.0722*b;};
const contrast=(a,b)=>{const [hi,lo]=[lum(a),lum(b)].sort((x,y)=>y-x);return (hi+.05)/(lo+.05);};
for(const background of ["#091f44","#103260","#071a37"])assert.ok(contrast("#f6f8ff",background)>=7,"Off-white-on-navy contrast insufficient for "+background);
console.log("PASS Refrain first-screen hero, dark sections, shared chrome and WCAG contrast static checks");

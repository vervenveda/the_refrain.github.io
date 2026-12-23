import assert from "node:assert/strict";
import fs from "node:fs";
const html=fs.readFileSync(new URL("../apps/audio-editing-desk.html",import.meta.url),"utf8");
const css=fs.readFileSync(new URL("../assets/audio-desk-vnv-cream.css",import.meta.url),"utf8");
const core=fs.readFileSync(new URL("../assets/refrain-core.css",import.meta.url),"utf8");

assert.equal((html.match(/href="\.\.\/assets\/audio-desk-vnv-cream\.css"/g)||[]).length,1,"One light-theme link");
assert.ok(html.indexOf('href="../assets/audio-desk-vnv-cream.css"')>html.lastIndexOf("</style>"),"Light-theme link follows legacy inline rules");
assert.ok(html.indexOf('href="../assets/audio-desk-vnv-cream.css"')>html.indexOf('href="../assets/refrain-core.css"'),"Light-theme link follows shared Refrain CSS");
assert.match(css,/body\[data-refrain-title="Audio Editing Desk"\]/,"Light-theme scoped to Audio Editing Desk");
for(const token of ["#fbf9f4","#FFFEFA","#252b2b","#080b0f","#30413d","#b48b45"]){
 assert.ok(css.toLowerCase().includes(token.toLowerCase()),"Missing VNV color "+token);
}
for(const zone of ["#deskProjects",".desk-original-accordion","#originalLibrary .original-entry",".desk-console-tools button","#wave",".laneScroll",".strip",".rf-core-features"]){
 assert.ok(css.includes(zone),"Missing themed editing zone "+zone);
}
assert.ok(!css.includes("@import")&&!css.includes("url("),"No external imagery or remote style dependencies");
assert.ok(!/display\s*:\s*none/i.test(css),"Do not hide application controls");
assert.match(html,/const EPS=\.0001,MAX=1800,MAX_IMPORT_BYTES=128\*1024\*1024/,"Preserve long-form recording guard");
for(const marker of ['id="wave"','id="split"','id="trim"','id="remove"','id="undo"','id="redo"','id="wav"','id="source"','id="originalLibrary"','id="projectChoice"','id="highwayRecover"']){
 assert.ok(html.includes(marker),"Missing crucial music editing control: "+marker);
}
assert.ok(html.includes('Download original')&&html.includes('Delete original'),"Keep original safety controls");
assert.ok(html.includes('src="../assets/refrain-studio-highway.js"'),"Keep existing project recovery");
assert.match(core,/\.rf-core-hero/,"Shared core unchanged and present");
function lum(hex){const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722}
function contrast(a,b){let x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
assert.ok(contrast("#080b0f","#FFFEFA")>7,"Readable ink on crisp cream");
assert.ok(contrast("#FFFEFA","#252b2b")>7,"Readable off-white on charcoal controls");
console.log("PASS AED-LIGHT01 scoped VNV palette, high contrast, original editing/import/exports preserved");

import assert from "node:assert/strict";
import fs from "node:fs";
const read=p=>fs.readFileSync(new URL("../"+p,import.meta.url),"utf8");
const home=read("index.html"),css=read("assets/refrain-workspace-light.css");
const pages=["apps/ARSHIF_Music_Hall_Resources_Updated_index.html","apps/composer_studio_index.html","apps/music-cloud.html","apps/song-project.html","apps/studio-highway.html","apps/the-staff_index.html","apps/recording-booth.html","apps/pro-keyboard_index.html","apps/vocal-transcription.html","education/Music 101 Workshop_index.html","education/Music 201 Workshop_index.html"];
assert.ok(home.includes('href="assets/refrain-cosmic-landing.css"'));
assert.ok(!home.includes('href="assets/refrain-workspace-light.css"'),"The single cosmic landing must remain dark");
for(const path of pages){
 const h=read(path);
 const tag='href="../assets/refrain-workspace-light.css"';
 assert.equal(h.split(tag).length-1,1,"Light CSS once on "+path);
 assert.ok(h.indexOf(tag)>h.indexOf('href="../assets/refrain-core.css"'),"Light CSS last after core on "+path);
}
assert.ok(read("apps/studio-highway.html").includes('data-refrain-workspace="light"'));
assert.ok(read("apps/audio-editing-desk.html").includes('href="../assets/audio-desk-vnv-cream.css"'),"Preserve artist-approved editor treatment");
assert.ok(!read("apps/audio-editing-desk.html").includes('href="../assets/refrain-workspace-light.css"'),"Avoid competing editor style rules");
assert.match(css,/not\(\[data-refrain-title="The Refrain"\]\)/);
for(const color of ["#FBF9F4","#FFFEFA","#252B2B","#080B0F","#B48B45"])assert.ok(css.toUpperCase().includes(color.toUpperCase()));
assert.ok(!css.includes("@import")&&!css.includes("url("),"No external assets");
assert.ok(read("apps/audio-editing-desk.html").includes('id="wav"'),"Preserve audio export");
console.log("PASS one dark Refrain entry, eleven specialists and education pages with light style, editor preserved");

#!/usr/bin/env node
/**
 * AED-FA05: non-destructive static regression gates.
 * Run: node scripts/audit-audio-editing-desk.mjs
 * Does not open, mutate or clear any browser IndexedDB data.
 * A PASS is NOT a replacement for manual browser import/recovery testing.
 */
import {readFileSync} from "node:fs";
import {Script} from "node:vm";
import assert from "node:assert/strict";

const html=readFileSync(new URL("../apps/audio-editing-desk.html",import.meta.url),"utf8");
const vault=readFileSync(new URL("../assets/refrain-studio-highway.js",import.meta.url),"utf8");
const checks=[];
function check(label,fn){try{fn();checks.push([label,"PASS"])}catch(e){checks.push([label,"FAIL: "+e.message]);process.exitCode=1;}}
function includes(text,pattern){assert.ok(text.includes(pattern),"Missing expected invariant: "+pattern);}
check("All inline editor script blocks parse",()=>{
 const blocks=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
 assert.ok(blocks.length>=2);
 for(const [,code] of blocks)new Script(code);
});
check("Studio Highway storage script parses",()=>new Script(vault));
check("Original recordings and take management are visible",()=>{
 for(const id of ["originalLibrary","take","voiceTakeFile","takeList","projectChoice","projectOpen","projectNew","projectRename","projectDuplicate","projectDelete"])includes(html,'id="'+id+'"');
});
check("Eight-take ceiling preserved",()=>{
 includes(html,"sources.size>=8");
 includes(html,"p.originals.length>8");
});
check("Deletion is confirmed and checkpoint-first",()=>{
 const start=html.indexOf("async function deleteOriginalTake(");
 const end=html.indexOf('$("take").onchange=',start);
 assert.ok(start>=0&&end>start);
 const segment=html.slice(start,end);
 includes(segment,"confirm(");
 includes(segment,'await window.RefrainHighway.save(activeProjectId,"audio-edit",payload)');
 assert.ok(segment.indexOf('await window.RefrainHighway.save(')<segment.indexOf('sources.delete(id)'),"Deletion must save first");
 includes(segment,"undo=[];redo=[]");
});
check("Imports validate before retaining fresh source",()=>{
 const start=html.indexOf('$("voiceTakeFile").addEventListener("change"');
 const end=html.indexOf('$("split").onclick=',start);
 assert.ok(start>=0&&end>start);
 const segment=html.slice(start,end);
 assert.ok(segment.indexOf("validate([...clips,next],candidate)")<segment.indexOf("sources.set(hash,src)"),"Validate before adding source");
 includes(segment,"sourceFiles.delete(newSourceId)");
});
check("Named projects keep legacy default-song checkpoint",()=>{
 includes(html,'const PROJECT_INDEX_ID="audio-projects-index"');
 includes(html,'LEGACY_ID="default-song"');
 includes(html,"if(id===LEGACY_ID)");
 includes(html,'window.RefrainHighway.load(activeProjectId,"audio-edit")');
 includes(html,'window.RefrainHighway.save(activeProjectId,"audio-edit",payload)');
 includes(html,"loadProjectSnapshot(id)");
});
check("Project switches are guarded",()=>{
 includes(html,"if(projectSwitching)return;try{");
 includes(html,"if(!busy&&!projectSwitching)fn()");
 includes(html,"await saveHighway()");
});
check("Original files remain part of checkpoints",()=>{
 includes(html,"originals:[...sourceFiles]");
 includes(html,"entry.file instanceof Blob");
 includes(html,"await fingerprint(entry.file)");
});
check("Existing Arrange route remains available",()=>{
 includes(html,'window.RefrainHighway.save("default-song","audio-transfer",transfer)');
 includes(html,"window.RefrainEditorSendMix=sendMixToArrange");
});
check("No implicit database wipe commands",()=>{
 assert.ok(!/indexedDB\.deleteDatabase\s*\(/.test(html+vault));
 assert.ok(!/localStorage\.clear\s*\(/.test(html+vault));
 assert.ok(!/caches\.delete\s*\(/.test(html+vault));
});
for(const [label,result] of checks)console.log(result.padEnd(7)+" "+label);
console.log("\nAED-FA05 "+(process.exitCode?"FAIL":"STATIC PASS")+" — browser workflow tests remain required.");

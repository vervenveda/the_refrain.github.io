/* RF-THEME03 — optional appearance for specialized Refrain workspaces only.
   The official music house landing is NEVER given this script. Audio/project
   engine state is untouched; browser-only appearance preference is independent. */
(()=>{"use strict";
 const KEY="refrain.music.workspace.appearance.v1";
 const light=document.querySelector('link[href="../assets/refrain-workspace-light.css"],link[href="../assets/audio-desk-vnv-cream.css"]');
 const dark=document.querySelector('link[href="../assets/refrain-workspace-cosmic.css"]');
 if(!light||!dark)return;
 let mode="light";
 try{const value=localStorage.getItem(KEY);if(value==="dark"||value==="light")mode=value}catch(_){}
 function apply(next,persist){
   mode=next==="dark"?"dark":"light";
   light.disabled=mode==="dark";
   dark.media=mode==="dark"?"all":"not all";
   document.documentElement.dataset.musicAppearance=mode;
   document.documentElement.style.colorScheme=mode;
   const meta=document.querySelector('meta[name="theme-color"]');
   if(meta)meta.content=mode==="dark"?"#041027":"#FBF9F4";
   const button=document.getElementById("refrain-appearance-toggle");
   if(button){
     button.textContent=mode==="dark"?"☀ Light mode":"☾ Dark mode";
     button.setAttribute("aria-label",mode==="dark"?"Switch to light workspace theme":"Switch to dark workspace theme");
     button.setAttribute("aria-pressed",String(mode==="dark"));
     button.title="Changes appearance only; your music stays intact";
   }
   if(persist)try{localStorage.setItem(KEY,mode)}catch(_){}
 }
 apply(mode,false);
 function mount(){
   if(document.getElementById("refrain-appearance-toggle"))return;
   const host=document.querySelector("nav.rf-core-crumb,body > header");
   if(!host)return;
   const button=document.createElement("button");
   button.id="refrain-appearance-toggle";
   button.className="refrain-appearance-toggle";
   button.type="button";
   button.addEventListener("click",()=>apply(mode==="light"?"dark":"light",true));
   host.appendChild(button);
   apply(mode,false);
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});
 else mount();
 window.addEventListener("storage",e=>{if(e.key===KEY&&(e.newValue==="dark"||e.newValue==="light"))apply(e.newValue,false)});
})();
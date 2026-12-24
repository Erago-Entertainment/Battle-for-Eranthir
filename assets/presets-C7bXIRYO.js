/* empty css              */import{U as e,V as t,Wr as n,a as r,m as i,v as a}from"./index-B_4SsiwY.js";var o=[{id:`forest`,sides:[[`elfa`],[`dunelfa`]],archetype:`lakes`,climate:`deepforest`,size:`small`,seed:8123},{id:`march`,sides:[[`lichtleut`],[`mokger`]],archetype:`riverlands`,climate:`temperate`,size:`small`,seed:4711},{id:`pass`,sides:[[`lichtleut`],[`chsai`]],archetype:`highland`,climate:`chsai_pass`,size:`small`,seed:9642},{id:`alliance`,sides:[[`chsai`,`lichtleut`],[`mokger`,`mokger`]],archetype:`dryland`,climate:`arid`,size:`medium`,seed:9021},{id:`depths`,sides:[[`lichtleut`],[`manthir`]],archetype:`highland`,climate:`manthir_pass`,size:`medium`,seed:7777},{id:`phyxia`,sides:[[`forlorn`],[`mokger`]],archetype:`archipelago`,climate:`temperate`,size:`medium`,seed:1260}];function s(e,t,n){let[i,a]=e.sides,o=e.sides.map(e=>e.map(n).join(` + `)).join(` vs. `),s=[`azure`,...i.length>1?[`emerald`]:[],`crimson`,`orange`];return{presetId:e.id,mapTitle:o,seed:e.seed,archetype:e.archetype,climate:e.climate,mapSizeId:e.size,mapSize:r(e.size).tiles,players:[...i,...a].map((e,r,a)=>({id:r,faction:e,name:r===0?t:n(e)+(a.indexOf(e)===a.lastIndexOf(e)?``:` `+(r-a.indexOf(e)+1)),color:s[r],team:r<i.length?1:2,isAI:r!==0,difficulty:`medium`})),fog:`on`,startingResources:`standard`,populationCap:2e3,victory:`annihilation`}}function c(r,c){let l=e=>n(`factions.${e}.name`),u=e=>`<span class="war-side">${e.map(e=>`<span>${t(e,32)}${l(e)}</span>`).join(``)}</span>`;c.innerHTML=`<section class="screen war-screen">
    <header class="screen-header">
      <button class="back-btn" id="presets-back">${e(`back`,15)} ${n(`common.back`)}</button>
      <div class="header-title"><p class="eyebrow">${n(`story.war`)}</p><h1>${n(`menu.presets`)}</h1></div>
    </header>
    <main class="war-battles">
      <p class="small">${n(`story.presetHint`)}</p>
      ${o.map(t=>`<article class="panel war-match">
        <div class="war-sides">${u(t.sides[0])}${e(`skirmish`,24)}${u(t.sides[1])}</div>
        <div class="war-ground"><strong>${n(`maps.climates.`+t.climate+`.name`)}</strong>
          <small>${t.sides[0].length}v${t.sides[1].length} · ${n(`maps.archetypes.`+t.archetype+`.name`)}</small></div>
        <button class="btn btn-primary" data-preset="${t.id}"
          aria-label="${i(n(`campaignHub.preview`)+` · `+t.sides.map(e=>e.map(l).join(` + `)).join(` vs. `))}">
          ${e(`play`,14)} ${n(`campaignHub.preview`)}</button>
      </article>`).join(``)}
    </main></section>`,a(`#presets-back`,c).onclick=()=>void r.navigate(`menu`);for(let e of o){let t=a(`[data-preset="${e.id}"]`,c);t.onclick=()=>{t.disabled=!0,r.presetDraft=e.id;let i=s(e,r.getSettings().playerName||n(`common.you`),l);r.startMatch(i,`skirmish`)},e.id===r.presetDraft&&t.focus({preventScroll:!0})}return()=>{}}export{c as mountPresets};
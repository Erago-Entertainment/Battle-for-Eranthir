/* empty css              */import{U as e,V as t,a as n,m as r,v as i,wr as a}from"./index-H7LShPMR.js";var o=[{id:`forest`,sides:[[`elfa`],[`dunelfa`]],archetype:`lakes`,climate:`deepforest`,size:`small`,seed:8123},{id:`march`,sides:[[`lichtleut`],[`mokger`]],archetype:`riverlands`,climate:`temperate`,size:`small`,seed:4711},{id:`pass`,sides:[[`lichtleut`],[`chsai`]],archetype:`highland`,climate:`chsai_pass`,size:`small`,seed:9642},{id:`alliance`,sides:[[`chsai`,`lichtleut`],[`mokger`,`mokger`]],archetype:`dryland`,climate:`arid`,size:`medium`,seed:9021},{id:`depths`,sides:[[`lichtleut`],[`manthir`]],archetype:`highland`,climate:`manthir_pass`,size:`medium`,seed:7777},{id:`phyxia`,sides:[[`forlorn`],[`mokger`]],archetype:`archipelago`,climate:`temperate`,size:`medium`,seed:1260}];function s(e,t,r){let[i,a]=e.sides,o=e.sides.map(e=>e.map(r).join(` + `)).join(` vs. `),s=[`azure`,...i.length>1?[`emerald`]:[],`crimson`,`orange`];return{presetId:e.id,mapTitle:o,seed:e.seed,archetype:e.archetype,climate:e.climate,mapSizeId:e.size,mapSize:n(e.size).tiles,players:[...i,...a].map((e,n,a)=>({id:n,faction:e,name:n===0?t:r(e)+(a.indexOf(e)===a.lastIndexOf(e)?``:` `+(n-a.indexOf(e)+1)),color:s[n],team:n<i.length?1:2,isAI:n!==0,difficulty:`medium`})),fog:`on`,startingResources:`standard`,populationCap:2e3,victory:`annihilation`}}function c(n,c){let l=e=>a(`factions.${e}.name`),u=e=>`<span class="war-side">${e.map(e=>`<span>${t(e,32)}${l(e)}</span>`).join(``)}</span>`;c.innerHTML=`<section class="screen war-screen">
    <header class="screen-header">
      <button class="back-btn" id="presets-back">${e(`back`,15)} ${a(`common.back`)}</button>
      <div class="header-title"><p class="eyebrow">${a(`story.war`)}</p><h1>${a(`menu.presets`)}</h1></div>
    </header>
    <main class="war-battles">
      <p class="small">${a(`story.presetHint`)}</p>
      ${o.map(t=>`<article class="panel war-match">
        <div class="war-sides">${u(t.sides[0])}${e(`skirmish`,24)}${u(t.sides[1])}</div>
        <div class="war-ground"><strong>${a(`maps.climates.`+t.climate+`.name`)}</strong>
          <small>${t.sides[0].length}v${t.sides[1].length} · ${a(`maps.archetypes.`+t.archetype+`.name`)}</small></div>
        <button class="btn btn-primary" data-preset="${t.id}"
          aria-label="${r(a(`campaignHub.preview`)+` · `+t.sides.map(e=>e.map(l).join(` + `)).join(` vs. `))}">
          ${e(`play`,14)} ${a(`campaignHub.preview`)}</button>
      </article>`).join(``)}
    </main></section>`,i(`#presets-back`,c).onclick=()=>void n.navigate(`menu`);for(let e of o){let t=i(`[data-preset="${e.id}"]`,c);t.onclick=()=>{t.disabled=!0,n.presetDraft=e.id;let r=s(e,n.getSettings().playerName||a(`common.you`),l);n.startMatch(r,`skirmish`)},e.id===n.presetDraft&&t.focus({preventScroll:!0})}return()=>{}}export{c as mountPresets};
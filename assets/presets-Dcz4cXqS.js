/* empty css              */import{Pr as e,V as t,a as n,m as r,v as i,z as a}from"./index-CJW_1sRb.js";var o=[{id:`forest`,sides:[[`elfa`],[`dunelfa`]],archetype:`lakes`,climate:`deepforest`,size:`small`,seed:8123},{id:`march`,sides:[[`lichtleut`],[`mokger`]],archetype:`riverlands`,climate:`temperate`,size:`small`,seed:4711},{id:`pass`,sides:[[`lichtleut`],[`chsai`]],archetype:`highland`,climate:`chsai_pass`,size:`small`,seed:9642},{id:`alliance`,sides:[[`chsai`,`lichtleut`],[`mokger`,`mokger`]],archetype:`dryland`,climate:`arid`,size:`medium`,seed:9021},{id:`depths`,sides:[[`lichtleut`],[`manthir`]],archetype:`highland`,climate:`manthir_pass`,size:`medium`,seed:7777},{id:`phyxia`,sides:[[`forlorn`],[`mokger`]],archetype:`archipelago`,climate:`temperate`,size:`medium`,seed:1260}];function s(e,t,r){let[i,a]=e.sides,o=e.sides.map(e=>e.map(r).join(` + `)).join(` vs. `),s=[`azure`,...i.length>1?[`emerald`]:[],`crimson`,`orange`];return{presetId:e.id,mapTitle:o,seed:e.seed,archetype:e.archetype,climate:e.climate,mapSizeId:e.size,mapSize:n(e.size).tiles,players:[...i,...a].map((e,n,a)=>({id:n,faction:e,name:n===0?t:r(e)+(a.indexOf(e)===a.lastIndexOf(e)?``:` `+(n-a.indexOf(e)+1)),color:s[n],team:n<i.length?1:2,isAI:n!==0,difficulty:`medium`})),fog:`on`,startingResources:`standard`,populationCap:2e3,victory:`annihilation`}}function c(n,c){let l=t=>e(`factions.${t}.name`),u=e=>`<span class="war-side">${e.map(e=>`<span>${a(e,32)}${l(e)}</span>`).join(``)}</span>`;c.innerHTML=`<section class="screen war-screen">
    <header class="screen-header">
      <button class="back-btn" id="presets-back">${t(`back`,15)} ${e(`common.back`)}</button>
      <div class="header-title"><p class="eyebrow">${e(`story.war`)}</p><h1>${e(`menu.presets`)}</h1></div>
    </header>
    <main class="war-battles">
      <p class="small">${e(`story.presetHint`)}</p>
      ${o.map(n=>`<article class="panel war-match">
        <div class="war-sides">${u(n.sides[0])}${t(`skirmish`,24)}${u(n.sides[1])}</div>
        <div class="war-ground"><strong>${e(`maps.climates.`+n.climate+`.name`)}</strong>
          <small>${n.sides[0].length}v${n.sides[1].length} · ${e(`maps.archetypes.`+n.archetype+`.name`)}</small></div>
        <button class="btn btn-primary" data-preset="${n.id}"
          aria-label="${r(e(`campaignHub.preview`)+` · `+n.sides.map(e=>e.map(l).join(` + `)).join(` vs. `))}">
          ${t(`play`,14)} ${e(`campaignHub.preview`)}</button>
      </article>`).join(``)}
    </main></section>`,i(`#presets-back`,c).onclick=()=>void n.navigate(`menu`);for(let t of o){let r=i(`[data-preset="${t.id}"]`,c);r.onclick=()=>{r.disabled=!0,n.presetDraft=t.id;let i=s(t,n.getSettings().playerName||e(`common.you`),l);n.startMatch(i,`skirmish`)},t.id===n.presetDraft&&r.focus({preventScroll:!0})}return()=>{}}export{c as mountPresets};
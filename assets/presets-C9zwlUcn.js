/* empty css              */import{Qn as e,U as t,V as n,a as r,m as i,v as a}from"./index-CbaDnaeY.js";var o=[{id:`forest`,sides:[[`elfa`],[`dunelfa`]],archetype:`lakes`,climate:`deepforest`,size:`small`,seed:8123},{id:`march`,sides:[[`lichtleut`],[`mokger`]],archetype:`riverlands`,climate:`temperate`,size:`small`,seed:4711},{id:`pass`,sides:[[`lichtleut`],[`chsai`]],archetype:`highland`,climate:`chsai_pass`,size:`small`,seed:9642},{id:`alliance`,sides:[[`chsai`,`lichtleut`],[`mokger`,`mokger`]],archetype:`dryland`,climate:`arid`,size:`medium`,seed:9021},{id:`depths`,sides:[[`lichtleut`],[`manthir`]],archetype:`highland`,climate:`manthir_pass`,size:`medium`,seed:7777},{id:`phyxia`,sides:[[`forlorn`],[`mokger`]],archetype:`archipelago`,climate:`temperate`,size:`medium`,seed:1260}];function s(e,t,n){let[i,a]=e.sides,o=e.sides.map(e=>e.map(n).join(` + `)).join(` vs. `),s=[`azure`,...i.length>1?[`emerald`]:[],`crimson`,`orange`];return{presetId:e.id,mapTitle:o,seed:e.seed,archetype:e.archetype,climate:e.climate,mapSizeId:e.size,mapSize:r(e.size).tiles,players:[...i,...a].map((e,r,a)=>({id:r,faction:e,name:r===0?t:n(e)+(a.indexOf(e)===a.lastIndexOf(e)?``:` `+(r-a.indexOf(e)+1)),color:s[r],team:r<i.length?1:2,isAI:r!==0,difficulty:`medium`})),fog:`on`,startingResources:`standard`,populationCap:2e3,victory:`annihilation`}}function c(r,c){let l=t=>e(`factions.${t}.name`),u=e=>`<span class="war-side">${e.map(e=>`<span>${n(e,32)}${l(e)}</span>`).join(``)}</span>`;c.innerHTML=`<section class="screen war-screen">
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
          aria-label="${i(e(`campaignHub.preview`)+` · `+n.sides.map(e=>e.map(l).join(` + `)).join(` vs. `))}">
          ${t(`play`,14)} ${e(`campaignHub.preview`)}</button>
      </article>`).join(``)}
    </main></section>`,a(`#presets-back`,c).onclick=()=>void r.navigate(`menu`);for(let t of o){let n=a(`[data-preset="${t.id}"]`,c);n.onclick=()=>{n.disabled=!0,r.presetDraft=t.id;let i=s(t,r.getSettings().playerName||e(`common.you`),l);r.startMatch(i,`skirmish`)},t.id===r.presetDraft&&n.focus({preventScroll:!0})}return()=>{}}export{c as mountPresets};
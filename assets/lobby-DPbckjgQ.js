import{A as e,E as t,U as n,V as r,a as i,b as a,m as o,n as s,o as c,r as l,s as u,t as d,v as f,wr as p,x as m,y as h}from"./index-H7LShPMR.js";import{n as ee,t as te}from"./treaty-CPxakcVf.js";import{n as g,t as _}from"./demolition-BAyV_Iqu.js";import{r as v,u as y}from"./factions-DjhXzT2N.js";import{a as b,c as x}from"./types-Cpkhql5d.js";import{t as ne}from"./types-C1JTozoN.js";import{g as re,i as S}from"./mapgen-D0MXCFco.js";import{n as C}from"./minimap-BgCeNU5v.js";import{s as w,t as T}from"./atlasMaps-B6MuolJO.js";function E(){let t=p(`common.ai`),n=[{type:`human`,name:e().playerName||p(`lobby.defaultCommander`),faction:`lichtleut`,color:`azure`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 2`,faction:`random`,color:`crimson`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 3`,faction:`random`,color:`emerald`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 4`,faction:`random`,color:`gold`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 5`,faction:`random`,color:`violet`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 6`,faction:`random`,color:`teal`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 7`,faction:`random`,color:`orange`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 8`,faction:`random`,color:`silver`,team:0,difficulty:`medium`}],r=a();return{slots:n,archetype:d[r%d.length].id,shuffleLayout:!0,climate:`temperate`,size:`small`,seed:r,resources:`standard`,popCap:x,demolitionRefund:g(),fog:`explored`,treatyMinutes:0,victory:`annihilation`,customMapId:null,customPlayers:0}}function ie(e){if(!e||typeof e!=`object`)return E();let t=e;return!Array.isArray(t.slots)||t.slots.length<2?E():{...E(),...t,slots:t.slots.map(e=>({...e}))}}function D(e,t){let n=new Set(e.map((e,n)=>n===t||e.type===`closed`?null:e.color).filter(Boolean));return c.find(e=>!n.has(e.id))?.id??c[0].id}function O(e){return p(e===`random`?`common.random`:`factions.${e}.name`)}function ae(e,t,n){if(e.faction!==`random`)return e.faction;let r=v.map(e=>e.id),i=Math.abs(Math.sin(n*1e-4+t*12.9898)*43758.5453)%1;return r[Math.floor(i*r.length)]}function k(x,E){let k=w(),A=[...T.filter(e=>!k.maps.some(t=>t.id===e.id)),...k.maps],j=ie(x.lobbyDraft);j.customMapId&&!A.some(e=>e.id===j.customMapId)&&(j.customMapId=null,j.customPlayers=0);let M=null,N=null,oe=()=>Math.max(i(j.size).players,j.customMapId?j.customPlayers??0:0);function P(){let t=oe();for(;j.slots.length<t;){let e=j.slots.length;j.slots.push({type:`ai`,name:`${p(`common.ai`)} ${e+1}`,faction:`random`,color:D(j.slots,e),team:0,difficulty:`medium`})}for(;j.slots.length>t;)j.slots.pop();j.slots[0]&&(j.slots[0].type=`human`,j.slots[0].name=j.slots[0].name||e().playerName||p(`lobby.defaultCommander`),j.slots[0].color=j.slots[0].color||`azure`)}P();function F(){let e=E.querySelector(`#map-scale`);if(!e)return;let t=i(j.size).tiles;e.textContent=`${t} × ${t}`}function I(){return j.customMapId?A.find(e=>e.id===j.customMapId)??null:null}function L(){let e=E.querySelector(`#custom-map-note`);if(!e)return;let t=I();e.textContent=t?p(`lobby.customMapActive`,{name:t.name,players:t.players,faction:p(`factions.${t.faction}.name`),opponent:p(`factions.${t.opponent}.name`)}):A.length?p(`lobby.customMapHint`):p(`lobby.customMapEmpty`)}function R(){if(!j.customMapId&&!j.customPlayers)return;j.customMapId=null,j.customPlayers=0;let e=E.querySelector(`#custom-map-select`);e&&(e.value=``),x.lobbyDraft=j,L()}function se(t){j.customMapId=t.id,j.customPlayers=t.players,j.seed=t.seed,j.size=t.size,j.climate=t.climate,j.town=t.town,Z(),j.shuffleLayout=!1,j.archetype=t.archetype,P();let n=Math.max(2,t.players);for(let r=0;r<n;r++){let n=j.slots[r];n&&(n.type=r===0?`human`:`ai`,n.faction=r===0?t.faction:r===1?t.opponent:`random`,n.team=0,n.name=r===0?n.name||e().playerName||p(`lobby.defaultCommander`):n.name||`${p(`common.ai`)} ${r+1}`)}for(let e=n;e<j.slots.length;e++)j.slots[e].type=`closed`;let r=new Set;j.slots.forEach((e,t)=>{e.type!==`closed`&&((!e.color||r.has(e.color))&&(e.color=D(j.slots,t)),r.add(e.color))});let i=E.querySelector(`#size-select`);i&&(i.value=j.size);let a=E.querySelector(`#climate-select`);a&&(a.value=j.climate);let o=E.querySelector(`#seed-input`);o&&(o.value=String(j.seed)),V(),G(),F(),U(),x.lobbyDraft=j,L()}E.innerHTML=`
    <section class="screen lobby-screen">
      <header class="screen-header">
        <button class="back-btn" id="lobby-back">${n(`back`,15)} ${p(`common.back`)}</button>
        <div class="header-title">
          <p class="eyebrow">${p(`app.title`)}</p>
          <h1>${p(`lobby.title`)}</h1>
        </div>
        <div class="header-actions">
          <span class="chip">${n(`users`,13)} ${p(`lobby.aiCount`,{count:j.slots.filter(e=>e.type===`ai`).length})}</span>
          <span class="chip">${n(`map`,13)} ${p(`maps.sizes.${j.size}`)}</span>
        </div>
      </header>
      <div class="lobby-tabs">
        <button data-section="players" aria-pressed="true">${p(`lobby.slotsTitle`)}</button>
        <button data-section="map" aria-pressed="false">${p(`hud.map`)}</button>
        <button data-section="rules" aria-pressed="false">${p(`lobby.rulesTitle`)}</button>
      </div>
      <div class="lobby-layout" data-section="players">
        <section class="panel lobby-slots">
          <div class="panel-head">
            ${n(`users`,17)}
            <h2>${p(`lobby.slotsTitle`)}</h2>
            <span class="small muted" style="margin-left:auto;font-size:11px">${p(`lobby.slotsHint`)}</span>
          </div>
          <div class="slot-list" id="slot-list"></div>
          <div class="lobby-faction-preview" id="lobby-faction-preview"></div>
          <div class="slot-add">
            <button class="btn btn-ghost btn-sm" id="add-ai">${n(`plus`,13)} ${p(`lobby.addAi`)}</button>
          </div>
        </section>
        <aside class="lobby-side">
          <section class="panel map-panel">
            <div class="panel-head">${n(`map`,16)}<h2>${p(`lobby.mapTitle`)}</h2></div>
            <div class="panel-body" style="display:flex;flex-direction:column;gap:12px">
              <div class="map-preview">
                <canvas id="map-preview" width="360" height="360"></canvas>
                <div class="map-label" id="map-label"></div>
                <div class="map-scale" id="map-scale">${i(j.size).tiles} × ${i(j.size).tiles}</div>
              </div>
              <div class="map-grid" id="archetypes"></div>
              <div class="field custom-map-field">
                <label for="custom-map-select">${p(`lobby.customMap`)}</label>
                <select class="select" id="custom-map-select">
                  <option value="">${p(`lobby.customMapProcedural`)}</option>
                  ${A.map(e=>`<option value="${o(e.id)}" ${e.id===j.customMapId?`selected`:``}>${o(e.name)}</option>`).join(``)}
                </select>
                <p class="tiny muted custom-map-note" id="custom-map-note"></p>
              </div>
              <div class="field">
                <label for="town-select">${p(`maps.town`)}</label>
                <select class="select" id="town-select">
                  <option value="">${p(`maps.noTown`)}</option>
                  ${v.map(e=>`<option value="${e.id}">${p(e.nameKey)}</option>`).join(``)}
                </select>
              </div>
              <div class="field">
                <label>${p(`lobby.climate`)}</label>
                <select class="select" id="climate-select">
                  ${s.map(e=>`<option value="${e.id}" ${e.id===j.climate?`selected`:``}>${p(e.nameKey)}</option>`).join(``)}
                </select>
              </div>
              <div class="row" style="gap:10px;align-items:flex-end;flex-wrap:wrap">
                <div class="field" style="flex:1;min-width:120px">
                  <label>${p(`lobby.mapSize`)}</label>
                  <select class="select" id="size-select">
                    ${l.map(e=>`<option value="${e.id}" ${e.id===j.size?`selected`:``}>${p(`maps.sizes.${e.id}`)}</option>`).join(``)}
                  </select>
                </div>
                <div class="field" style="flex:1;min-width:130px">
                  <label>${p(`lobby.mapSeed`)}</label>
                  <div class="seed-row">
                    <input class="input" id="seed-input" type="number" value="${j.seed}" min="1" max="99999999">
                    <button class="icon-btn" id="seed-random" title="${p(`lobby.randomize`)}">${n(`refresh`,15)}</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section class="panel">
            <div class="panel-head">${n(`settings`,16)}<h2>${p(`lobby.rulesTitle`)}</h2></div>
            <div class="panel-body settings-block">
              <div class="field">
                <label>${p(`lobby.startingResources`)}</label>
                <div class="seg" data-rule="resources">
                  <button data-value="standard" class="${j.resources===`standard`?`is-active`:``}">${p(`maps.rules.standard`)}</button>
                  <button data-value="high" class="${j.resources===`high`?`is-active`:``}">${p(`maps.rules.high`)}</button>
                  <button data-value="deathmatch" class="${j.resources===`deathmatch`?`is-active`:``}">${p(`maps.rules.deathmatch`)}</button>
                </div>
              </div>
              <div class="field">
                <label>${p(`lobby.population`)}</label>
                <div class="seg" data-rule="popCap">
                  ${b.map(e=>`<button data-value="${e}" class="${j.popCap===e?`is-active`:``}">${e}</button>`).join(``)}
                </div>
              </div>
              <div class="field">
                <label>${p(`demolition.rule`)}</label>
                <div class="seg" data-rule="demolitionRefund">
                  ${_.map(e=>`<button data-value="${e}" class="${j.demolitionRefund===e?`is-active`:``}">${e}%</button>`).join(``)}
                </div>
              </div>
              <div class="field">
                <label>${p(`lobby.fog`)}</label>
                <div class="seg" data-rule="fog">
                  <button data-value="off" class="${j.fog===`off`?`is-active`:``}">${p(`maps.rules.fogOff`)}</button>
                  <button data-value="explored" class="${j.fog===`explored`?`is-active`:``}">${p(`maps.rules.fogExplored`)}</button>
                  <button data-value="on" class="${j.fog===`on`?`is-active`:``}">${p(`maps.rules.fogOn`)}</button>
                </div>
              </div>
              <div class="field">
                <label for="peace-treaty">${p(`matchRules.treaty`)}</label>
                <select class="select" id="peace-treaty">${ee(j.treatyMinutes)}</select>
              </div>
              <div class="field">
                <label>${p(`lobby.victory`)}</label>
                <div class="seg" data-rule="victory">
                  <button title="${p(`matchRules.annihilation`)}" data-value="annihilation" class="${j.victory===`annihilation`?`is-active`:``}">${p(`maps.rules.annihilation`)}</button>
                  <button data-value="townhall" class="${j.victory===`townhall`?`is-active`:``}">${p(`maps.rules.townHall`)}</button>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
      <footer class="lobby-footer">
        <div class="footer-note" id="lobby-footer-note">${n(`star`,14)} ${p(`lobby.readyHint`)}</div>
        <div class="footer-actions">
          <button class="btn btn-ghost" id="lobby-back-2">${p(`common.back`)}</button>
          <button class="btn btn-primary btn-lg" id="start-match">${n(`skirmish`,18)} ${p(`lobby.startMatch`)}</button>
        </div>
      </footer>
    </section>`;let z=h(`.lobby-tabs button`),B=f(`.lobby-layout`);for(let e of z)e.addEventListener(`click`,()=>{for(let t of z)t.setAttribute(`aria-pressed`,String(t===e));B.dataset.section=e.dataset.section,B.scrollTop=0});function V(){let e=f(`#archetypes`);e.innerHTML=d.map(e=>`<button class="map-choice ${j.archetype===e.id?`is-active`:``}" data-archetype="${e.id}">
        <strong>${p(e.nameKey)}</strong>
        <small>${p(e.descKey)}</small>
      </button>`).join(``),h(`[data-archetype]`,e).forEach(e=>{e.addEventListener(`click`,()=>{R(),j.shuffleLayout=!1,j.archetype=e.dataset.archetype??`riverlands`,t.click(),V(),K(),U()})})}function H(){let e=f(`#map-preview`),t=e.getContext(`2d`);if(!t)return;e.width=360,e.height=360;let n=S({seed:j.seed,size:i(j.size).tiles,archetype:j.archetype,climate:j.climate,blank:I()?.blank,town:j.town,strokes:I()?.strokes,scenery:I()?.scenery,factions:j.slots.filter(e=>e.type!==`closed`).map(e=>e.faction===`random`?`lichtleut`:e.faction),players:j.slots.filter(e=>e.type!==`closed`).length||2,nameIndex:0});t.imageSmoothingEnabled=!0,t.drawImage(C(n),0,0,e.width,e.height);for(let r=0;r<n.spawns.length;r++){let i=n.spawns[r],a=j.slots.filter(e=>e.type!==`closed`)[r],o=a?u(a.color).hex:`#d8c090`,s=i.tx/n.size*e.width,c=i.tz/n.size*e.height;t.strokeStyle=o,t.fillStyle=`rgba(6,9,8,0.8)`,t.lineWidth=2,t.beginPath(),t.arc(s,c,8,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle=o,t.font=`bold 9px Cinzel, serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(String(r+1),s,c+.5)}let r=p(`maps.names.${j.archetype}.0`),a=f(`#map-label`);a.textContent=`${r} · ${p(`maps.climates.${j.climate}.name`)} · ${p(`maps.archetypes.${j.archetype}.name`)}`}function U(){M!==null&&window.clearTimeout(M),M=window.setTimeout(()=>{H(),W()},220)}function W(){let e=h(`.header-actions .chip`);e[0]&&(e[0].innerHTML=`${n(`users`,13)} ${p(`lobby.aiCount`,{count:j.slots.filter(e=>e.type===`ai`).length})}`),e[1]&&(e[1].innerHTML=`${n(`map`,13)} ${p(`maps.sizes.${j.size}`)}`),x.lobbyDraft=j}function G(){P();let e=f(`#slot-list`);e.innerHTML=``,j.slots.forEach((t,i)=>{let a=document.createElement(`div`),s=t.faction===`random`?`random`:t.faction,c=u(t.color),l=i===0;a.className=`slot-row ${l?`is-local`:``} ${t.type===`closed`?`is-closed`:``} ${t.type===`ai`?`is-ai`:``}`,a.dataset.index=String(i),a.innerHTML=`
        <div class="slot-index">${i+1}</div>
        <div class="slot-crest">${s===`random`?n(`refresh`,24):r(s,48)}</div>
        <div class="slot-main">
          <div class="slot-name-row">
            ${l?`<input class="slot-name" data-name="${i}" value="${o(t.name)}" maxlength="20" aria-label="${p(`lobby.playerName`)}">`:`<span class="slot-name" style="padding-left:4px">${o(t.name)}</span>`}
            ${l?`<span class="slot-you">${p(`common.you`)}</span>`:``}
            ${t.type===`closed`?`<span class="chip">${p(`common.closed`)}</span>`:``}
          </div>
          <div class="slot-sub">
            <span class="faction-name">${O(t.faction)}</span>
            <span>·</span>
            <span>${t.team===0?p(`teams.ffa`):p(`teams.team`,{team:t.team})}</span>
            <span>·</span>
            <span>${t.type===`human`?p(`common.human`):t.type===`ai`?p(`common.bot`):p(`common.closed`)}</span>
          </div>
        </div>
        <div class="slot-controls">
          ${t.type===`closed`?`<button class="btn btn-ghost btn-sm" data-open="${i}">${p(`lobby.openSlot`)}</button>`:`
            <select class="select slot-faction" data-faction="${i}" aria-label="${p(`common.faction`)}">
              <option value="random" ${t.faction===`random`?`selected`:``}>${p(`common.random`)}</option>
              ${v.map(e=>`<option value="${e.id}" ${t.faction===e.id?`selected`:``}>${p(`factions.${e.id}.name`)}</option>`).join(``)}
            </select>
            <button class="color-btn" data-color="${i}" aria-label="${p(`common.color`)}"><span class="color-dot" style="background:${c.hex}"></span><span>${p(c.nameKey)}</span></button>
            <select class="select slot-team" data-team="${i}" aria-label="${p(`common.team`)}">
              <option value="0" ${t.team===0?`selected`:``}>${p(`teams.ffa`)}</option>
              ${[1,2,3,4].map(e=>`<option value="${e}" ${t.team===e?`selected`:``}>${p(`teams.team`,{team:e})}</option>`).join(``)}
            </select>
            ${t.type===`ai`?`<select class="select slot-diff" data-diff="${i}" aria-label="${p(`common.difficulty`)}">
              ${ne.map(e=>`<option value="${e}" ${t.difficulty===e?`selected`:``}>${p(`difficulty.${e}`)}</option>`).join(``)}
            </select>`:``}
            ${l?``:`<button class="icon-btn" data-close="${i}" title="${p(`lobby.closeSlot`)}">${n(`close`,13)}</button>`}
            `}
        </div>`,e.appendChild(a)}),h(`.slot-name[data-name]`,e).forEach(e=>{e.addEventListener(`change`,()=>{j.slots[0].name=e.value.trim()||p(`lobby.defaultCommander`),x.lobbyDraft=j})}),h(`[data-faction]`,e).forEach(e=>{e.addEventListener(`change`,()=>{let n=Number(e.dataset.faction);j.slots[n].faction=e.value,t.click(),G(),x.lobbyDraft=j})}),h(`[data-team]`,e).forEach(e=>{e.addEventListener(`change`,()=>{let n=Number(e.dataset.team);j.slots[n].team=Number(e.value),t.click(),G()})}),h(`[data-diff]`,e).forEach(e=>{e.addEventListener(`change`,()=>{j.slots[Number(e.dataset.diff)].difficulty=e.value,t.click()})}),K(),le(),h(`[data-type]`,e).forEach(e=>{e.addEventListener(`change`,()=>{let t=Number(e.dataset.type);j.slots[t].type=e.value,j.slots[t].type===`ai`&&j.slots[t].color===`azure`&&(j.slots[t].color=D(j.slots,t)),G(),W()})}),h(`[data-close]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let n=Number(e.dataset.close);j.slots[n].type=`closed`,t.click(),G(),W(),U()})}),h(`[data-open]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let n=Number(e.dataset.open);j.slots[n].type=`ai`,j.slots[n].color=D(j.slots,n),t.click(),G(),W(),U()})}),h(`[data-color]`,e).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),q(Number(e.dataset.color),e)})}),h(`#add-ai`,E)[0]?.toggleAttribute(`disabled`,j.slots.every(e=>e.type!==`closed`)),W()}function K(){let e=document.getElementById(`lobby-faction-preview`);if(!e)return;let{faction:t}=j.slots[0];e.innerHTML=`
      <div class="lfp-crest">${t===`random`?n(`refresh`,36):r(t,64)}</div>
      <div class="lfp-copy">
        <span class="eyebrow">${p(`common.faction`)}</span>
        <h3>${O(t)}</h3>
        ${t===`random`?``:`<p class="lfp-overview">${o(p(`factions.${t}.overview`))}</p>`}
        <div class="row wrap" style="gap:5px">
          ${t===`random`?``:`<span class="chip">${n(`users`,11)} ${y(t).filter(e=>!e.isHero).length} ${p(`codex.roster`)}</span>`}
          <span class="chip">${n(`map`,11)} ${p(`maps.archetypes.${j.archetype}.name`)}</span>
        </div>
        <div class="lfp-rules">
          <span><b>${p(`lobby.victory`)}</b>${p(`maps.rules.${j.victory===`townhall`?`townHall`:`annihilation`}`)}</span>
          ${j.treatyMinutes?`<span><b>${p(`matchRules.treaty`)}</b>${te(j.treatyMinutes)}</span>`:``}
          <span><b>${p(`lobby.startingResources`)}</b>${p(`maps.rules.${j.resources}`)}</span>
          <span><b>${p(`lobby.fog`)}</b>${p(`maps.rules.${j.fog===`off`?`fogOff`:j.fog===`on`?`fogOn`:`fogExplored`}`)}</span>
          <span><b>${p(`lobby.population`)}</b>${j.popCap}</span>
          <span><b>${p(`demolition.rule`)}</b>${j.demolitionRefund}%</span>
        </div>
      </div>`}function q(e,n){J();let r=new Set(j.slots.filter((t,n)=>n!==e&&t.type!==`closed`).map(e=>e.color)),i=document.createElement(`div`);i.className=`color-popover`,i.innerHTML=c.map(t=>`<button class="color-swatch ${j.slots[e].color===t.id?`is-active`:``}" data-pick="${t.id}" style="background:${t.hex}" ${r.has(t.id)?`disabled`:``} title="${p(t.nameKey)}"></button>`).join(``),document.body.appendChild(i);let a=n.getBoundingClientRect();i.style.left=`${Math.min(window.innerWidth-250,a.left)}px`,i.style.top=`${Math.min(window.innerHeight-150,a.bottom+4)}px`,i.querySelectorAll(`[data-pick]`).forEach(n=>{n.addEventListener(`click`,r=>{r.stopPropagation();let i=n.dataset.pick;i&&(j.slots[e].color=i,t.click(),J(),G(),U())})}),N=i}function J(){N?.remove(),N=null}let Y=()=>J();document.addEventListener(`click`,Y),V(),G(),H(),F(),L(),k.dropped>0&&m(p(`common.info`),p(`editor.droppedRecords`,{count:k.dropped}),`info`,`close`,5200);let X=f(`#peace-treaty`);X.addEventListener(`change`,()=>{j.treatyMinutes=Number(X.value),x.lobbyDraft=j,K()}),h(`[data-rule]`).forEach(e=>{let n=e.dataset.rule;e.querySelectorAll(`[data-value]`).forEach(r=>{r.setAttribute(`aria-pressed`,String(r.classList.contains(`is-active`))),r.addEventListener(`click`,()=>{t.click(),n===`resources`?j.resources=r.dataset.value:n===`popCap`?j.popCap=Number(r.dataset.value):n===`demolitionRefund`?j.demolitionRefund=g(Number(r.dataset.value)):n===`fog`?j.fog=r.dataset.value:n===`victory`&&(j.victory=r.dataset.value),e.querySelectorAll(`button`).forEach(e=>{e.classList.toggle(`is-active`,e===r),e.setAttribute(`aria-pressed`,String(e===r))}),K(),x.lobbyDraft=j})})}),f(`#custom-map-select`).addEventListener(`change`,e=>{let n=A.find(t=>t.id===e.target.value);t.click(),n?se(n):(R(),P(),G(),U())});function Z(){let e=f(`#town-select`);e.disabled=re(j.climate),e.disabled&&(j.town=void 0),e.value=j.town??``}Z(),f(`#town-select`).addEventListener(`change`,e=>{R(),j.town=e.target.value||void 0,x.lobbyDraft=j,U()}),f(`#climate-select`).addEventListener(`change`,e=>{R(),j.climate=e.target.value,Z(),x.lobbyDraft=j,t.click(),U()}),f(`#size-select`).addEventListener(`change`,e=>{R(),j.size=e.target.value,P(),t.click(),G(),F(),U()});let Q=f(`#seed-input`);Q.addEventListener(`change`,()=>{R();let e=Number(Q.value);!Number.isFinite(e)||e<=0?(m(p(`common.info`),p(`lobby.seedInvalid`),`danger`,`close`),Q.value=String(j.seed)):(j.seed=Math.min(99999999,Math.max(1,Math.floor(e))),Q.value=String(j.seed),x.lobbyDraft=j,U())}),f(`#seed-random`).addEventListener(`click`,()=>{if(R(),j.seed=a(),j.shuffleLayout){let e=d.filter(e=>e.id!==j.archetype);j.archetype=e[j.seed%e.length].id,V(),K()}Q.value=String(j.seed),x.lobbyDraft=j,t.click(),U()}),f(`#add-ai`).addEventListener(`click`,()=>{let e=j.slots.findIndex(e=>e.type===`closed`);e<0||(j.slots[e].type=`ai`,j.slots[e].color=D(j.slots,e),t.click(),G(),U())});let $=()=>{x.lobbyDraft=j,x.navigate(`menu`)};f(`#lobby-back`).addEventListener(`click`,$),f(`#lobby-back-2`).addEventListener(`click`,$);function ce(){let e=j.slots.map((e,t)=>({s:e,i:t})).filter(({s:e})=>e.type!==`closed`);return new Set(e.map(({s:e,i:t})=>e.team===0?100+t:e.team)).size}function le(){let e=E.querySelector(`#lobby-footer-note`),t=j.slots.filter(e=>e.type!==`closed`).length,r=ce();e&&(t<2?(e.innerHTML=`${n(`star`,14)} ${p(`lobby.startHint`)}`,e.style.color=`var(--danger, #e07a68)`):r<2?(e.innerHTML=`${n(`star`,14)} ${p(`lobby.teamHint`)}`,e.style.color=`var(--danger, #e07a68)`):(e.innerHTML=`${n(`check`,14)} ${p(`lobby.readyHint`)}`,e.style.color=`var(--muted)`));let i=E.querySelector(`#start-match`);i&&(i.disabled=t<2||r<2)}return f(`#start-match`).addEventListener(`click`,()=>{P();let e=j.slots.map((e,t)=>({s:e,i:t})).filter(({s:e})=>e.type!==`closed`);if(e.length<2){m(p(`common.info`),p(`lobby.startHint`),`danger`,`skirmish`);return}if(new Set(e.map(({s:e,i:t})=>e.team===0?100+t:e.team)).size<2){m(p(`common.info`),p(`lobby.teamHint`),`danger`,`skirmish`);return}let t=new Set;for(let{s:n}of e){if(t.has(n.color)){m(p(`common.color`),p(`lobby.colorTaken`),`danger`,`shield`);return}t.add(n.color)}let n=e.map(({s:t,i:n})=>{let i=ae(t,n,j.seed),a=t.team===0?100+n:t.team;return{id:r(e,n),name:t.type===`human`?t.name:t.name||p(`common.ai`),faction:i,color:t.color,team:a,isAI:t.type===`ai`,difficulty:t.difficulty}});function r(e,t){return e.findIndex(e=>e.i===t)}let a={seed:j.seed,archetype:j.archetype,climate:j.climate,blank:I()?.blank,town:j.town,strokes:I()?.strokes,scenery:I()?.scenery,castleLimit:I()?.castleLimit,opening:I()?.opening,openingTarget:I()?.openingTarget,mapTitle:I()?.name,mapSize:i(j.size).tiles,mapSizeId:j.size,players:n,fog:j.fog,startingResources:j.resources,populationCap:j.popCap,demolitionRefund:j.demolitionRefund,treatyMinutes:j.treatyMinutes,victory:j.victory};x.lobbyDraft=j;let o=f(`#start-match`);o.disabled=!0,x.startMatch(a,`skirmish`).finally(()=>{o.disabled=!1})}),()=>{M!==null&&window.clearTimeout(M),document.removeEventListener(`click`,Y),J(),x.lobbyDraft=j}}export{k as mountLobby};
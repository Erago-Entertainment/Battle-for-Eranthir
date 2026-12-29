import{A as e,E as t,U as n,V as r,a as i,b as a,br as o,m as s,n as c,o as l,r as u,s as d,t as f,v as p,x as m,y as h}from"./index-C_Oct8XD.js";import{n as ee,t as te}from"./treaty-CQuBxU7Q.js";import{n as g,t as _}from"./demolition-BAyV_Iqu.js";import{r as v,u as y}from"./factions-DjhXzT2N.js";import{a as ne,c as b}from"./types-Cpkhql5d.js";import{t as x}from"./types-C1JTozoN.js";import{g as S,i as C}from"./mapgen-D0MXCFco.js";import{n as w}from"./minimap-BgCeNU5v.js";import{s as re,t as ie}from"./atlasMaps-Rbaby6DM.js";function T(){let t=o(`common.ai`),n=[{type:`human`,name:e().playerName||o(`lobby.defaultCommander`),faction:`lichtleut`,color:`azure`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 2`,faction:`random`,color:`crimson`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 3`,faction:`random`,color:`emerald`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 4`,faction:`random`,color:`gold`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 5`,faction:`random`,color:`violet`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 6`,faction:`random`,color:`teal`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 7`,faction:`random`,color:`orange`,team:0,difficulty:`medium`},{type:`ai`,name:`${t} 8`,faction:`random`,color:`silver`,team:0,difficulty:`medium`}],r=a();return{slots:n,archetype:f[r%f.length].id,shuffleLayout:!0,climate:`temperate`,size:`small`,seed:r,resources:`standard`,popCap:b,demolitionRefund:g(),fog:`explored`,treatyMinutes:0,victory:`annihilation`,customMapId:null,customPlayers:0}}function ae(e){if(!e||typeof e!=`object`)return T();let t=e;return!Array.isArray(t.slots)||t.slots.length<2?T():{...T(),...t,slots:t.slots.map(e=>({...e}))}}function E(e,t){let n=new Set(e.map((e,n)=>n===t||e.type===`closed`?null:e.color).filter(Boolean));return l.find(e=>!n.has(e.id))?.id??l[0].id}function D(e){return o(e===`random`?`common.random`:`factions.${e}.name`)}function O(e,t,n){if(e.faction!==`random`)return e.faction;let r=v.map(e=>e.id),i=Math.abs(Math.sin(n*1e-4+t*12.9898)*43758.5453)%1;return r[Math.floor(i*r.length)]}function k(b,T){let k=re(),A=[...ie.filter(e=>!k.maps.some(t=>t.id===e.id)),...k.maps],j=ae(b.lobbyDraft);j.customMapId&&!A.some(e=>e.id===j.customMapId)&&(j.customMapId=null,j.customPlayers=0);let M=null,N=null,P=()=>Math.max(i(j.size).players,j.customMapId?j.customPlayers??0:0);function F(){let t=P();for(;j.slots.length<t;){let e=j.slots.length;j.slots.push({type:`ai`,name:`${o(`common.ai`)} ${e+1}`,faction:`random`,color:E(j.slots,e),team:0,difficulty:`medium`})}for(;j.slots.length>t;)j.slots.pop();j.slots[0]&&(j.slots[0].type=`human`,j.slots[0].name=j.slots[0].name||e().playerName||o(`lobby.defaultCommander`),j.slots[0].color=j.slots[0].color||`azure`)}F();function I(){let e=T.querySelector(`#map-scale`);if(!e)return;let t=i(j.size).tiles;e.textContent=`${t} × ${t}`}function L(){return j.customMapId?A.find(e=>e.id===j.customMapId)??null:null}function R(){let e=T.querySelector(`#custom-map-note`);if(!e)return;let t=L();e.textContent=t?o(`lobby.customMapActive`,{name:t.name,players:t.players,faction:o(`factions.${t.faction}.name`),opponent:o(`factions.${t.opponent}.name`)}):A.length?o(`lobby.customMapHint`):o(`lobby.customMapEmpty`)}function z(){if(!j.customMapId&&!j.customPlayers)return;j.customMapId=null,j.customPlayers=0;let e=T.querySelector(`#custom-map-select`);e&&(e.value=``),b.lobbyDraft=j,R()}function oe(t){j.customMapId=t.id,j.customPlayers=t.players,j.seed=t.seed,j.size=t.size,j.climate=t.climate,j.town=t.town,Z(),j.shuffleLayout=!1,j.archetype=t.archetype,F();let n=Math.max(2,t.players);for(let r=0;r<n;r++){let n=j.slots[r];n&&(n.type=r===0?`human`:`ai`,n.faction=r===0?t.faction:r===1?t.opponent:`random`,n.team=0,n.name=r===0?n.name||e().playerName||o(`lobby.defaultCommander`):n.name||`${o(`common.ai`)} ${r+1}`)}for(let e=n;e<j.slots.length;e++)j.slots[e].type=`closed`;let r=new Set;j.slots.forEach((e,t)=>{e.type!==`closed`&&((!e.color||r.has(e.color))&&(e.color=E(j.slots,t)),r.add(e.color))});let i=T.querySelector(`#size-select`);i&&(i.value=j.size);let a=T.querySelector(`#climate-select`);a&&(a.value=j.climate);let s=T.querySelector(`#seed-input`);s&&(s.value=String(j.seed)),H(),K(),I(),W(),b.lobbyDraft=j,R()}T.innerHTML=`
    <section class="screen lobby-screen">
      <header class="screen-header">
        <button class="back-btn" id="lobby-back">${n(`back`,15)} ${o(`common.back`)}</button>
        <div class="header-title">
          <p class="eyebrow">${o(`app.title`)}</p>
          <h1>${o(`lobby.title`)}</h1>
        </div>
        <div class="header-actions">
          <span class="chip">${n(`users`,13)} ${o(`lobby.aiCount`,{count:j.slots.filter(e=>e.type===`ai`).length})}</span>
          <span class="chip">${n(`map`,13)} ${o(`maps.sizes.${j.size}`)}</span>
        </div>
      </header>
      <div class="lobby-tabs">
        <button data-section="players" aria-pressed="true">${o(`lobby.slotsTitle`)}</button>
        <button data-section="map" aria-pressed="false">${o(`hud.map`)}</button>
        <button data-section="rules" aria-pressed="false">${o(`lobby.rulesTitle`)}</button>
      </div>
      <div class="lobby-layout" data-section="players">
        <section class="panel lobby-slots">
          <div class="panel-head">
            ${n(`users`,17)}
            <h2>${o(`lobby.slotsTitle`)}</h2>
            <span class="small muted" style="margin-left:auto;font-size:11px">${o(`lobby.slotsHint`)}</span>
          </div>
          <div class="slot-list" id="slot-list"></div>
          <div class="lobby-faction-preview" id="lobby-faction-preview"></div>
          <div class="slot-add">
            <button class="btn btn-ghost btn-sm" id="add-ai">${n(`plus`,13)} ${o(`lobby.addAi`)}</button>
          </div>
        </section>
        <aside class="lobby-side">
          <section class="panel map-panel">
            <div class="panel-head">${n(`map`,16)}<h2>${o(`lobby.mapTitle`)}</h2></div>
            <div class="panel-body" style="display:flex;flex-direction:column;gap:12px">
              <div class="map-preview">
                <canvas id="map-preview" width="360" height="360"></canvas>
                <div class="map-label" id="map-label"></div>
                <div class="map-scale" id="map-scale">${i(j.size).tiles} × ${i(j.size).tiles}</div>
              </div>
              <div class="map-grid" id="archetypes"></div>
              <div class="field custom-map-field">
                <label for="custom-map-select">${o(`lobby.customMap`)}</label>
                <select class="select" id="custom-map-select">
                  <option value="">${o(`lobby.customMapProcedural`)}</option>
                  ${A.map(e=>`<option value="${s(e.id)}" ${e.id===j.customMapId?`selected`:``}>${s(e.name)}</option>`).join(``)}
                </select>
                <p class="tiny muted custom-map-note" id="custom-map-note"></p>
              </div>
              <div class="field">
                <label for="town-select">${o(`maps.town`)}</label>
                <select class="select" id="town-select">
                  <option value="">${o(`maps.noTown`)}</option>
                  ${v.map(e=>`<option value="${e.id}">${o(e.nameKey)}</option>`).join(``)}
                </select>
              </div>
              <div class="field">
                <label>${o(`lobby.climate`)}</label>
                <select class="select" id="climate-select">
                  ${c.map(e=>`<option value="${e.id}" ${e.id===j.climate?`selected`:``}>${o(e.nameKey)}</option>`).join(``)}
                </select>
              </div>
              <div class="row" style="gap:10px;align-items:flex-end;flex-wrap:wrap">
                <div class="field" style="flex:1;min-width:120px">
                  <label>${o(`lobby.mapSize`)}</label>
                  <select class="select" id="size-select">
                    ${u.map(e=>`<option value="${e.id}" ${e.id===j.size?`selected`:``}>${o(`maps.sizes.${e.id}`)}</option>`).join(``)}
                  </select>
                </div>
                <div class="field" style="flex:1;min-width:130px">
                  <label>${o(`lobby.mapSeed`)}</label>
                  <div class="seed-row">
                    <input class="input" id="seed-input" type="number" value="${j.seed}" min="1" max="99999999">
                    <button class="icon-btn" id="seed-random" title="${o(`lobby.randomize`)}">${n(`refresh`,15)}</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section class="panel">
            <div class="panel-head">${n(`settings`,16)}<h2>${o(`lobby.rulesTitle`)}</h2></div>
            <div class="panel-body settings-block">
              <div class="field">
                <label>${o(`lobby.startingResources`)}</label>
                <div class="seg" data-rule="resources">
                  <button data-value="standard" class="${j.resources===`standard`?`is-active`:``}">${o(`maps.rules.standard`)}</button>
                  <button data-value="high" class="${j.resources===`high`?`is-active`:``}">${o(`maps.rules.high`)}</button>
                  <button data-value="deathmatch" class="${j.resources===`deathmatch`?`is-active`:``}">${o(`maps.rules.deathmatch`)}</button>
                </div>
              </div>
              <div class="field">
                <label>${o(`lobby.population`)}</label>
                <div class="seg" data-rule="popCap">
                  ${ne.map(e=>`<button data-value="${e}" class="${j.popCap===e?`is-active`:``}">${e}</button>`).join(``)}
                </div>
              </div>
              <div class="field">
                <label>${o(`demolition.rule`)}</label>
                <div class="seg" data-rule="demolitionRefund">
                  ${_.map(e=>`<button data-value="${e}" class="${j.demolitionRefund===e?`is-active`:``}">${e}%</button>`).join(``)}
                </div>
              </div>
              <div class="field">
                <label>${o(`lobby.fog`)}</label>
                <div class="seg" data-rule="fog">
                  <button data-value="off" class="${j.fog===`off`?`is-active`:``}">${o(`maps.rules.fogOff`)}</button>
                  <button data-value="explored" class="${j.fog===`explored`?`is-active`:``}">${o(`maps.rules.fogExplored`)}</button>
                  <button data-value="on" class="${j.fog===`on`?`is-active`:``}">${o(`maps.rules.fogOn`)}</button>
                </div>
              </div>
              <div class="field">
                <label for="peace-treaty">${o(`matchRules.treaty`)}</label>
                <select class="select" id="peace-treaty">${ee(j.treatyMinutes)}</select>
              </div>
              <div class="field">
                <label>${o(`lobby.victory`)}</label>
                <div class="seg" data-rule="victory">
                  <button title="${o(`matchRules.annihilation`)}" data-value="annihilation" class="${j.victory===`annihilation`?`is-active`:``}">${o(`maps.rules.annihilation`)}</button>
                  <button data-value="townhall" class="${j.victory===`townhall`?`is-active`:``}">${o(`maps.rules.townHall`)}</button>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
      <footer class="lobby-footer">
        <div class="footer-note" id="lobby-footer-note">${n(`star`,14)} ${o(`lobby.readyHint`)}</div>
        <div class="footer-actions">
          <button class="btn btn-ghost" id="lobby-back-2">${o(`common.back`)}</button>
          <button class="btn btn-primary btn-lg" id="start-match">${n(`skirmish`,18)} ${o(`lobby.startMatch`)}</button>
        </div>
      </footer>
    </section>`;let B=h(`.lobby-tabs button`),V=p(`.lobby-layout`);for(let e of B)e.addEventListener(`click`,()=>{for(let t of B)t.setAttribute(`aria-pressed`,String(t===e));V.dataset.section=e.dataset.section,V.scrollTop=0});function H(){let e=p(`#archetypes`);e.innerHTML=f.map(e=>`<button class="map-choice ${j.archetype===e.id?`is-active`:``}" data-archetype="${e.id}">
        <strong>${o(e.nameKey)}</strong>
        <small>${o(e.descKey)}</small>
      </button>`).join(``),h(`[data-archetype]`,e).forEach(e=>{e.addEventListener(`click`,()=>{z(),j.shuffleLayout=!1,j.archetype=e.dataset.archetype??`riverlands`,t.click(),H(),q(),W()})})}function U(){let e=p(`#map-preview`),t=e.getContext(`2d`);if(!t)return;e.width=360,e.height=360;let n=C({seed:j.seed,size:i(j.size).tiles,archetype:j.archetype,climate:j.climate,blank:L()?.blank,town:j.town,strokes:L()?.strokes,scenery:L()?.scenery,factions:j.slots.filter(e=>e.type!==`closed`).map(e=>e.faction===`random`?`lichtleut`:e.faction),players:j.slots.filter(e=>e.type!==`closed`).length||2,nameIndex:0});t.imageSmoothingEnabled=!0,t.drawImage(w(n),0,0,e.width,e.height);for(let r=0;r<n.spawns.length;r++){let i=n.spawns[r],a=j.slots.filter(e=>e.type!==`closed`)[r],o=a?d(a.color).hex:`#d8c090`,s=i.tx/n.size*e.width,c=i.tz/n.size*e.height;t.strokeStyle=o,t.fillStyle=`rgba(6,9,8,0.8)`,t.lineWidth=2,t.beginPath(),t.arc(s,c,8,0,Math.PI*2),t.fill(),t.stroke(),t.fillStyle=o,t.font=`bold 9px Cinzel, serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(String(r+1),s,c+.5)}let r=o(`maps.names.${j.archetype}.0`),a=p(`#map-label`);a.textContent=`${r} · ${o(`maps.climates.${j.climate}.name`)} · ${o(`maps.archetypes.${j.archetype}.name`)}`}function W(){M!==null&&window.clearTimeout(M),M=window.setTimeout(()=>{U(),G()},220)}function G(){let e=h(`.header-actions .chip`);e[0]&&(e[0].innerHTML=`${n(`users`,13)} ${o(`lobby.aiCount`,{count:j.slots.filter(e=>e.type===`ai`).length})}`),e[1]&&(e[1].innerHTML=`${n(`map`,13)} ${o(`maps.sizes.${j.size}`)}`),b.lobbyDraft=j}function K(){F();let e=p(`#slot-list`);e.innerHTML=``,j.slots.forEach((t,i)=>{let a=document.createElement(`div`),c=t.faction===`random`?`random`:t.faction,l=d(t.color),u=i===0;a.className=`slot-row ${u?`is-local`:``} ${t.type===`closed`?`is-closed`:``} ${t.type===`ai`?`is-ai`:``}`,a.dataset.index=String(i),a.innerHTML=`
        <div class="slot-index">${i+1}</div>
        <div class="slot-crest">${c===`random`?n(`refresh`,24):r(c,48)}</div>
        <div class="slot-main">
          <div class="slot-name-row">
            ${u?`<input class="slot-name" data-name="${i}" value="${s(t.name)}" maxlength="20" aria-label="${o(`lobby.playerName`)}">`:`<span class="slot-name" style="padding-left:4px">${s(t.name)}</span>`}
            ${u?`<span class="slot-you">${o(`common.you`)}</span>`:``}
            ${t.type===`closed`?`<span class="chip">${o(`common.closed`)}</span>`:``}
          </div>
          <div class="slot-sub">
            <span class="faction-name">${D(t.faction)}</span>
            <span>·</span>
            <span>${t.team===0?o(`teams.ffa`):o(`teams.team`,{team:t.team})}</span>
            <span>·</span>
            <span>${t.type===`human`?o(`common.human`):t.type===`ai`?o(`common.bot`):o(`common.closed`)}</span>
          </div>
        </div>
        <div class="slot-controls">
          ${t.type===`closed`?`<button class="btn btn-ghost btn-sm" data-open="${i}">${o(`lobby.openSlot`)}</button>`:`
            <select class="select slot-faction" data-faction="${i}" aria-label="${o(`common.faction`)}">
              <option value="random" ${t.faction===`random`?`selected`:``}>${o(`common.random`)}</option>
              ${v.map(e=>`<option value="${e.id}" ${t.faction===e.id?`selected`:``}>${o(`factions.${e.id}.name`)}</option>`).join(``)}
            </select>
            <button class="color-btn" data-color="${i}" aria-label="${o(`common.color`)}"><span class="color-dot" style="background:${l.hex}"></span><span>${o(l.nameKey)}</span></button>
            <select class="select slot-team" data-team="${i}" aria-label="${o(`common.team`)}">
              <option value="0" ${t.team===0?`selected`:``}>${o(`teams.ffa`)}</option>
              ${[1,2,3,4].map(e=>`<option value="${e}" ${t.team===e?`selected`:``}>${o(`teams.team`,{team:e})}</option>`).join(``)}
            </select>
            ${t.type===`ai`?`<select class="select slot-diff" data-diff="${i}" aria-label="${o(`common.difficulty`)}">
              ${x.map(e=>`<option value="${e}" ${t.difficulty===e?`selected`:``}>${o(`difficulty.${e}`)}</option>`).join(``)}
            </select>`:``}
            ${u?``:`<button class="icon-btn" data-close="${i}" title="${o(`lobby.closeSlot`)}">${n(`close`,13)}</button>`}
            `}
        </div>`,e.appendChild(a)}),h(`.slot-name[data-name]`,e).forEach(e=>{e.addEventListener(`change`,()=>{j.slots[0].name=e.value.trim()||o(`lobby.defaultCommander`),b.lobbyDraft=j})}),h(`[data-faction]`,e).forEach(e=>{e.addEventListener(`change`,()=>{let n=Number(e.dataset.faction);j.slots[n].faction=e.value,t.click(),K(),b.lobbyDraft=j})}),h(`[data-team]`,e).forEach(e=>{e.addEventListener(`change`,()=>{let n=Number(e.dataset.team);j.slots[n].team=Number(e.value),t.click(),K()})}),h(`[data-diff]`,e).forEach(e=>{e.addEventListener(`change`,()=>{j.slots[Number(e.dataset.diff)].difficulty=e.value,t.click()})}),q(),le(),h(`[data-type]`,e).forEach(e=>{e.addEventListener(`change`,()=>{let t=Number(e.dataset.type);j.slots[t].type=e.value,j.slots[t].type===`ai`&&j.slots[t].color===`azure`&&(j.slots[t].color=E(j.slots,t)),K(),G()})}),h(`[data-close]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let n=Number(e.dataset.close);j.slots[n].type=`closed`,t.click(),K(),G(),W()})}),h(`[data-open]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let n=Number(e.dataset.open);j.slots[n].type=`ai`,j.slots[n].color=E(j.slots,n),t.click(),K(),G(),W()})}),h(`[data-color]`,e).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),se(Number(e.dataset.color),e)})}),h(`#add-ai`,T)[0]?.toggleAttribute(`disabled`,j.slots.every(e=>e.type!==`closed`)),G()}function q(){let e=document.getElementById(`lobby-faction-preview`);if(!e)return;let{faction:t}=j.slots[0];e.innerHTML=`
      <div class="lfp-crest">${t===`random`?n(`refresh`,36):r(t,64)}</div>
      <div class="lfp-copy">
        <span class="eyebrow">${o(`common.faction`)}</span>
        <h3>${D(t)}</h3>
        ${t===`random`?``:`<p class="lfp-overview">${s(o(`factions.${t}.overview`))}</p>`}
        <div class="row wrap" style="gap:5px">
          ${t===`random`?``:`<span class="chip">${n(`users`,11)} ${y(t).filter(e=>!e.isHero).length} ${o(`codex.roster`)}</span>`}
          <span class="chip">${n(`map`,11)} ${o(`maps.archetypes.${j.archetype}.name`)}</span>
        </div>
        <div class="lfp-rules">
          <span><b>${o(`lobby.victory`)}</b>${o(`maps.rules.${j.victory===`townhall`?`townHall`:`annihilation`}`)}</span>
          ${j.treatyMinutes?`<span><b>${o(`matchRules.treaty`)}</b>${te(j.treatyMinutes)}</span>`:``}
          <span><b>${o(`lobby.startingResources`)}</b>${o(`maps.rules.${j.resources}`)}</span>
          <span><b>${o(`lobby.fog`)}</b>${o(`maps.rules.${j.fog===`off`?`fogOff`:j.fog===`on`?`fogOn`:`fogExplored`}`)}</span>
          <span><b>${o(`lobby.population`)}</b>${j.popCap}</span>
          <span><b>${o(`demolition.rule`)}</b>${j.demolitionRefund}%</span>
        </div>
      </div>`}function se(e,n){J();let r=new Set(j.slots.filter((t,n)=>n!==e&&t.type!==`closed`).map(e=>e.color)),i=document.createElement(`div`);i.className=`color-popover`,i.innerHTML=l.map(t=>`<button class="color-swatch ${j.slots[e].color===t.id?`is-active`:``}" data-pick="${t.id}" style="background:${t.hex}" ${r.has(t.id)?`disabled`:``} title="${o(t.nameKey)}"></button>`).join(``),document.body.appendChild(i);let a=n.getBoundingClientRect();i.style.left=`${Math.min(window.innerWidth-250,a.left)}px`,i.style.top=`${Math.min(window.innerHeight-150,a.bottom+4)}px`,i.querySelectorAll(`[data-pick]`).forEach(n=>{n.addEventListener(`click`,r=>{r.stopPropagation();let i=n.dataset.pick;i&&(j.slots[e].color=i,t.click(),J(),K(),W())})}),N=i}function J(){N?.remove(),N=null}let Y=()=>J();document.addEventListener(`click`,Y),H(),K(),U(),I(),R(),k.dropped>0&&m(o(`common.info`),o(`editor.droppedRecords`,{count:k.dropped}),`info`,`close`,5200);let X=p(`#peace-treaty`);X.addEventListener(`change`,()=>{j.treatyMinutes=Number(X.value),b.lobbyDraft=j,q()}),h(`[data-rule]`).forEach(e=>{let n=e.dataset.rule;e.querySelectorAll(`[data-value]`).forEach(r=>{r.setAttribute(`aria-pressed`,String(r.classList.contains(`is-active`))),r.addEventListener(`click`,()=>{t.click(),n===`resources`?j.resources=r.dataset.value:n===`popCap`?j.popCap=Number(r.dataset.value):n===`demolitionRefund`?j.demolitionRefund=g(Number(r.dataset.value)):n===`fog`?j.fog=r.dataset.value:n===`victory`&&(j.victory=r.dataset.value),e.querySelectorAll(`button`).forEach(e=>{e.classList.toggle(`is-active`,e===r),e.setAttribute(`aria-pressed`,String(e===r))}),q(),b.lobbyDraft=j})})}),p(`#custom-map-select`).addEventListener(`change`,e=>{let n=A.find(t=>t.id===e.target.value);t.click(),n?oe(n):(z(),F(),K(),W())});function Z(){let e=p(`#town-select`);e.disabled=S(j.climate),e.disabled&&(j.town=void 0),e.value=j.town??``}Z(),p(`#town-select`).addEventListener(`change`,e=>{z(),j.town=e.target.value||void 0,b.lobbyDraft=j,W()}),p(`#climate-select`).addEventListener(`change`,e=>{z(),j.climate=e.target.value,Z(),b.lobbyDraft=j,t.click(),W()}),p(`#size-select`).addEventListener(`change`,e=>{z(),j.size=e.target.value,F(),t.click(),K(),I(),W()});let Q=p(`#seed-input`);Q.addEventListener(`change`,()=>{z();let e=Number(Q.value);!Number.isFinite(e)||e<=0?(m(o(`common.info`),o(`lobby.seedInvalid`),`danger`,`close`),Q.value=String(j.seed)):(j.seed=Math.min(99999999,Math.max(1,Math.floor(e))),Q.value=String(j.seed),b.lobbyDraft=j,W())}),p(`#seed-random`).addEventListener(`click`,()=>{if(z(),j.seed=a(),j.shuffleLayout){let e=f.filter(e=>e.id!==j.archetype);j.archetype=e[j.seed%e.length].id,H(),q()}Q.value=String(j.seed),b.lobbyDraft=j,t.click(),W()}),p(`#add-ai`).addEventListener(`click`,()=>{let e=j.slots.findIndex(e=>e.type===`closed`);e<0||(j.slots[e].type=`ai`,j.slots[e].color=E(j.slots,e),t.click(),K(),W())});let $=()=>{b.lobbyDraft=j,b.navigate(`menu`)};p(`#lobby-back`).addEventListener(`click`,$),p(`#lobby-back-2`).addEventListener(`click`,$);function ce(){let e=j.slots.map((e,t)=>({s:e,i:t})).filter(({s:e})=>e.type!==`closed`);return new Set(e.map(({s:e,i:t})=>e.team===0?100+t:e.team)).size}function le(){let e=T.querySelector(`#lobby-footer-note`),t=j.slots.filter(e=>e.type!==`closed`).length,r=ce();e&&(t<2?(e.innerHTML=`${n(`star`,14)} ${o(`lobby.startHint`)}`,e.style.color=`var(--danger, #e07a68)`):r<2?(e.innerHTML=`${n(`star`,14)} ${o(`lobby.teamHint`)}`,e.style.color=`var(--danger, #e07a68)`):(e.innerHTML=`${n(`check`,14)} ${o(`lobby.readyHint`)}`,e.style.color=`var(--muted)`));let i=T.querySelector(`#start-match`);i&&(i.disabled=t<2||r<2)}return p(`#start-match`).addEventListener(`click`,()=>{F();let e=j.slots.map((e,t)=>({s:e,i:t})).filter(({s:e})=>e.type!==`closed`);if(e.length<2){m(o(`common.info`),o(`lobby.startHint`),`danger`,`skirmish`);return}if(new Set(e.map(({s:e,i:t})=>e.team===0?100+t:e.team)).size<2){m(o(`common.info`),o(`lobby.teamHint`),`danger`,`skirmish`);return}let t=new Set;for(let{s:n}of e){if(t.has(n.color)){m(o(`common.color`),o(`lobby.colorTaken`),`danger`,`shield`);return}t.add(n.color)}let n=e.map(({s:t,i:n})=>{let i=O(t,n,j.seed),a=t.team===0?100+n:t.team;return{id:r(e,n),name:t.type===`human`?t.name:t.name||o(`common.ai`),faction:i,color:t.color,team:a,isAI:t.type===`ai`,difficulty:t.difficulty}});function r(e,t){return e.findIndex(e=>e.i===t)}let a={seed:j.seed,archetype:j.archetype,climate:j.climate,blank:L()?.blank,town:j.town,strokes:L()?.strokes,scenery:L()?.scenery,castleLimit:L()?.castleLimit,opening:L()?.opening,openingTarget:L()?.openingTarget,mapTitle:L()?.name,mapSize:i(j.size).tiles,mapSizeId:j.size,players:n,fog:j.fog,startingResources:j.resources,populationCap:j.popCap,demolitionRefund:j.demolitionRefund,treatyMinutes:j.treatyMinutes,victory:j.victory};b.lobbyDraft=j;let s=p(`#start-match`);s.disabled=!0,b.startMatch(a,`skirmish`).finally(()=>{s.disabled=!1})}),()=>{M!==null&&window.clearTimeout(M),document.removeEventListener(`click`,Y),J(),b.lobbyDraft=j}}export{k as mountLobby};
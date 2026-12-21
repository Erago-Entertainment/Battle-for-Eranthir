import{O as e,Pr as t,T as n,V as r,a as i,b as a,m as o,n as s,o as c,r as l,s as u,t as d,v as f,x as p,y as m,z as h}from"./index-CJW_1sRb.js";import{n as ee,t as te}from"./treaty-KTOZ4i-G.js";import{n as g,t as _}from"./demolition-BAyV_Iqu.js";import{l as ne,n as v}from"./factions-BsKX0n7_.js";import{a as y,c as b}from"./types-CsgDmRUL.js";import{t as re}from"./types-C1JTozoN.js";import{g as ie,i as x}from"./mapgen-BMMZddKA.js";import{n as S}from"./minimap-CdsI0xC_.js";import{s as C,t as w}from"./atlasMaps-jjMPo1Se.js";function T(){let n=t(`common.ai`),r=[{type:`human`,name:e().playerName||t(`lobby.defaultCommander`),faction:`lichtleut`,color:`azure`,team:0,difficulty:`medium`},{type:`ai`,name:`${n} 2`,faction:`random`,color:`crimson`,team:0,difficulty:`medium`},{type:`ai`,name:`${n} 3`,faction:`random`,color:`emerald`,team:0,difficulty:`medium`},{type:`ai`,name:`${n} 4`,faction:`random`,color:`gold`,team:0,difficulty:`medium`},{type:`ai`,name:`${n} 5`,faction:`random`,color:`violet`,team:0,difficulty:`medium`},{type:`ai`,name:`${n} 6`,faction:`random`,color:`teal`,team:0,difficulty:`medium`},{type:`ai`,name:`${n} 7`,faction:`random`,color:`orange`,team:0,difficulty:`medium`},{type:`ai`,name:`${n} 8`,faction:`random`,color:`silver`,team:0,difficulty:`medium`}],i=a();return{slots:r,archetype:d[i%d.length].id,shuffleLayout:!0,climate:`temperate`,size:`small`,seed:i,resources:`standard`,popCap:b,demolitionRefund:g(),fog:`explored`,treatyMinutes:0,victory:`annihilation`,customMapId:null,customPlayers:0}}function ae(e){if(!e||typeof e!=`object`)return T();let t=e;return!Array.isArray(t.slots)||t.slots.length<2?T():{...T(),...t,slots:t.slots.map(e=>({...e}))}}function E(e,t){let n=new Set(e.map((e,n)=>n===t||e.type===`closed`?null:e.color).filter(Boolean));return c.find(e=>!n.has(e.id))?.id??c[0].id}function D(e){return t(e===`random`?`common.random`:`factions.${e}.name`)}function O(e,t,n){if(e.faction!==`random`)return e.faction;let r=v.map(e=>e.id),i=Math.abs(Math.sin(n*1e-4+t*12.9898)*43758.5453)%1;return r[Math.floor(i*r.length)]}function k(b,T){let k=C(),A=[...w.filter(e=>!k.maps.some(t=>t.id===e.id)),...k.maps],j=ae(b.lobbyDraft);j.customMapId&&!A.some(e=>e.id===j.customMapId)&&(j.customMapId=null,j.customPlayers=0);let M=null,N=null,P=()=>Math.max(i(j.size).players,j.customMapId?j.customPlayers??0:0);function F(){let n=P();for(;j.slots.length<n;){let e=j.slots.length;j.slots.push({type:`ai`,name:`${t(`common.ai`)} ${e+1}`,faction:`random`,color:E(j.slots,e),team:0,difficulty:`medium`})}for(;j.slots.length>n;)j.slots.pop();j.slots[0]&&(j.slots[0].type=`human`,j.slots[0].name=j.slots[0].name||e().playerName||t(`lobby.defaultCommander`),j.slots[0].color=j.slots[0].color||`azure`)}F();function I(){let e=T.querySelector(`#map-scale`);if(!e)return;let t=i(j.size).tiles;e.textContent=`${t} × ${t}`}function L(){return j.customMapId?A.find(e=>e.id===j.customMapId)??null:null}function R(){let e=T.querySelector(`#custom-map-note`);if(!e)return;let n=L();e.textContent=n?t(`lobby.customMapActive`,{name:n.name,players:n.players,faction:t(`factions.${n.faction}.name`),opponent:t(`factions.${n.opponent}.name`)}):A.length?t(`lobby.customMapHint`):t(`lobby.customMapEmpty`)}function z(){if(!j.customMapId&&!j.customPlayers)return;j.customMapId=null,j.customPlayers=0;let e=T.querySelector(`#custom-map-select`);e&&(e.value=``),b.lobbyDraft=j,R()}function oe(n){j.customMapId=n.id,j.customPlayers=n.players,j.seed=n.seed,j.size=n.size,j.climate=n.climate,j.town=n.town,Z(),j.shuffleLayout=!1,j.archetype=n.archetype,F();let r=Math.max(2,n.players);for(let i=0;i<r;i++){let r=j.slots[i];r&&(r.type=i===0?`human`:`ai`,r.faction=i===0?n.faction:i===1?n.opponent:`random`,r.team=0,r.name=i===0?r.name||e().playerName||t(`lobby.defaultCommander`):r.name||`${t(`common.ai`)} ${i+1}`)}for(let e=r;e<j.slots.length;e++)j.slots[e].type=`closed`;let i=new Set;j.slots.forEach((e,t)=>{e.type!==`closed`&&((!e.color||i.has(e.color))&&(e.color=E(j.slots,t)),i.add(e.color))});let a=T.querySelector(`#size-select`);a&&(a.value=j.size);let o=T.querySelector(`#climate-select`);o&&(o.value=j.climate);let s=T.querySelector(`#seed-input`);s&&(s.value=String(j.seed)),H(),K(),I(),W(),b.lobbyDraft=j,R()}T.innerHTML=`
    <section class="screen lobby-screen">
      <header class="screen-header">
        <button class="back-btn" id="lobby-back">${r(`back`,15)} ${t(`common.back`)}</button>
        <div class="header-title">
          <p class="eyebrow">${t(`app.title`)}</p>
          <h1>${t(`lobby.title`)}</h1>
        </div>
        <div class="header-actions">
          <span class="chip">${r(`users`,13)} ${t(`lobby.aiCount`,{count:j.slots.filter(e=>e.type===`ai`).length})}</span>
          <span class="chip">${r(`map`,13)} ${t(`maps.sizes.${j.size}`)}</span>
        </div>
      </header>
      <div class="lobby-tabs">
        <button data-section="players" aria-pressed="true">${t(`lobby.slotsTitle`)}</button>
        <button data-section="map" aria-pressed="false">${t(`hud.map`)}</button>
        <button data-section="rules" aria-pressed="false">${t(`lobby.rulesTitle`)}</button>
      </div>
      <div class="lobby-layout" data-section="players">
        <section class="panel lobby-slots">
          <div class="panel-head">
            ${r(`users`,17)}
            <h2>${t(`lobby.slotsTitle`)}</h2>
            <span class="small muted" style="margin-left:auto;font-size:11px">${t(`lobby.slotsHint`)}</span>
          </div>
          <div class="slot-list" id="slot-list"></div>
          <div class="lobby-faction-preview" id="lobby-faction-preview"></div>
          <div class="slot-add">
            <button class="btn btn-ghost btn-sm" id="add-ai">${r(`plus`,13)} ${t(`lobby.addAi`)}</button>
          </div>
        </section>
        <aside class="lobby-side">
          <section class="panel map-panel">
            <div class="panel-head">${r(`map`,16)}<h2>${t(`lobby.mapTitle`)}</h2></div>
            <div class="panel-body" style="display:flex;flex-direction:column;gap:12px">
              <div class="map-preview">
                <canvas id="map-preview" width="360" height="360"></canvas>
                <div class="map-label" id="map-label"></div>
                <div class="map-scale" id="map-scale">${i(j.size).tiles} × ${i(j.size).tiles}</div>
              </div>
              <div class="map-grid" id="archetypes"></div>
              <div class="field custom-map-field">
                <label for="custom-map-select">${t(`lobby.customMap`)}</label>
                <select class="select" id="custom-map-select">
                  <option value="">${t(`lobby.customMapProcedural`)}</option>
                  ${A.map(e=>`<option value="${o(e.id)}" ${e.id===j.customMapId?`selected`:``}>${o(e.name)}</option>`).join(``)}
                </select>
                <p class="tiny muted custom-map-note" id="custom-map-note"></p>
              </div>
              <div class="field">
                <label for="town-select">${t(`maps.town`)}</label>
                <select class="select" id="town-select">
                  <option value="">${t(`maps.noTown`)}</option>
                  ${v.map(e=>`<option value="${e.id}">${t(e.nameKey)}</option>`).join(``)}
                </select>
              </div>
              <div class="field">
                <label>${t(`lobby.climate`)}</label>
                <select class="select" id="climate-select">
                  ${s.map(e=>`<option value="${e.id}" ${e.id===j.climate?`selected`:``}>${t(e.nameKey)}</option>`).join(``)}
                </select>
              </div>
              <div class="row" style="gap:10px;align-items:flex-end;flex-wrap:wrap">
                <div class="field" style="flex:1;min-width:120px">
                  <label>${t(`lobby.mapSize`)}</label>
                  <select class="select" id="size-select">
                    ${l.map(e=>`<option value="${e.id}" ${e.id===j.size?`selected`:``}>${t(`maps.sizes.${e.id}`)}</option>`).join(``)}
                  </select>
                </div>
                <div class="field" style="flex:1;min-width:130px">
                  <label>${t(`lobby.mapSeed`)}</label>
                  <div class="seed-row">
                    <input class="input" id="seed-input" type="number" value="${j.seed}" min="1" max="99999999">
                    <button class="icon-btn" id="seed-random" title="${t(`lobby.randomize`)}">${r(`refresh`,15)}</button>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section class="panel">
            <div class="panel-head">${r(`settings`,16)}<h2>${t(`lobby.rulesTitle`)}</h2></div>
            <div class="panel-body settings-block">
              <div class="field">
                <label>${t(`lobby.startingResources`)}</label>
                <div class="seg" data-rule="resources">
                  <button data-value="standard" class="${j.resources===`standard`?`is-active`:``}">${t(`maps.rules.standard`)}</button>
                  <button data-value="high" class="${j.resources===`high`?`is-active`:``}">${t(`maps.rules.high`)}</button>
                  <button data-value="deathmatch" class="${j.resources===`deathmatch`?`is-active`:``}">${t(`maps.rules.deathmatch`)}</button>
                </div>
              </div>
              <div class="field">
                <label>${t(`lobby.population`)}</label>
                <div class="seg" data-rule="popCap">
                  ${y.map(e=>`<button data-value="${e}" class="${j.popCap===e?`is-active`:``}">${e}</button>`).join(``)}
                </div>
              </div>
              <div class="field">
                <label>${t(`demolition.rule`)}</label>
                <div class="seg" data-rule="demolitionRefund">
                  ${_.map(e=>`<button data-value="${e}" class="${j.demolitionRefund===e?`is-active`:``}">${e}%</button>`).join(``)}
                </div>
              </div>
              <div class="field">
                <label>${t(`lobby.fog`)}</label>
                <div class="seg" data-rule="fog">
                  <button data-value="off" class="${j.fog===`off`?`is-active`:``}">${t(`maps.rules.fogOff`)}</button>
                  <button data-value="explored" class="${j.fog===`explored`?`is-active`:``}">${t(`maps.rules.fogExplored`)}</button>
                  <button data-value="on" class="${j.fog===`on`?`is-active`:``}">${t(`maps.rules.fogOn`)}</button>
                </div>
              </div>
              <div class="field">
                <label for="peace-treaty">${t(`matchRules.treaty`)}</label>
                <select class="select" id="peace-treaty">${ee(j.treatyMinutes)}</select>
              </div>
              <div class="field">
                <label>${t(`lobby.victory`)}</label>
                <div class="seg" data-rule="victory">
                  <button title="${t(`matchRules.annihilation`)}" data-value="annihilation" class="${j.victory===`annihilation`?`is-active`:``}">${t(`maps.rules.annihilation`)}</button>
                  <button data-value="townhall" class="${j.victory===`townhall`?`is-active`:``}">${t(`maps.rules.townHall`)}</button>
                </div>
              </div>
            </div>
          </section>
        </aside>
      </div>
      <footer class="lobby-footer">
        <div class="footer-note" id="lobby-footer-note">${r(`star`,14)} ${t(`lobby.readyHint`)}</div>
        <div class="footer-actions">
          <button class="btn btn-ghost" id="lobby-back-2">${t(`common.back`)}</button>
          <button class="btn btn-primary btn-lg" id="start-match">${r(`skirmish`,18)} ${t(`lobby.startMatch`)}</button>
        </div>
      </footer>
    </section>`;let B=m(`.lobby-tabs button`),V=f(`.lobby-layout`);for(let e of B)e.addEventListener(`click`,()=>{for(let t of B)t.setAttribute(`aria-pressed`,String(t===e));V.dataset.section=e.dataset.section,V.scrollTop=0});function H(){let e=f(`#archetypes`);e.innerHTML=d.map(e=>`<button class="map-choice ${j.archetype===e.id?`is-active`:``}" data-archetype="${e.id}">
        <strong>${t(e.nameKey)}</strong>
        <small>${t(e.descKey)}</small>
      </button>`).join(``),m(`[data-archetype]`,e).forEach(e=>{e.addEventListener(`click`,()=>{z(),j.shuffleLayout=!1,j.archetype=e.dataset.archetype??`riverlands`,n.click(),H(),q(),W()})})}function U(){let e=f(`#map-preview`),n=e.getContext(`2d`);if(!n)return;e.width=360,e.height=360;let r=x({seed:j.seed,size:i(j.size).tiles,archetype:j.archetype,climate:j.climate,blank:L()?.blank,town:j.town,strokes:L()?.strokes,scenery:L()?.scenery,factions:j.slots.filter(e=>e.type!==`closed`).map(e=>e.faction===`random`?`lichtleut`:e.faction),players:j.slots.filter(e=>e.type!==`closed`).length||2,nameIndex:0});n.imageSmoothingEnabled=!0,n.drawImage(S(r),0,0,e.width,e.height);for(let t=0;t<r.spawns.length;t++){let i=r.spawns[t],a=j.slots.filter(e=>e.type!==`closed`)[t],o=a?u(a.color).hex:`#d8c090`,s=i.tx/r.size*e.width,c=i.tz/r.size*e.height;n.strokeStyle=o,n.fillStyle=`rgba(6,9,8,0.8)`,n.lineWidth=2,n.beginPath(),n.arc(s,c,8,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle=o,n.font=`bold 9px Cinzel, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(String(t+1),s,c+.5)}let a=t(`maps.names.${j.archetype}.0`),o=f(`#map-label`);o.textContent=`${a} · ${t(`maps.climates.${j.climate}.name`)} · ${t(`maps.archetypes.${j.archetype}.name`)}`}function W(){M!==null&&window.clearTimeout(M),M=window.setTimeout(()=>{U(),G()},220)}function G(){let e=m(`.header-actions .chip`);e[0]&&(e[0].innerHTML=`${r(`users`,13)} ${t(`lobby.aiCount`,{count:j.slots.filter(e=>e.type===`ai`).length})}`),e[1]&&(e[1].innerHTML=`${r(`map`,13)} ${t(`maps.sizes.${j.size}`)}`),b.lobbyDraft=j}function K(){F();let e=f(`#slot-list`);e.innerHTML=``,j.slots.forEach((n,i)=>{let a=document.createElement(`div`),s=n.faction===`random`?`random`:n.faction,c=u(n.color),l=i===0;a.className=`slot-row ${l?`is-local`:``} ${n.type===`closed`?`is-closed`:``} ${n.type===`ai`?`is-ai`:``}`,a.dataset.index=String(i),a.innerHTML=`
        <div class="slot-index">${i+1}</div>
        <div class="slot-crest">${s===`random`?r(`refresh`,24):h(s,48)}</div>
        <div class="slot-main">
          <div class="slot-name-row">
            ${l?`<input class="slot-name" data-name="${i}" value="${o(n.name)}" maxlength="20" aria-label="${t(`lobby.playerName`)}">`:`<span class="slot-name" style="padding-left:4px">${o(n.name)}</span>`}
            ${l?`<span class="slot-you">${t(`common.you`)}</span>`:``}
            ${n.type===`closed`?`<span class="chip">${t(`common.closed`)}</span>`:``}
          </div>
          <div class="slot-sub">
            <span class="faction-name">${D(n.faction)}</span>
            <span>·</span>
            <span>${n.team===0?t(`teams.ffa`):t(`teams.team`,{team:n.team})}</span>
            <span>·</span>
            <span>${n.type===`human`?t(`common.human`):n.type===`ai`?t(`common.bot`):t(`common.closed`)}</span>
          </div>
        </div>
        <div class="slot-controls">
          ${n.type===`closed`?`<button class="btn btn-ghost btn-sm" data-open="${i}">${t(`lobby.openSlot`)}</button>`:`
            <select class="select slot-faction" data-faction="${i}" aria-label="${t(`common.faction`)}">
              <option value="random" ${n.faction===`random`?`selected`:``}>${t(`common.random`)}</option>
              ${v.map(e=>`<option value="${e.id}" ${n.faction===e.id?`selected`:``}>${t(`factions.${e.id}.name`)}</option>`).join(``)}
            </select>
            <button class="color-btn" data-color="${i}" aria-label="${t(`common.color`)}"><span class="color-dot" style="background:${c.hex}"></span><span>${t(c.nameKey)}</span></button>
            <select class="select slot-team" data-team="${i}" aria-label="${t(`common.team`)}">
              <option value="0" ${n.team===0?`selected`:``}>${t(`teams.ffa`)}</option>
              ${[1,2,3,4].map(e=>`<option value="${e}" ${n.team===e?`selected`:``}>${t(`teams.team`,{team:e})}</option>`).join(``)}
            </select>
            ${n.type===`ai`?`<select class="select slot-diff" data-diff="${i}" aria-label="${t(`common.difficulty`)}">
              ${re.map(e=>`<option value="${e}" ${n.difficulty===e?`selected`:``}>${t(`difficulty.${e}`)}</option>`).join(``)}
            </select>`:``}
            ${l?``:`<button class="icon-btn" data-close="${i}" title="${t(`lobby.closeSlot`)}">${r(`close`,13)}</button>`}
            `}
        </div>`,e.appendChild(a)}),m(`.slot-name[data-name]`,e).forEach(e=>{e.addEventListener(`change`,()=>{j.slots[0].name=e.value.trim()||t(`lobby.defaultCommander`),b.lobbyDraft=j})}),m(`[data-faction]`,e).forEach(e=>{e.addEventListener(`change`,()=>{let t=Number(e.dataset.faction);j.slots[t].faction=e.value,n.click(),K(),b.lobbyDraft=j})}),m(`[data-team]`,e).forEach(e=>{e.addEventListener(`change`,()=>{let t=Number(e.dataset.team);j.slots[t].team=Number(e.value),n.click(),K()})}),m(`[data-diff]`,e).forEach(e=>{e.addEventListener(`change`,()=>{j.slots[Number(e.dataset.diff)].difficulty=e.value,n.click()})}),q(),le(),m(`[data-type]`,e).forEach(e=>{e.addEventListener(`change`,()=>{let t=Number(e.dataset.type);j.slots[t].type=e.value,j.slots[t].type===`ai`&&j.slots[t].color===`azure`&&(j.slots[t].color=E(j.slots,t)),K(),G()})}),m(`[data-close]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.close);j.slots[t].type=`closed`,n.click(),K(),G(),W()})}),m(`[data-open]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.open);j.slots[t].type=`ai`,j.slots[t].color=E(j.slots,t),n.click(),K(),G(),W()})}),m(`[data-color]`,e).forEach(e=>{e.addEventListener(`click`,t=>{t.stopPropagation(),se(Number(e.dataset.color),e)})}),m(`#add-ai`,T)[0]?.toggleAttribute(`disabled`,j.slots.every(e=>e.type!==`closed`)),G()}function q(){let e=document.getElementById(`lobby-faction-preview`);if(!e)return;let{faction:n}=j.slots[0];e.innerHTML=`
      <div class="lfp-crest">${n===`random`?r(`refresh`,36):h(n,64)}</div>
      <div class="lfp-copy">
        <span class="eyebrow">${t(`common.faction`)}</span>
        <h3>${D(n)}</h3>
        ${n===`random`?``:`<p class="lfp-overview">${o(t(`factions.${n}.overview`))}</p>`}
        <div class="row wrap" style="gap:5px">
          ${n===`random`?``:`<span class="chip">${r(`users`,11)} ${ne(n).filter(e=>!e.isHero).length} ${t(`codex.roster`)}</span>`}
          <span class="chip">${r(`map`,11)} ${t(`maps.archetypes.${j.archetype}.name`)}</span>
        </div>
        <div class="lfp-rules">
          <span><b>${t(`lobby.victory`)}</b>${t(`maps.rules.${j.victory===`townhall`?`townHall`:`annihilation`}`)}</span>
          ${j.treatyMinutes?`<span><b>${t(`matchRules.treaty`)}</b>${te(j.treatyMinutes)}</span>`:``}
          <span><b>${t(`lobby.startingResources`)}</b>${t(`maps.rules.${j.resources}`)}</span>
          <span><b>${t(`lobby.fog`)}</b>${t(`maps.rules.${j.fog===`off`?`fogOff`:j.fog===`on`?`fogOn`:`fogExplored`}`)}</span>
          <span><b>${t(`lobby.population`)}</b>${j.popCap}</span>
          <span><b>${t(`demolition.rule`)}</b>${j.demolitionRefund}%</span>
        </div>
      </div>`}function se(e,r){J();let i=new Set(j.slots.filter((t,n)=>n!==e&&t.type!==`closed`).map(e=>e.color)),a=document.createElement(`div`);a.className=`color-popover`,a.innerHTML=c.map(n=>`<button class="color-swatch ${j.slots[e].color===n.id?`is-active`:``}" data-pick="${n.id}" style="background:${n.hex}" ${i.has(n.id)?`disabled`:``} title="${t(n.nameKey)}"></button>`).join(``),document.body.appendChild(a);let o=r.getBoundingClientRect();a.style.left=`${Math.min(window.innerWidth-250,o.left)}px`,a.style.top=`${Math.min(window.innerHeight-150,o.bottom+4)}px`,a.querySelectorAll(`[data-pick]`).forEach(t=>{t.addEventListener(`click`,r=>{r.stopPropagation();let i=t.dataset.pick;i&&(j.slots[e].color=i,n.click(),J(),K(),W())})}),N=a}function J(){N?.remove(),N=null}let Y=()=>J();document.addEventListener(`click`,Y),H(),K(),U(),I(),R(),k.dropped>0&&p(t(`common.info`),t(`editor.droppedRecords`,{count:k.dropped}),`info`,`close`,5200);let X=f(`#peace-treaty`);X.addEventListener(`change`,()=>{j.treatyMinutes=Number(X.value),b.lobbyDraft=j,q()}),m(`[data-rule]`).forEach(e=>{let t=e.dataset.rule;e.querySelectorAll(`[data-value]`).forEach(r=>{r.setAttribute(`aria-pressed`,String(r.classList.contains(`is-active`))),r.addEventListener(`click`,()=>{n.click(),t===`resources`?j.resources=r.dataset.value:t===`popCap`?j.popCap=Number(r.dataset.value):t===`demolitionRefund`?j.demolitionRefund=g(Number(r.dataset.value)):t===`fog`?j.fog=r.dataset.value:t===`victory`&&(j.victory=r.dataset.value),e.querySelectorAll(`button`).forEach(e=>{e.classList.toggle(`is-active`,e===r),e.setAttribute(`aria-pressed`,String(e===r))}),q(),b.lobbyDraft=j})})}),f(`#custom-map-select`).addEventListener(`change`,e=>{let t=A.find(t=>t.id===e.target.value);n.click(),t?oe(t):(z(),F(),K(),W())});function Z(){let e=f(`#town-select`);e.disabled=ie(j.climate),e.disabled&&(j.town=void 0),e.value=j.town??``}Z(),f(`#town-select`).addEventListener(`change`,e=>{z(),j.town=e.target.value||void 0,b.lobbyDraft=j,W()}),f(`#climate-select`).addEventListener(`change`,e=>{z(),j.climate=e.target.value,Z(),b.lobbyDraft=j,n.click(),W()}),f(`#size-select`).addEventListener(`change`,e=>{z(),j.size=e.target.value,F(),n.click(),K(),I(),W()});let Q=f(`#seed-input`);Q.addEventListener(`change`,()=>{z();let e=Number(Q.value);!Number.isFinite(e)||e<=0?(p(t(`common.info`),t(`lobby.seedInvalid`),`danger`,`close`),Q.value=String(j.seed)):(j.seed=Math.min(99999999,Math.max(1,Math.floor(e))),Q.value=String(j.seed),b.lobbyDraft=j,W())}),f(`#seed-random`).addEventListener(`click`,()=>{if(z(),j.seed=a(),j.shuffleLayout){let e=d.filter(e=>e.id!==j.archetype);j.archetype=e[j.seed%e.length].id,H(),q()}Q.value=String(j.seed),b.lobbyDraft=j,n.click(),W()}),f(`#add-ai`).addEventListener(`click`,()=>{let e=j.slots.findIndex(e=>e.type===`closed`);e<0||(j.slots[e].type=`ai`,j.slots[e].color=E(j.slots,e),n.click(),K(),W())});let $=()=>{b.lobbyDraft=j,b.navigate(`menu`)};f(`#lobby-back`).addEventListener(`click`,$),f(`#lobby-back-2`).addEventListener(`click`,$);function ce(){let e=j.slots.map((e,t)=>({s:e,i:t})).filter(({s:e})=>e.type!==`closed`);return new Set(e.map(({s:e,i:t})=>e.team===0?100+t:e.team)).size}function le(){let e=T.querySelector(`#lobby-footer-note`),n=j.slots.filter(e=>e.type!==`closed`).length,i=ce();e&&(n<2?(e.innerHTML=`${r(`star`,14)} ${t(`lobby.startHint`)}`,e.style.color=`var(--danger, #e07a68)`):i<2?(e.innerHTML=`${r(`star`,14)} ${t(`lobby.teamHint`)}`,e.style.color=`var(--danger, #e07a68)`):(e.innerHTML=`${r(`check`,14)} ${t(`lobby.readyHint`)}`,e.style.color=`var(--muted)`));let a=T.querySelector(`#start-match`);a&&(a.disabled=n<2||i<2)}return f(`#start-match`).addEventListener(`click`,()=>{F();let e=j.slots.map((e,t)=>({s:e,i:t})).filter(({s:e})=>e.type!==`closed`);if(e.length<2){p(t(`common.info`),t(`lobby.startHint`),`danger`,`skirmish`);return}if(new Set(e.map(({s:e,i:t})=>e.team===0?100+t:e.team)).size<2){p(t(`common.info`),t(`lobby.teamHint`),`danger`,`skirmish`);return}let n=new Set;for(let{s:r}of e){if(n.has(r.color)){p(t(`common.color`),t(`lobby.colorTaken`),`danger`,`shield`);return}n.add(r.color)}let r=e.map(({s:n,i:r})=>{let i=O(n,r,j.seed),o=n.team===0?100+r:n.team;return{id:a(e,r),name:n.type===`human`?n.name:n.name||t(`common.ai`),faction:i,color:n.color,team:o,isAI:n.type===`ai`,difficulty:n.difficulty}});function a(e,t){return e.findIndex(e=>e.i===t)}let o={seed:j.seed,archetype:j.archetype,climate:j.climate,blank:L()?.blank,town:j.town,strokes:L()?.strokes,scenery:L()?.scenery,castleLimit:L()?.castleLimit,opening:L()?.opening,openingTarget:L()?.openingTarget,mapTitle:L()?.name,mapSize:i(j.size).tiles,mapSizeId:j.size,players:r,fog:j.fog,startingResources:j.resources,populationCap:j.popCap,demolitionRefund:j.demolitionRefund,treatyMinutes:j.treatyMinutes,victory:j.victory};b.lobbyDraft=j;let s=f(`#start-match`);s.disabled=!0,b.startMatch(o,`skirmish`).finally(()=>{s.disabled=!1})}),()=>{M!==null&&window.clearTimeout(M),document.removeEventListener(`click`,Y),J(),b.lobbyDraft=j}}export{k as mountLobby};
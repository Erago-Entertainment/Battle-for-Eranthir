import{A as e,E as t,F as n,I as r,L as i,M as a,N as o,P as s,R as c,U as l,_ as u,br as d,j as f,m as p,v as m,vr as h,x as g,y as _,yr as v,z as y}from"./index-C_Oct8XD.js";var b=[{id:`graphics`,labelKey:`settings.graphics`,icon:`sun`},{id:`interface`,labelKey:`settings.interface`,icon:`layout`},{id:`audio`,labelKey:`settings.audio`,icon:`sound`},{id:`gameplay`,labelKey:`settings.gameplay`,icon:`skirmish`},{id:`language`,labelKey:`settings.language`,icon:`language`},{id:`controls`,labelKey:`settings.controls`,icon:`keyboard`}].map(e=>({id:e.id,label:e.labelKey,icon:e.icon}));function x(){return[...Object.keys(r).map((e,t)=>[e,d(`settings.hotkeyCamera`)+` `+[`↑`,`←`,`↓`,`→`][t]]),[`home`,d(`battle.home`)],[`alert`,d(`settings.lastAlert`)],[`army`,d(`settings.hotkeyArmy`)],[`idle`,d(`settings.hotkeyIdle`)],[`subgroup`,d(`battle.subgroup`)],[`pause`,d(`battle.pause`)],[`practice`,d(`practice.start`)],[`quickSave`,d(`saves.quick`)],[`quickLoad`,d(`saves.quickLoad`)],[`scores`,d(`battle.scores`)],[`chat`,d(`hud.chat`)],[`help`,d(`settings.help`)],...Object.entries({move:`move`,attack:`attack`,attack_move:`attackMove`,stop:`stop`,hold:`hold`,patrol:`patrol`,formation:`formations`,stance_aggressive:`aggressive`,stance_defensive:`defensive`,stance_stand:`standGround`,stance_hold_fire:`holdFire`,gate:`openGate`}).map(([e,t])=>[e,d(`commands.`+t)]),[`rotateLeft`,d(`settings.rotate`)+` ↶`],[`rotateRight`,d(`settings.rotate`)+` ↷`],...o.map((e,t)=>[e,d(`settings.hotkeyAbility`)+` `+(t+1)]),...n.map((e,t)=>[e,d(`settings.hotkeyBuild`)+` `+(t+1)])]}function S(t){let n=y(e().bindings[t]);return n?(t===`army`?`Ctrl + `:``)+n:`—`}function C(e,t,n,r,i,a,o=`%`){return`<div class="setting-line">
    <div class="setting-copy"><label>${d(e)}</label><small>${Math.round(t*100)}${o}</small></div>
    <input class="range" aria-label="${d(e)}" type="range" min="${n}" max="${r}" step="${i}" value="${t}" data-setting="${a}">
  </div>`}function w(t){let n=e();if(t===`interface`)return`<div class="panel interface-panel">
      <div class="panel-head">${l(`layout`,16)}<h2>${d(`settings.interface`)}</h2></div>
      <div class="panel-body settings-grid">
        ${C(`settings.uiScale`,n.uiScale,.8,1.15,.05,`uiScale`)}
        ${C(`settings.textScale`,n.textScale,.85,1.15,.05,`textScale`)}
        ${C(`settings.hudOpacity`,n.hudOpacity,.55,1,.05,`hudOpacity`)}
        ${[`confirmLeft`,`repeatBuild`,`confirmMouse`].map(e=>`<label class="checkbox"><input type="checkbox" data-check="${e}" ${n[e]?`checked`:``}> ${d(`settings.`+e)}</label>`).join(``)}
      </div>
    </div>`;if(t===`graphics`)return`<div class="panel">
      <div class="panel-head">${l(`sun`,16)}<h2>${d(`settings.graphics`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${d(`settings.quality`)}</label><small>${d(`settings.shadows`)} · ${d(`settings.particles`)}</small></div>
          <div class="seg" data-quality>
            ${[`low`,`medium`,`high`,`ultra`].map(e=>`<button data-value="${e}" class="${n.quality===e?`is-active`:``}">${d(`settings.quality${e[0].toUpperCase()}${e.slice(1)}`)}</button>`).join(``)}
          </div>
        </div>
        <div class="setting-line">
          <div class="setting-copy"><label for="fps-cap">${d(`settings.fpsCap`)}</label><small>${n.fpsCap?n.fpsCap+` FPS`:d(`settings.uncapped`)}</small></div>
          <input class="range" type="range" id="fps-cap" min="30" max="240" step="1" value="${n.fpsCap||120}" data-setting="fpsCap" ${n.fpsCap?``:`disabled`}>
          <label class="checkbox"><input id="uncapped" type="checkbox" ${n.fpsCap?``:`checked`}> ${d(`settings.uncapped`)}</label>
        </div>
        ${C(`settings.renderScale`,n.renderScale,.5,1.5,.05,`renderScale`)}
        <div class="setting-line full">
          <label>${d(`settings.shadowSize`)}</label>
          <div class="seg" data-shadow-size>${[512,1024,2048,4096].map(e=>`<button data-size="${e}" class="${n.shadowSize===e?`is-active`:``}" ${n.shadows?``:`disabled`}>${e}</button>`).join(``)}</div>
        </div>
        <label class="checkbox"><input type="checkbox" data-check="grassMotion" ${n.grassMotion?`checked`:``}> ${d(`settings.grassMotion`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="shadows" ${n.shadows?`checked`:``}> ${d(`settings.shadows`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="particles" ${n.particles?`checked`:``}> ${d(`settings.particles`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="showFps" ${n.showFps?`checked`:``}> ${d(`settings.showFps`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${n.healthBars?`checked`:``}> ${d(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <button class="btn btn-ghost" id="toggle-fullscreen">${l(`fullscreen`,14)} ${d(`settings.fullscreen`)}</button>
        </div>
      </div>
    </div>`;if(t===`audio`){let e=e=>{let t=d(`settings.`+e),r=d(`settings.listen`)+` · `+t;return`<div class="mix-channel">
        ${C(`settings.`+e,n[e],0,1,.01,e)}
        <button class="btn btn-ghost mix-preview" id="test-${e===`interfaceVolume`?`audio`:e}"
          data-preview="${e}" aria-label="${p(r)}" title="${p(r)}">${l(`sound`,16)}</button>
      </div>`};return`<div class="panel audio-panel">
      <div class="panel-head">${l(`sound`,16)}<h2>${d(`settings.audio`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="full">${C(`settings.masterVolume`,n.master,0,1,.01,`master`)}</div>
        ${C(`settings.musicVolume`,n.music,0,1,.01,`music`)}
        ${C(`settings.sfxVolume`,n.sfx,0,1,.01,`sfx`)}
        <div class="mix-heading full">${l(`sound`,15)}<span>${d(`settings.mixHint`)}</span></div>
        ${e(`combat`)}${e(`interfaceVolume`)}
        ${e(`footsteps`)}${e(`mounts`)}
        ${e(`ambience`)}${e(`stereoWidth`)}
      </div>
    </div>`}return t===`gameplay`?`<div class="panel">
      <div class="panel-head">${l(`skirmish`,16)}<h2>${d(`settings.gameplay`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${d(`settings.cameraSpeed`)}</label><small>${Math.round(n.cameraSpeed)}</small></div>
          <input class="range" type="range" min="25" max="100" step="1" value="${n.cameraSpeed}" data-setting="cameraSpeed">
        </div>
        <label class="checkbox"><input type="checkbox" data-check="aiChat" ${n.aiChat?`checked`:``}> ${d(`battle.aiChat`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="edgeScroll" ${n.edgeScroll?`checked`:``}> ${d(`settings.edgeScroll`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${n.healthBars?`checked`:``}> ${d(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <label>${d(`settings.playerName`)}</label>
          <input class="input" type="text" maxlength="20" value="${p(n.playerName)}" data-setting="playerName">
        </div>
        <div class="setting-line full">
          <span class="small muted">${d(`settings.controlsHint`,{keys:Object.keys(r).map(S).join(` `)})}</span>
        </div>
      </div>
    </div>`:t===`language`?`<div class="panel">
      <div class="panel-head">${l(`language`,16)}<h2>${d(`settings.language`)}</h2></div>
      <div class="panel-body" style="display:flex;flex-direction:column;gap:10px">
        <p class="small muted" style="margin:0 0 4px">${d(`settings.languageDesc`)}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${h.map(e=>`<button class="chapter-btn ${e.code===v()?`is-active`:``}" data-locale="${e.code}" style="grid-template-columns:1fr">
              <span>
                <span class="ch-title">${e.nativeName}</span>
                <span class="ch-faction">${e.englishName}</span>
              </span>
              ${e.code===v()?l(`check`,18):``}
            </button>`).join(``)}
        </div>
      </div>
    </div>`:`<div class="panel controls-panel">
    <div class="panel-head">${l(`settings`,16)}<h2>${d(`settings.hotkeys`)}</h2>
      <button class="btn btn-ghost btn-sm" id="reset-keys">${d(`settings.resetKeys`)}</button>
    </div>
    <div class="panel-body">
      <p class="binding-help">${d(`settings.bindingHelp`)}</p>
      <div class="keybinds">${x().map(([e,t])=>`<div class="keybind-row">
        <span>${p(t)}</span><button type="button" class="bind-key" data-bind="${e}" aria-label="${p(t)}">${S(e)}</button>
      </div>`).join(``)}</div>
      <h3>${d(`settings.fixed`)}</h3>
      <div class="keybinds">${k().map(([e,t])=>`<div class="keybind-row"><span>${d(e)}</span><kbd>${t}</kbd></div>`).join(``)}</div>
    </div>
  </div>`}function T(n,r,o){n.querySelector(`#reset-keys`)?.addEventListener(`click`,()=>{a({bindings:{...c}}),r.session?.applySettings(),o()}),_(`[data-bind]`,n).forEach(t=>{let n=t.dataset.bind,o=()=>{t.textContent=S(n),t.classList.remove(`listening`)};t.addEventListener(`click`,()=>{t.focus(),t.classList.add(`listening`),t.textContent=d(`settings.keyPrompt`)}),t.addEventListener(`blur`,o),t.addEventListener(`keydown`,c=>{if(!t.classList.contains(`listening`)||(c.stopPropagation(),c.preventDefault(),c.repeat))return;if(c.code===`Escape`)return o();if([`Control`,`Shift`,`Alt`,`Meta`].includes(c.key))return;let l=[`Backspace`,`Delete`].includes(c.code)?``:c.code;if(l&&(!s(l)||c.altKey||c.shiftKey||(c.ctrlKey||c.metaKey)&&n!==`army`)){g(d(`settings.hotkeys`),d(`settings.keyInvalid`),`info`,`lock`);return}let u=e().bindings,f=i(u,n,l);if(f){let e=x().find(([e])=>e===f)?.[1];g(d(`settings.keyTaken`),y(l)+` / `+e,`info`,`lock`,1450)}else a({bindings:{...u,[n]:l}}),r.session?.applySettings(),o()})}),n.querySelector(`#uncapped`)?.addEventListener(`change`,e=>{a({fpsCap:e.currentTarget.checked?0:120}),o()}),_(`[data-size]`,n).forEach(e=>e.addEventListener(`click`,()=>{a({shadowSize:Number(e.dataset.size)}),r.session?.applySettings(),o()})),_(`[data-quality] button`,n).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.value;a({quality:n,shadows:n!==`low`,particles:n!==`low`,grassMotion:n!==`low`,shadowSize:{low:512,medium:1024,high:2048,ultra:4096}[n],renderScale:{low:.75,medium:.9,high:1,ultra:1.1}[n]}),r.session?.applySettings(),t.click(),o()})}),_(`[data-check]`,n).forEach(e=>{e.addEventListener(`change`,()=>{let n=e.dataset.check;a({[n]:e.checked}),n===`shadows`&&o(),r.session?.applySettings(),t.click()})}),_(`[data-setting]`,n).forEach(e=>{e.addEventListener(`input`,()=>{let n=e.dataset.setting,i=e.type===`range`?e.valueAsNumber:e.value,o=e.closest(`.setting-line`)?.querySelector(`small`);o&&typeof i==`number`&&(o.textContent=n===`fpsCap`?i+` FPS`:n===`cameraSpeed`?String(i):Math.round(100*i)+`%`),a({[n]:i}),e.closest(`.audio-panel`)&&t.applyVolumes(),n===`cameraSpeed`&&r.session?.setCameraSpeed(Number(i))}),e.addEventListener(`change`,()=>{e.dataset.setting===`renderScale`&&r.session?.applySettings(),e.dataset.setting===`playerName`&&e.value.trim()&&g(d(`common.saved`),d(`settings.saved`),`success`,`check`,1800)})}),_(`[data-locale]`,n).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.locale;if(t&&(r.setLanguage(t),r.session)){o();let e=n.closest?.(`.modal`)?.querySelector(`.panel-head h2`);e&&(e.textContent=d(`settings.title`))}})}),n.querySelector(`#toggle-fullscreen`)?.addEventListener(`click`,()=>{r.toggleFullscreen()}),_(`[data-preview]`,n).forEach(e=>{e.addEventListener(`click`,()=>t.preview(e.dataset.preview))})}function E(e,n){let r=`graphics`;n.innerHTML=`
    <section class="screen settings-screen">
      <header class="screen-header">
        <button class="back-btn" id="settings-back">${l(`back`,15)} ${d(`common.back`)}</button>
        <div class="header-title">
          <p class="eyebrow">${d(`app.title`)}</p>
          <h1>${d(`settings.title`)}</h1>
        </div>
        <div class="header-actions">
          <button class="btn btn-ghost btn-sm" id="reset-settings">${l(`refresh`,13)} ${d(`settings.resetDefaults`)}</button>
        </div>
      </header>
      <div class="settings-layout">
        <nav class="settings-nav" id="settings-nav">
          ${b.map(e=>`<button data-tab="${e.id}" class="${e.id===r?`is-active`:``}">${l(e.icon,16)} ${d(e.label)}</button>`).join(``)}
        </nav>
        <div class="settings-content" id="settings-content"></div>
      </div>
    </section>`;function i(){let t=m(`#settings-content`);t.innerHTML=`${w(r)}
      <div class="settings-footer">
        <button class="btn btn-ghost" id="settings-done">${d(`common.close`)}</button>
      </div>`,T(t,e,i),m(`#settings-done`).addEventListener(`click`,()=>{e.navigate(`menu`)}),_(`#settings-nav [data-tab]`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.tab===r)})}return _(`#settings-nav [data-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.tab??`graphics`,t.click(),i()})}),m(`#settings-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),m(`#reset-settings`).addEventListener(`click`,()=>{f(),e.session?.applySettings(),t.applyVolumes(),i(),g(d(`common.saved`),d(`settings.saved`),`success`,`check`)}),i(),()=>{}}function D(e){let n=`graphics`;u(d(`settings.title`),`<div id="modal-settings-nav" class="codex-tabs" style="margin-bottom:12px"></div><div id="modal-settings-content"></div>`,[],{wide:!0,iconName:`settings`});let r=()=>{let i=document.querySelector(`#modal-settings-nav`),a=document.querySelector(`#modal-settings-content`);i&&a&&(i.innerHTML=b.map(e=>`<button class="codex-tab ${e.id===n?`is-active`:``}" data-mtab="${e.id}">${l(e.icon,13)} ${d(e.label)}</button>`).join(``),a.innerHTML=w(n),i.querySelectorAll(`[data-mtab]`).forEach(e=>{e.addEventListener(`click`,()=>{n=e.dataset.mtab??`graphics`,t.click(),r()})}),T(a,e,r))};r()}function O(){return[[`settings.hotkeyCamera`,Object.keys(r).map(S).join(` `)+` / ↑↓←→`],[`settings.hotkeyMove`,d(`battle.right`)+` / `+S(`move`)],[`settings.hotkeyAttack`,S(`attack`)],[`settings.hotkeyAttackMove`,S(`attack_move`)],[`settings.hotkeyStop`,S(`stop`)],[`settings.hotkeyHold`,S(`hold`)],[`settings.hotkeyPatrol`,S(`patrol`)],[`commands.formations`,`Shift + `+S(`formation`)+` / `+S(`formation`)],[`settings.hotkeyAbility`,o.map(S).join(` / `)],[`battle.subgroup`,S(`subgroup`)],[`settings.hotkeyIdle`,S(`idle`)],[`settings.hotkeyArmy`,S(`army`)],[`battle.home`,S(`home`)],[`battle.pause`,S(`pause`)],[`battle.scores`,S(`scores`)],[`hud.chat`,S(`chat`)+` / Shift + `+S(`chat`)],...k()]}function k(){return[[`battle.face`,d(`battle.drag`)],[`settings.hotkeyGroups`,`Ctrl + 1–9`],[`battle.append`,`Shift + 1–9`],[`battle.focus`,`1–9 × 2`],[`settings.hotkeyMenu`,`Esc`],[`settings.hotkeyPing`,`Alt + `+d(`battle.click`)]]}export{T as bindSettingsPanel,O as matchBindings,E as mountSettings,D as openInGameSettings,w as settingsPanelHtml};
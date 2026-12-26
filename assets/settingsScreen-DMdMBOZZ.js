import{A as e,E as t,F as n,I as r,L as i,M as a,N as o,P as s,Qn as c,R as l,U as u,Xn as d,Zn as f,_ as p,j as m,m as h,v as g,x as _,y as v,z as y}from"./index-CbaDnaeY.js";var b=[{id:`graphics`,labelKey:`settings.graphics`,icon:`sun`},{id:`interface`,labelKey:`settings.interface`,icon:`layout`},{id:`audio`,labelKey:`settings.audio`,icon:`sound`},{id:`gameplay`,labelKey:`settings.gameplay`,icon:`skirmish`},{id:`language`,labelKey:`settings.language`,icon:`language`},{id:`controls`,labelKey:`settings.controls`,icon:`keyboard`}].map(e=>({id:e.id,label:e.labelKey,icon:e.icon}));function x(){return[...Object.keys(r).map((e,t)=>[e,c(`settings.hotkeyCamera`)+` `+[`↑`,`←`,`↓`,`→`][t]]),[`home`,c(`battle.home`)],[`alert`,c(`settings.lastAlert`)],[`army`,c(`settings.hotkeyArmy`)],[`idle`,c(`settings.hotkeyIdle`)],[`subgroup`,c(`battle.subgroup`)],[`pause`,c(`battle.pause`)],[`practice`,c(`practice.start`)],[`quickSave`,c(`saves.quick`)],[`quickLoad`,c(`saves.quickLoad`)],[`scores`,c(`battle.scores`)],[`chat`,c(`hud.chat`)],[`help`,c(`settings.help`)],...Object.entries({move:`move`,attack:`attack`,attack_move:`attackMove`,stop:`stop`,hold:`hold`,patrol:`patrol`,formation:`formations`,stance_aggressive:`aggressive`,stance_defensive:`defensive`,stance_stand:`standGround`,stance_hold_fire:`holdFire`,gate:`openGate`}).map(([e,t])=>[e,c(`commands.`+t)]),[`rotateLeft`,c(`settings.rotate`)+` ↶`],[`rotateRight`,c(`settings.rotate`)+` ↷`],...o.map((e,t)=>[e,c(`settings.hotkeyAbility`)+` `+(t+1)]),...n.map((e,t)=>[e,c(`settings.hotkeyBuild`)+` `+(t+1)])]}function S(t){let n=y(e().bindings[t]);return n?(t===`army`?`Ctrl + `:``)+n:`—`}function C(e,t,n,r,i,a,o=`%`){return`<div class="setting-line">
    <div class="setting-copy"><label>${c(e)}</label><small>${Math.round(t*100)}${o}</small></div>
    <input class="range" aria-label="${c(e)}" type="range" min="${n}" max="${r}" step="${i}" value="${t}" data-setting="${a}">
  </div>`}function w(t){let n=e();if(t===`interface`)return`<div class="panel interface-panel">
      <div class="panel-head">${u(`layout`,16)}<h2>${c(`settings.interface`)}</h2></div>
      <div class="panel-body settings-grid">
        ${C(`settings.uiScale`,n.uiScale,.8,1.15,.05,`uiScale`)}
        ${C(`settings.textScale`,n.textScale,.85,1.15,.05,`textScale`)}
        ${C(`settings.hudOpacity`,n.hudOpacity,.55,1,.05,`hudOpacity`)}
        ${[`confirmLeft`,`repeatBuild`,`confirmMouse`].map(e=>`<label class="checkbox"><input type="checkbox" data-check="${e}" ${n[e]?`checked`:``}> ${c(`settings.`+e)}</label>`).join(``)}
      </div>
    </div>`;if(t===`graphics`)return`<div class="panel">
      <div class="panel-head">${u(`sun`,16)}<h2>${c(`settings.graphics`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${c(`settings.quality`)}</label><small>${c(`settings.shadows`)} · ${c(`settings.particles`)}</small></div>
          <div class="seg" data-quality>
            ${[`low`,`medium`,`high`,`ultra`].map(e=>`<button data-value="${e}" class="${n.quality===e?`is-active`:``}">${c(`settings.quality${e[0].toUpperCase()}${e.slice(1)}`)}</button>`).join(``)}
          </div>
        </div>
        <div class="setting-line">
          <div class="setting-copy"><label for="fps-cap">${c(`settings.fpsCap`)}</label><small>${n.fpsCap?n.fpsCap+` FPS`:c(`settings.uncapped`)}</small></div>
          <input class="range" type="range" id="fps-cap" min="30" max="240" step="1" value="${n.fpsCap||120}" data-setting="fpsCap" ${n.fpsCap?``:`disabled`}>
          <label class="checkbox"><input id="uncapped" type="checkbox" ${n.fpsCap?``:`checked`}> ${c(`settings.uncapped`)}</label>
        </div>
        ${C(`settings.renderScale`,n.renderScale,.5,1.5,.05,`renderScale`)}
        <div class="setting-line full">
          <label>${c(`settings.shadowSize`)}</label>
          <div class="seg" data-shadow-size>${[512,1024,2048,4096].map(e=>`<button data-size="${e}" class="${n.shadowSize===e?`is-active`:``}" ${n.shadows?``:`disabled`}>${e}</button>`).join(``)}</div>
        </div>
        <label class="checkbox"><input type="checkbox" data-check="grassMotion" ${n.grassMotion?`checked`:``}> ${c(`settings.grassMotion`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="shadows" ${n.shadows?`checked`:``}> ${c(`settings.shadows`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="particles" ${n.particles?`checked`:``}> ${c(`settings.particles`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="showFps" ${n.showFps?`checked`:``}> ${c(`settings.showFps`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${n.healthBars?`checked`:``}> ${c(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <button class="btn btn-ghost" id="toggle-fullscreen">${u(`fullscreen`,14)} ${c(`settings.fullscreen`)}</button>
        </div>
      </div>
    </div>`;if(t===`audio`){let e=e=>{let t=c(`settings.`+e),r=c(`settings.listen`)+` · `+t;return`<div class="mix-channel">
        ${C(`settings.`+e,n[e],0,1,.01,e)}
        <button class="btn btn-ghost mix-preview" id="test-${e===`interfaceVolume`?`audio`:e}"
          data-preview="${e}" aria-label="${h(r)}" title="${h(r)}">${u(`sound`,16)}</button>
      </div>`};return`<div class="panel audio-panel">
      <div class="panel-head">${u(`sound`,16)}<h2>${c(`settings.audio`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="full">${C(`settings.masterVolume`,n.master,0,1,.01,`master`)}</div>
        ${C(`settings.musicVolume`,n.music,0,1,.01,`music`)}
        ${C(`settings.sfxVolume`,n.sfx,0,1,.01,`sfx`)}
        <div class="mix-heading full">${u(`sound`,15)}<span>${c(`settings.mixHint`)}</span></div>
        ${e(`combat`)}${e(`interfaceVolume`)}
        ${e(`footsteps`)}${e(`mounts`)}
        ${e(`ambience`)}${e(`stereoWidth`)}
      </div>
    </div>`}return t===`gameplay`?`<div class="panel">
      <div class="panel-head">${u(`skirmish`,16)}<h2>${c(`settings.gameplay`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${c(`settings.cameraSpeed`)}</label><small>${Math.round(n.cameraSpeed)}</small></div>
          <input class="range" type="range" min="25" max="100" step="1" value="${n.cameraSpeed}" data-setting="cameraSpeed">
        </div>
        <label class="checkbox"><input type="checkbox" data-check="aiChat" ${n.aiChat?`checked`:``}> ${c(`battle.aiChat`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="edgeScroll" ${n.edgeScroll?`checked`:``}> ${c(`settings.edgeScroll`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${n.healthBars?`checked`:``}> ${c(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <label>${c(`settings.playerName`)}</label>
          <input class="input" type="text" maxlength="20" value="${h(n.playerName)}" data-setting="playerName">
        </div>
        <div class="setting-line full">
          <span class="small muted">${c(`settings.controlsHint`,{keys:Object.keys(r).map(S).join(` `)})}</span>
        </div>
      </div>
    </div>`:t===`language`?`<div class="panel">
      <div class="panel-head">${u(`language`,16)}<h2>${c(`settings.language`)}</h2></div>
      <div class="panel-body" style="display:flex;flex-direction:column;gap:10px">
        <p class="small muted" style="margin:0 0 4px">${c(`settings.languageDesc`)}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${d.map(e=>`<button class="chapter-btn ${e.code===f()?`is-active`:``}" data-locale="${e.code}" style="grid-template-columns:1fr">
              <span>
                <span class="ch-title">${e.nativeName}</span>
                <span class="ch-faction">${e.englishName}</span>
              </span>
              ${e.code===f()?u(`check`,18):``}
            </button>`).join(``)}
        </div>
      </div>
    </div>`:`<div class="panel controls-panel">
    <div class="panel-head">${u(`settings`,16)}<h2>${c(`settings.hotkeys`)}</h2>
      <button class="btn btn-ghost btn-sm" id="reset-keys">${c(`settings.resetKeys`)}</button>
    </div>
    <div class="panel-body">
      <p class="binding-help">${c(`settings.bindingHelp`)}</p>
      <div class="keybinds">${x().map(([e,t])=>`<div class="keybind-row">
        <span>${h(t)}</span><button type="button" class="bind-key" data-bind="${e}" aria-label="${h(t)}">${S(e)}</button>
      </div>`).join(``)}</div>
      <h3>${c(`settings.fixed`)}</h3>
      <div class="keybinds">${k().map(([e,t])=>`<div class="keybind-row"><span>${c(e)}</span><kbd>${t}</kbd></div>`).join(``)}</div>
    </div>
  </div>`}function T(n,r,o){n.querySelector(`#reset-keys`)?.addEventListener(`click`,()=>{a({bindings:{...l}}),r.session?.applySettings(),o()}),v(`[data-bind]`,n).forEach(t=>{let n=t.dataset.bind,o=()=>{t.textContent=S(n),t.classList.remove(`listening`)};t.addEventListener(`click`,()=>{t.focus(),t.classList.add(`listening`),t.textContent=c(`settings.keyPrompt`)}),t.addEventListener(`blur`,o),t.addEventListener(`keydown`,l=>{if(!t.classList.contains(`listening`)||(l.stopPropagation(),l.preventDefault(),l.repeat))return;if(l.code===`Escape`)return o();if([`Control`,`Shift`,`Alt`,`Meta`].includes(l.key))return;let u=[`Backspace`,`Delete`].includes(l.code)?``:l.code;if(u&&(!s(u)||l.altKey||l.shiftKey||(l.ctrlKey||l.metaKey)&&n!==`army`)){_(c(`settings.hotkeys`),c(`settings.keyInvalid`),`info`,`lock`);return}let d=e().bindings,f=i(d,n,u);if(f){let e=x().find(([e])=>e===f)?.[1];_(c(`settings.keyTaken`),y(u)+` / `+e,`info`,`lock`,1450)}else a({bindings:{...d,[n]:u}}),r.session?.applySettings(),o()})}),n.querySelector(`#uncapped`)?.addEventListener(`change`,e=>{a({fpsCap:e.currentTarget.checked?0:120}),o()}),v(`[data-size]`,n).forEach(e=>e.addEventListener(`click`,()=>{a({shadowSize:Number(e.dataset.size)}),r.session?.applySettings(),o()})),v(`[data-quality] button`,n).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.value;a({quality:n,shadows:n!==`low`,particles:n!==`low`,grassMotion:n!==`low`,shadowSize:{low:512,medium:1024,high:2048,ultra:4096}[n],renderScale:{low:.75,medium:.9,high:1,ultra:1.1}[n]}),r.session?.applySettings(),t.click(),o()})}),v(`[data-check]`,n).forEach(e=>{e.addEventListener(`change`,()=>{let n=e.dataset.check;a({[n]:e.checked}),n===`shadows`&&o(),r.session?.applySettings(),t.click()})}),v(`[data-setting]`,n).forEach(e=>{e.addEventListener(`input`,()=>{let n=e.dataset.setting,i=e.type===`range`?e.valueAsNumber:e.value,o=e.closest(`.setting-line`)?.querySelector(`small`);o&&typeof i==`number`&&(o.textContent=n===`fpsCap`?i+` FPS`:n===`cameraSpeed`?String(i):Math.round(100*i)+`%`),a({[n]:i}),e.closest(`.audio-panel`)&&t.applyVolumes(),n===`cameraSpeed`&&r.session?.setCameraSpeed(Number(i))}),e.addEventListener(`change`,()=>{e.dataset.setting===`renderScale`&&r.session?.applySettings(),e.dataset.setting===`playerName`&&e.value.trim()&&_(c(`common.saved`),c(`settings.saved`),`success`,`check`,1800)})}),v(`[data-locale]`,n).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.locale;if(t&&(r.setLanguage(t),r.session)){o();let e=n.closest?.(`.modal`)?.querySelector(`.panel-head h2`);e&&(e.textContent=c(`settings.title`))}})}),n.querySelector(`#toggle-fullscreen`)?.addEventListener(`click`,()=>{r.toggleFullscreen()}),v(`[data-preview]`,n).forEach(e=>{e.addEventListener(`click`,()=>t.preview(e.dataset.preview))})}function E(e,n){let r=`graphics`;n.innerHTML=`
    <section class="screen settings-screen">
      <header class="screen-header">
        <button class="back-btn" id="settings-back">${u(`back`,15)} ${c(`common.back`)}</button>
        <div class="header-title">
          <p class="eyebrow">${c(`app.title`)}</p>
          <h1>${c(`settings.title`)}</h1>
        </div>
        <div class="header-actions">
          <button class="btn btn-ghost btn-sm" id="reset-settings">${u(`refresh`,13)} ${c(`settings.resetDefaults`)}</button>
        </div>
      </header>
      <div class="settings-layout">
        <nav class="settings-nav" id="settings-nav">
          ${b.map(e=>`<button data-tab="${e.id}" class="${e.id===r?`is-active`:``}">${u(e.icon,16)} ${c(e.label)}</button>`).join(``)}
        </nav>
        <div class="settings-content" id="settings-content"></div>
      </div>
    </section>`;function i(){let t=g(`#settings-content`);t.innerHTML=`${w(r)}
      <div class="settings-footer">
        <button class="btn btn-ghost" id="settings-done">${c(`common.close`)}</button>
      </div>`,T(t,e,i),g(`#settings-done`).addEventListener(`click`,()=>{e.navigate(`menu`)}),v(`#settings-nav [data-tab]`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.tab===r)})}return v(`#settings-nav [data-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.tab??`graphics`,t.click(),i()})}),g(`#settings-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),g(`#reset-settings`).addEventListener(`click`,()=>{m(),e.session?.applySettings(),t.applyVolumes(),i(),_(c(`common.saved`),c(`settings.saved`),`success`,`check`)}),i(),()=>{}}function D(e){let n=`graphics`;p(c(`settings.title`),`<div id="modal-settings-nav" class="codex-tabs" style="margin-bottom:12px"></div><div id="modal-settings-content"></div>`,[],{wide:!0,iconName:`settings`});let r=()=>{let i=document.querySelector(`#modal-settings-nav`),a=document.querySelector(`#modal-settings-content`);i&&a&&(i.innerHTML=b.map(e=>`<button class="codex-tab ${e.id===n?`is-active`:``}" data-mtab="${e.id}">${u(e.icon,13)} ${c(e.label)}</button>`).join(``),a.innerHTML=w(n),i.querySelectorAll(`[data-mtab]`).forEach(e=>{e.addEventListener(`click`,()=>{n=e.dataset.mtab??`graphics`,t.click(),r()})}),T(a,e,r))};r()}function O(){return[[`settings.hotkeyCamera`,Object.keys(r).map(S).join(` `)+` / ↑↓←→`],[`settings.hotkeyMove`,c(`battle.right`)+` / `+S(`move`)],[`settings.hotkeyAttack`,S(`attack`)],[`settings.hotkeyAttackMove`,S(`attack_move`)],[`settings.hotkeyStop`,S(`stop`)],[`settings.hotkeyHold`,S(`hold`)],[`settings.hotkeyPatrol`,S(`patrol`)],[`commands.formations`,`Shift + `+S(`formation`)+` / `+S(`formation`)],[`settings.hotkeyAbility`,o.map(S).join(` / `)],[`battle.subgroup`,S(`subgroup`)],[`settings.hotkeyIdle`,S(`idle`)],[`settings.hotkeyArmy`,S(`army`)],[`battle.home`,S(`home`)],[`battle.pause`,S(`pause`)],[`battle.scores`,S(`scores`)],[`hud.chat`,S(`chat`)+` / Shift + `+S(`chat`)],...k()]}function k(){return[[`battle.face`,c(`battle.drag`)],[`settings.hotkeyGroups`,`Ctrl + 1–9`],[`battle.append`,`Shift + 1–9`],[`battle.focus`,`1–9 × 2`],[`settings.hotkeyMenu`,`Esc`],[`settings.hotkeyPing`,`Alt + `+c(`battle.click`)]]}export{T as bindSettingsPanel,O as matchBindings,E as mountSettings,D as openInGameSettings,w as settingsPanelHtml};
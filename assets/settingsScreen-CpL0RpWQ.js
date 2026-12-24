import{A as e,E as t,F as n,Hr as r,I as i,L as a,M as o,N as s,P as c,R as l,U as u,Ur as d,Wr as f,_ as p,j as m,m as h,v as g,x as _,y as v,z as y}from"./index-CkpItkz_.js";var b=[{id:`graphics`,labelKey:`settings.graphics`,icon:`sun`},{id:`interface`,labelKey:`settings.interface`,icon:`layout`},{id:`audio`,labelKey:`settings.audio`,icon:`sound`},{id:`gameplay`,labelKey:`settings.gameplay`,icon:`skirmish`},{id:`language`,labelKey:`settings.language`,icon:`language`},{id:`controls`,labelKey:`settings.controls`,icon:`keyboard`}].map(e=>({id:e.id,label:e.labelKey,icon:e.icon}));function x(){return[...Object.keys(i).map((e,t)=>[e,f(`settings.hotkeyCamera`)+` `+[`↑`,`←`,`↓`,`→`][t]]),[`home`,f(`battle.home`)],[`alert`,f(`settings.lastAlert`)],[`army`,f(`settings.hotkeyArmy`)],[`idle`,f(`settings.hotkeyIdle`)],[`subgroup`,f(`battle.subgroup`)],[`pause`,f(`battle.pause`)],[`practice`,f(`practice.start`)],[`quickSave`,f(`saves.quick`)],[`quickLoad`,f(`saves.quickLoad`)],[`scores`,f(`battle.scores`)],[`chat`,f(`hud.chat`)],[`help`,f(`settings.help`)],...Object.entries({move:`move`,attack:`attack`,attack_move:`attackMove`,stop:`stop`,hold:`hold`,patrol:`patrol`,formation:`formations`,stance_aggressive:`aggressive`,stance_defensive:`defensive`,stance_stand:`standGround`,stance_hold_fire:`holdFire`,gate:`openGate`}).map(([e,t])=>[e,f(`commands.`+t)]),[`rotateLeft`,f(`settings.rotate`)+` ↶`],[`rotateRight`,f(`settings.rotate`)+` ↷`],...s.map((e,t)=>[e,f(`settings.hotkeyAbility`)+` `+(t+1)]),...n.map((e,t)=>[e,f(`settings.hotkeyBuild`)+` `+(t+1)])]}function S(t){let n=y(e().bindings[t]);return n?(t===`army`?`Ctrl + `:``)+n:`—`}function C(e,t,n,r,i,a,o=`%`){return`<div class="setting-line">
    <div class="setting-copy"><label>${f(e)}</label><small>${Math.round(t*100)}${o}</small></div>
    <input class="range" aria-label="${f(e)}" type="range" min="${n}" max="${r}" step="${i}" value="${t}" data-setting="${a}">
  </div>`}function w(t){let n=e();if(t===`interface`)return`<div class="panel interface-panel">
      <div class="panel-head">${u(`layout`,16)}<h2>${f(`settings.interface`)}</h2></div>
      <div class="panel-body settings-grid">
        ${C(`settings.uiScale`,n.uiScale,.8,1.15,.05,`uiScale`)}
        ${C(`settings.textScale`,n.textScale,.85,1.15,.05,`textScale`)}
        ${C(`settings.hudOpacity`,n.hudOpacity,.55,1,.05,`hudOpacity`)}
        ${[`confirmLeft`,`repeatBuild`,`confirmMouse`].map(e=>`<label class="checkbox"><input type="checkbox" data-check="${e}" ${n[e]?`checked`:``}> ${f(`settings.`+e)}</label>`).join(``)}
      </div>
    </div>`;if(t===`graphics`)return`<div class="panel">
      <div class="panel-head">${u(`sun`,16)}<h2>${f(`settings.graphics`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${f(`settings.quality`)}</label><small>${f(`settings.shadows`)} · ${f(`settings.particles`)}</small></div>
          <div class="seg" data-quality>
            ${[`low`,`medium`,`high`,`ultra`].map(e=>`<button data-value="${e}" class="${n.quality===e?`is-active`:``}">${f(`settings.quality${e[0].toUpperCase()}${e.slice(1)}`)}</button>`).join(``)}
          </div>
        </div>
        <div class="setting-line">
          <div class="setting-copy"><label for="fps-cap">${f(`settings.fpsCap`)}</label><small>${n.fpsCap?n.fpsCap+` FPS`:f(`settings.uncapped`)}</small></div>
          <input class="range" type="range" id="fps-cap" min="30" max="240" step="1" value="${n.fpsCap||120}" data-setting="fpsCap" ${n.fpsCap?``:`disabled`}>
          <label class="checkbox"><input id="uncapped" type="checkbox" ${n.fpsCap?``:`checked`}> ${f(`settings.uncapped`)}</label>
        </div>
        ${C(`settings.renderScale`,n.renderScale,.5,1.5,.05,`renderScale`)}
        <div class="setting-line full">
          <label>${f(`settings.shadowSize`)}</label>
          <div class="seg" data-shadow-size>${[512,1024,2048,4096].map(e=>`<button data-size="${e}" class="${n.shadowSize===e?`is-active`:``}" ${n.shadows?``:`disabled`}>${e}</button>`).join(``)}</div>
        </div>
        <label class="checkbox"><input type="checkbox" data-check="grassMotion" ${n.grassMotion?`checked`:``}> ${f(`settings.grassMotion`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="shadows" ${n.shadows?`checked`:``}> ${f(`settings.shadows`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="particles" ${n.particles?`checked`:``}> ${f(`settings.particles`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="showFps" ${n.showFps?`checked`:``}> ${f(`settings.showFps`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${n.healthBars?`checked`:``}> ${f(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <button class="btn btn-ghost" id="toggle-fullscreen">${u(`fullscreen`,14)} ${f(`settings.fullscreen`)}</button>
        </div>
      </div>
    </div>`;if(t===`audio`){let e=e=>{let t=f(`settings.`+e),r=f(`settings.listen`)+` · `+t;return`<div class="mix-channel">
        ${C(`settings.`+e,n[e],0,1,.01,e)}
        <button class="btn btn-ghost mix-preview" id="test-${e===`interfaceVolume`?`audio`:e}"
          data-preview="${e}" aria-label="${h(r)}" title="${h(r)}">${u(`sound`,16)}</button>
      </div>`};return`<div class="panel audio-panel">
      <div class="panel-head">${u(`sound`,16)}<h2>${f(`settings.audio`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="full">${C(`settings.masterVolume`,n.master,0,1,.01,`master`)}</div>
        ${C(`settings.musicVolume`,n.music,0,1,.01,`music`)}
        ${C(`settings.sfxVolume`,n.sfx,0,1,.01,`sfx`)}
        <div class="mix-heading full">${u(`sound`,15)}<span>${f(`settings.mixHint`)}</span></div>
        ${e(`combat`)}${e(`interfaceVolume`)}
        ${e(`footsteps`)}${e(`mounts`)}
        ${e(`ambience`)}${e(`stereoWidth`)}
      </div>
    </div>`}return t===`gameplay`?`<div class="panel">
      <div class="panel-head">${u(`skirmish`,16)}<h2>${f(`settings.gameplay`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${f(`settings.cameraSpeed`)}</label><small>${Math.round(n.cameraSpeed)}</small></div>
          <input class="range" type="range" min="25" max="100" step="1" value="${n.cameraSpeed}" data-setting="cameraSpeed">
        </div>
        <label class="checkbox"><input type="checkbox" data-check="aiChat" ${n.aiChat?`checked`:``}> ${f(`battle.aiChat`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="edgeScroll" ${n.edgeScroll?`checked`:``}> ${f(`settings.edgeScroll`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${n.healthBars?`checked`:``}> ${f(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <label>${f(`settings.playerName`)}</label>
          <input class="input" type="text" maxlength="20" value="${h(n.playerName)}" data-setting="playerName">
        </div>
        <div class="setting-line full">
          <span class="small muted">${f(`settings.controlsHint`,{keys:Object.keys(i).map(S).join(` `)})}</span>
        </div>
      </div>
    </div>`:t===`language`?`<div class="panel">
      <div class="panel-head">${u(`language`,16)}<h2>${f(`settings.language`)}</h2></div>
      <div class="panel-body" style="display:flex;flex-direction:column;gap:10px">
        <p class="small muted" style="margin:0 0 4px">${f(`settings.languageDesc`)}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${r.map(e=>`<button class="chapter-btn ${e.code===d()?`is-active`:``}" data-locale="${e.code}" style="grid-template-columns:1fr">
              <span>
                <span class="ch-title">${e.nativeName}</span>
                <span class="ch-faction">${e.englishName}</span>
              </span>
              ${e.code===d()?u(`check`,18):``}
            </button>`).join(``)}
        </div>
      </div>
    </div>`:`<div class="panel controls-panel">
    <div class="panel-head">${u(`settings`,16)}<h2>${f(`settings.hotkeys`)}</h2>
      <button class="btn btn-ghost btn-sm" id="reset-keys">${f(`settings.resetKeys`)}</button>
    </div>
    <div class="panel-body">
      <p class="binding-help">${f(`settings.bindingHelp`)}</p>
      <div class="keybinds">${x().map(([e,t])=>`<div class="keybind-row">
        <span>${h(t)}</span><button type="button" class="bind-key" data-bind="${e}" aria-label="${h(t)}">${S(e)}</button>
      </div>`).join(``)}</div>
      <h3>${f(`settings.fixed`)}</h3>
      <div class="keybinds">${k().map(([e,t])=>`<div class="keybind-row"><span>${f(e)}</span><kbd>${t}</kbd></div>`).join(``)}</div>
    </div>
  </div>`}function T(n,r,i){n.querySelector(`#reset-keys`)?.addEventListener(`click`,()=>{o({bindings:{...l}}),r.session?.applySettings(),i()}),v(`[data-bind]`,n).forEach(t=>{let n=t.dataset.bind,i=()=>{t.textContent=S(n),t.classList.remove(`listening`)};t.addEventListener(`click`,()=>{t.focus(),t.classList.add(`listening`),t.textContent=f(`settings.keyPrompt`)}),t.addEventListener(`blur`,i),t.addEventListener(`keydown`,s=>{if(!t.classList.contains(`listening`)||(s.stopPropagation(),s.preventDefault(),s.repeat))return;if(s.code===`Escape`)return i();if([`Control`,`Shift`,`Alt`,`Meta`].includes(s.key))return;let l=[`Backspace`,`Delete`].includes(s.code)?``:s.code;if(l&&(!c(l)||s.altKey||s.shiftKey||(s.ctrlKey||s.metaKey)&&n!==`army`)){_(f(`settings.hotkeys`),f(`settings.keyInvalid`),`info`,`lock`);return}let u=e().bindings,d=a(u,n,l);if(d){let e=x().find(([e])=>e===d)?.[1];_(f(`settings.keyTaken`),y(l)+` / `+e,`info`,`lock`,1450)}else o({bindings:{...u,[n]:l}}),r.session?.applySettings(),i()})}),n.querySelector(`#uncapped`)?.addEventListener(`change`,e=>{o({fpsCap:e.currentTarget.checked?0:120}),i()}),v(`[data-size]`,n).forEach(e=>e.addEventListener(`click`,()=>{o({shadowSize:Number(e.dataset.size)}),r.session?.applySettings(),i()})),v(`[data-quality] button`,n).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.value;o({quality:n,shadows:n!==`low`,particles:n!==`low`,grassMotion:n!==`low`,shadowSize:{low:512,medium:1024,high:2048,ultra:4096}[n],renderScale:{low:.75,medium:.9,high:1,ultra:1.1}[n]}),r.session?.applySettings(),t.click(),i()})}),v(`[data-check]`,n).forEach(e=>{e.addEventListener(`change`,()=>{let n=e.dataset.check;o({[n]:e.checked}),n===`shadows`&&i(),r.session?.applySettings(),t.click()})}),v(`[data-setting]`,n).forEach(e=>{e.addEventListener(`input`,()=>{let n=e.dataset.setting,i=e.type===`range`?e.valueAsNumber:e.value,a=e.closest(`.setting-line`)?.querySelector(`small`);a&&typeof i==`number`&&(a.textContent=n===`fpsCap`?i+` FPS`:n===`cameraSpeed`?String(i):Math.round(100*i)+`%`),o({[n]:i}),e.closest(`.audio-panel`)&&t.applyVolumes(),n===`cameraSpeed`&&r.session?.setCameraSpeed(Number(i))}),e.addEventListener(`change`,()=>{e.dataset.setting===`renderScale`&&r.session?.applySettings(),e.dataset.setting===`playerName`&&e.value.trim()&&_(f(`common.saved`),f(`settings.saved`),`success`,`check`,1800)})}),v(`[data-locale]`,n).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.locale;if(t&&(r.setLanguage(t),r.session)){i();let e=n.closest?.(`.modal`)?.querySelector(`.panel-head h2`);e&&(e.textContent=f(`settings.title`))}})}),n.querySelector(`#toggle-fullscreen`)?.addEventListener(`click`,()=>{r.toggleFullscreen()}),v(`[data-preview]`,n).forEach(e=>{e.addEventListener(`click`,()=>t.preview(e.dataset.preview))})}function E(e,n){let r=`graphics`;n.innerHTML=`
    <section class="screen settings-screen">
      <header class="screen-header">
        <button class="back-btn" id="settings-back">${u(`back`,15)} ${f(`common.back`)}</button>
        <div class="header-title">
          <p class="eyebrow">${f(`app.title`)}</p>
          <h1>${f(`settings.title`)}</h1>
        </div>
        <div class="header-actions">
          <button class="btn btn-ghost btn-sm" id="reset-settings">${u(`refresh`,13)} ${f(`settings.resetDefaults`)}</button>
        </div>
      </header>
      <div class="settings-layout">
        <nav class="settings-nav" id="settings-nav">
          ${b.map(e=>`<button data-tab="${e.id}" class="${e.id===r?`is-active`:``}">${u(e.icon,16)} ${f(e.label)}</button>`).join(``)}
        </nav>
        <div class="settings-content" id="settings-content"></div>
      </div>
    </section>`;function i(){let t=g(`#settings-content`);t.innerHTML=`${w(r)}
      <div class="settings-footer">
        <button class="btn btn-ghost" id="settings-done">${f(`common.close`)}</button>
      </div>`,T(t,e,i),g(`#settings-done`).addEventListener(`click`,()=>{e.navigate(`menu`)}),v(`#settings-nav [data-tab]`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.tab===r)})}return v(`#settings-nav [data-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.tab??`graphics`,t.click(),i()})}),g(`#settings-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),g(`#reset-settings`).addEventListener(`click`,()=>{m(),e.session?.applySettings(),t.applyVolumes(),i(),_(f(`common.saved`),f(`settings.saved`),`success`,`check`)}),i(),()=>{}}function D(e){let n=`graphics`;p(f(`settings.title`),`<div id="modal-settings-nav" class="codex-tabs" style="margin-bottom:12px"></div><div id="modal-settings-content"></div>`,[],{wide:!0,iconName:`settings`});let r=()=>{let i=document.querySelector(`#modal-settings-nav`),a=document.querySelector(`#modal-settings-content`);i&&a&&(i.innerHTML=b.map(e=>`<button class="codex-tab ${e.id===n?`is-active`:``}" data-mtab="${e.id}">${u(e.icon,13)} ${f(e.label)}</button>`).join(``),a.innerHTML=w(n),i.querySelectorAll(`[data-mtab]`).forEach(e=>{e.addEventListener(`click`,()=>{n=e.dataset.mtab??`graphics`,t.click(),r()})}),T(a,e,r))};r()}function O(){return[[`settings.hotkeyCamera`,Object.keys(i).map(S).join(` `)+` / ↑↓←→`],[`settings.hotkeyMove`,f(`battle.right`)+` / `+S(`move`)],[`settings.hotkeyAttack`,S(`attack`)],[`settings.hotkeyAttackMove`,S(`attack_move`)],[`settings.hotkeyStop`,S(`stop`)],[`settings.hotkeyHold`,S(`hold`)],[`settings.hotkeyPatrol`,S(`patrol`)],[`commands.formations`,`Shift + `+S(`formation`)+` / `+S(`formation`)],[`settings.hotkeyAbility`,s.map(S).join(` / `)],[`battle.subgroup`,S(`subgroup`)],[`settings.hotkeyIdle`,S(`idle`)],[`settings.hotkeyArmy`,S(`army`)],[`battle.home`,S(`home`)],[`battle.pause`,S(`pause`)],[`battle.scores`,S(`scores`)],[`hud.chat`,S(`chat`)+` / Shift + `+S(`chat`)],...k()]}function k(){return[[`battle.face`,f(`battle.drag`)],[`settings.hotkeyGroups`,`Ctrl + 1–9`],[`battle.append`,`Shift + 1–9`],[`battle.focus`,`1–9 × 2`],[`settings.hotkeyMenu`,`Esc`],[`settings.hotkeyPing`,`Alt + `+f(`battle.click`)]]}export{T as bindSettingsPanel,O as matchBindings,E as mountSettings,D as openInGameSettings,w as settingsPanelHtml};
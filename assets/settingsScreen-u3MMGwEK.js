import{A as e,Cr as t,E as n,F as r,I as i,L as a,M as o,N as s,P as c,R as l,Sr as u,U as d,_ as f,j as p,m,v as h,wr as g,x as _,y as v,z as y}from"./index-H7LShPMR.js";var b=[{id:`graphics`,labelKey:`settings.graphics`,icon:`sun`},{id:`interface`,labelKey:`settings.interface`,icon:`layout`},{id:`audio`,labelKey:`settings.audio`,icon:`sound`},{id:`gameplay`,labelKey:`settings.gameplay`,icon:`skirmish`},{id:`language`,labelKey:`settings.language`,icon:`language`},{id:`controls`,labelKey:`settings.controls`,icon:`keyboard`}].map(e=>({id:e.id,label:e.labelKey,icon:e.icon}));function x(){return[...Object.keys(i).map((e,t)=>[e,g(`settings.hotkeyCamera`)+` `+[`↑`,`←`,`↓`,`→`][t]]),[`home`,g(`battle.home`)],[`alert`,g(`settings.lastAlert`)],[`army`,g(`settings.hotkeyArmy`)],[`idle`,g(`settings.hotkeyIdle`)],[`subgroup`,g(`battle.subgroup`)],[`pause`,g(`battle.pause`)],[`practice`,g(`practice.start`)],[`quickSave`,g(`saves.quick`)],[`quickLoad`,g(`saves.quickLoad`)],[`scores`,g(`battle.scores`)],[`chat`,g(`hud.chat`)],[`help`,g(`settings.help`)],...Object.entries({move:`move`,attack:`attack`,attack_move:`attackMove`,stop:`stop`,hold:`hold`,patrol:`patrol`,formation:`formations`,stance_aggressive:`aggressive`,stance_defensive:`defensive`,stance_stand:`standGround`,stance_hold_fire:`holdFire`,gate:`openGate`}).map(([e,t])=>[e,g(`commands.`+t)]),[`rotateLeft`,g(`settings.rotate`)+` ↶`],[`rotateRight`,g(`settings.rotate`)+` ↷`],...s.map((e,t)=>[e,g(`settings.hotkeyAbility`)+` `+(t+1)]),...r.map((e,t)=>[e,g(`settings.hotkeyBuild`)+` `+(t+1)])]}function S(t){let n=y(e().bindings[t]);return n?(t===`army`?`Ctrl + `:``)+n:`—`}function C(e,t,n,r,i,a,o=`%`){return`<div class="setting-line">
    <div class="setting-copy"><label>${g(e)}</label><small>${Math.round(t*100)}${o}</small></div>
    <input class="range" aria-label="${g(e)}" type="range" min="${n}" max="${r}" step="${i}" value="${t}" data-setting="${a}">
  </div>`}function w(n){let r=e();if(n===`interface`)return`<div class="panel interface-panel">
      <div class="panel-head">${d(`layout`,16)}<h2>${g(`settings.interface`)}</h2></div>
      <div class="panel-body settings-grid">
        ${C(`settings.uiScale`,r.uiScale,.8,1.15,.05,`uiScale`)}
        ${C(`settings.textScale`,r.textScale,.85,1.15,.05,`textScale`)}
        ${C(`settings.hudOpacity`,r.hudOpacity,.55,1,.05,`hudOpacity`)}
        ${[`confirmLeft`,`repeatBuild`,`confirmMouse`].map(e=>`<label class="checkbox"><input type="checkbox" data-check="${e}" ${r[e]?`checked`:``}> ${g(`settings.`+e)}</label>`).join(``)}
      </div>
    </div>`;if(n===`graphics`)return`<div class="panel">
      <div class="panel-head">${d(`sun`,16)}<h2>${g(`settings.graphics`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${g(`settings.quality`)}</label><small>${g(`settings.shadows`)} · ${g(`settings.particles`)}</small></div>
          <div class="seg" data-quality>
            ${[`low`,`medium`,`high`,`ultra`].map(e=>`<button data-value="${e}" class="${r.quality===e?`is-active`:``}">${g(`settings.quality${e[0].toUpperCase()}${e.slice(1)}`)}</button>`).join(``)}
          </div>
        </div>
        <div class="setting-line">
          <div class="setting-copy"><label for="fps-cap">${g(`settings.fpsCap`)}</label><small>${r.fpsCap?r.fpsCap+` FPS`:g(`settings.uncapped`)}</small></div>
          <input class="range" type="range" id="fps-cap" min="30" max="240" step="1" value="${r.fpsCap||120}" data-setting="fpsCap" ${r.fpsCap?``:`disabled`}>
          <label class="checkbox"><input id="uncapped" type="checkbox" ${r.fpsCap?``:`checked`}> ${g(`settings.uncapped`)}</label>
        </div>
        ${C(`settings.renderScale`,r.renderScale,.5,1.5,.05,`renderScale`)}
        <div class="setting-line full">
          <label>${g(`settings.shadowSize`)}</label>
          <div class="seg" data-shadow-size>${[512,1024,2048,4096].map(e=>`<button data-size="${e}" class="${r.shadowSize===e?`is-active`:``}" ${r.shadows?``:`disabled`}>${e}</button>`).join(``)}</div>
        </div>
        <label class="checkbox"><input type="checkbox" data-check="grassMotion" ${r.grassMotion?`checked`:``}> ${g(`settings.grassMotion`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="shadows" ${r.shadows?`checked`:``}> ${g(`settings.shadows`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="particles" ${r.particles?`checked`:``}> ${g(`settings.particles`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="showFps" ${r.showFps?`checked`:``}> ${g(`settings.showFps`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${r.healthBars?`checked`:``}> ${g(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <button class="btn btn-ghost" id="toggle-fullscreen">${d(`fullscreen`,14)} ${g(`settings.fullscreen`)}</button>
        </div>
      </div>
    </div>`;if(n===`audio`){let e=e=>{let t=g(`settings.`+e),n=g(`settings.listen`)+` · `+t;return`<div class="mix-channel">
        ${C(`settings.`+e,r[e],0,1,.01,e)}
        <button class="btn btn-ghost mix-preview" id="test-${e===`interfaceVolume`?`audio`:e}"
          data-preview="${e}" aria-label="${m(n)}" title="${m(n)}">${d(`sound`,16)}</button>
      </div>`};return`<div class="panel audio-panel">
      <div class="panel-head">${d(`sound`,16)}<h2>${g(`settings.audio`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="full">${C(`settings.masterVolume`,r.master,0,1,.01,`master`)}</div>
        ${C(`settings.musicVolume`,r.music,0,1,.01,`music`)}
        ${C(`settings.sfxVolume`,r.sfx,0,1,.01,`sfx`)}
        <div class="mix-heading full">${d(`sound`,15)}<span>${g(`settings.mixHint`)}</span></div>
        ${e(`combat`)}${e(`interfaceVolume`)}
        ${e(`footsteps`)}${e(`mounts`)}
        ${e(`ambience`)}${e(`stereoWidth`)}
      </div>
    </div>`}return n===`gameplay`?`<div class="panel">
      <div class="panel-head">${d(`skirmish`,16)}<h2>${g(`settings.gameplay`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${g(`settings.cameraSpeed`)}</label><small>${Math.round(r.cameraSpeed)}</small></div>
          <input class="range" type="range" min="25" max="100" step="1" value="${r.cameraSpeed}" data-setting="cameraSpeed">
        </div>
        <label class="checkbox"><input type="checkbox" data-check="aiChat" ${r.aiChat?`checked`:``}> ${g(`battle.aiChat`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="edgeScroll" ${r.edgeScroll?`checked`:``}> ${g(`settings.edgeScroll`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${r.healthBars?`checked`:``}> ${g(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <label>${g(`settings.playerName`)}</label>
          <input class="input" type="text" maxlength="20" value="${m(r.playerName)}" data-setting="playerName">
        </div>
        <div class="setting-line full">
          <span class="small muted">${g(`settings.controlsHint`,{keys:Object.keys(i).map(S).join(` `)})}</span>
        </div>
      </div>
    </div>`:n===`language`?`<div class="panel">
      <div class="panel-head">${d(`language`,16)}<h2>${g(`settings.language`)}</h2></div>
      <div class="panel-body" style="display:flex;flex-direction:column;gap:10px">
        <p class="small muted" style="margin:0 0 4px">${g(`settings.languageDesc`)}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${u.map(e=>`<button class="chapter-btn ${e.code===t()?`is-active`:``}" data-locale="${e.code}" style="grid-template-columns:1fr">
              <span>
                <span class="ch-title">${e.nativeName}</span>
                <span class="ch-faction">${e.englishName}</span>
              </span>
              ${e.code===t()?d(`check`,18):``}
            </button>`).join(``)}
        </div>
      </div>
    </div>`:`<div class="panel controls-panel">
    <div class="panel-head">${d(`settings`,16)}<h2>${g(`settings.hotkeys`)}</h2>
      <button class="btn btn-ghost btn-sm" id="reset-keys">${g(`settings.resetKeys`)}</button>
    </div>
    <div class="panel-body">
      <p class="binding-help">${g(`settings.bindingHelp`)}</p>
      <div class="keybinds">${x().map(([e,t])=>`<div class="keybind-row">
        <span>${m(t)}</span><button type="button" class="bind-key" data-bind="${e}" aria-label="${m(t)}">${S(e)}</button>
      </div>`).join(``)}</div>
      <h3>${g(`settings.fixed`)}</h3>
      <div class="keybinds">${k().map(([e,t])=>`<div class="keybind-row"><span>${g(e)}</span><kbd>${t}</kbd></div>`).join(``)}</div>
    </div>
  </div>`}function T(t,r,i){t.querySelector(`#reset-keys`)?.addEventListener(`click`,()=>{o({bindings:{...l}}),r.session?.applySettings(),i()}),v(`[data-bind]`,t).forEach(t=>{let n=t.dataset.bind,i=()=>{t.textContent=S(n),t.classList.remove(`listening`)};t.addEventListener(`click`,()=>{t.focus(),t.classList.add(`listening`),t.textContent=g(`settings.keyPrompt`)}),t.addEventListener(`blur`,i),t.addEventListener(`keydown`,s=>{if(!t.classList.contains(`listening`)||(s.stopPropagation(),s.preventDefault(),s.repeat))return;if(s.code===`Escape`)return i();if([`Control`,`Shift`,`Alt`,`Meta`].includes(s.key))return;let l=[`Backspace`,`Delete`].includes(s.code)?``:s.code;if(l&&(!c(l)||s.altKey||s.shiftKey||(s.ctrlKey||s.metaKey)&&n!==`army`)){_(g(`settings.hotkeys`),g(`settings.keyInvalid`),`info`,`lock`);return}let u=e().bindings,d=a(u,n,l);if(d){let e=x().find(([e])=>e===d)?.[1];_(g(`settings.keyTaken`),y(l)+` / `+e,`info`,`lock`,1450)}else o({bindings:{...u,[n]:l}}),r.session?.applySettings(),i()})}),t.querySelector(`#uncapped`)?.addEventListener(`change`,e=>{o({fpsCap:e.currentTarget.checked?0:120}),i()}),v(`[data-size]`,t).forEach(e=>e.addEventListener(`click`,()=>{o({shadowSize:Number(e.dataset.size)}),r.session?.applySettings(),i()})),v(`[data-quality] button`,t).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.value;o({quality:t,shadows:t!==`low`,particles:t!==`low`,grassMotion:t!==`low`,shadowSize:{low:512,medium:1024,high:2048,ultra:4096}[t],renderScale:{low:.75,medium:.9,high:1,ultra:1.1}[t]}),r.session?.applySettings(),n.click(),i()})}),v(`[data-check]`,t).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.check;o({[t]:e.checked}),t===`shadows`&&i(),r.session?.applySettings(),n.click()})}),v(`[data-setting]`,t).forEach(e=>{e.addEventListener(`input`,()=>{let t=e.dataset.setting,i=e.type===`range`?e.valueAsNumber:e.value,a=e.closest(`.setting-line`)?.querySelector(`small`);a&&typeof i==`number`&&(a.textContent=t===`fpsCap`?i+` FPS`:t===`cameraSpeed`?String(i):Math.round(100*i)+`%`),o({[t]:i}),e.closest(`.audio-panel`)&&n.applyVolumes(),t===`cameraSpeed`&&r.session?.setCameraSpeed(Number(i))}),e.addEventListener(`change`,()=>{e.dataset.setting===`renderScale`&&r.session?.applySettings(),e.dataset.setting===`playerName`&&e.value.trim()&&_(g(`common.saved`),g(`settings.saved`),`success`,`check`,1800)})}),v(`[data-locale]`,t).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.locale;if(n&&(r.setLanguage(n),r.session)){i();let e=t.closest?.(`.modal`)?.querySelector(`.panel-head h2`);e&&(e.textContent=g(`settings.title`))}})}),t.querySelector(`#toggle-fullscreen`)?.addEventListener(`click`,()=>{r.toggleFullscreen()}),v(`[data-preview]`,t).forEach(e=>{e.addEventListener(`click`,()=>n.preview(e.dataset.preview))})}function E(e,t){let r=`graphics`;t.innerHTML=`
    <section class="screen settings-screen">
      <header class="screen-header">
        <button class="back-btn" id="settings-back">${d(`back`,15)} ${g(`common.back`)}</button>
        <div class="header-title">
          <p class="eyebrow">${g(`app.title`)}</p>
          <h1>${g(`settings.title`)}</h1>
        </div>
        <div class="header-actions">
          <button class="btn btn-ghost btn-sm" id="reset-settings">${d(`refresh`,13)} ${g(`settings.resetDefaults`)}</button>
        </div>
      </header>
      <div class="settings-layout">
        <nav class="settings-nav" id="settings-nav">
          ${b.map(e=>`<button data-tab="${e.id}" class="${e.id===r?`is-active`:``}">${d(e.icon,16)} ${g(e.label)}</button>`).join(``)}
        </nav>
        <div class="settings-content" id="settings-content"></div>
      </div>
    </section>`;function i(){let t=h(`#settings-content`);t.innerHTML=`${w(r)}
      <div class="settings-footer">
        <button class="btn btn-ghost" id="settings-done">${g(`common.close`)}</button>
      </div>`,T(t,e,i),h(`#settings-done`).addEventListener(`click`,()=>{e.navigate(`menu`)}),v(`#settings-nav [data-tab]`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.tab===r)})}return v(`#settings-nav [data-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.tab??`graphics`,n.click(),i()})}),h(`#settings-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),h(`#reset-settings`).addEventListener(`click`,()=>{p(),e.session?.applySettings(),n.applyVolumes(),i(),_(g(`common.saved`),g(`settings.saved`),`success`,`check`)}),i(),()=>{}}function D(e){let t=`graphics`;f(g(`settings.title`),`<div id="modal-settings-nav" class="codex-tabs" style="margin-bottom:12px"></div><div id="modal-settings-content"></div>`,[],{wide:!0,iconName:`settings`});let r=()=>{let i=document.querySelector(`#modal-settings-nav`),a=document.querySelector(`#modal-settings-content`);i&&a&&(i.innerHTML=b.map(e=>`<button class="codex-tab ${e.id===t?`is-active`:``}" data-mtab="${e.id}">${d(e.icon,13)} ${g(e.label)}</button>`).join(``),a.innerHTML=w(t),i.querySelectorAll(`[data-mtab]`).forEach(e=>{e.addEventListener(`click`,()=>{t=e.dataset.mtab??`graphics`,n.click(),r()})}),T(a,e,r))};r()}function O(){return[[`settings.hotkeyCamera`,Object.keys(i).map(S).join(` `)+` / ↑↓←→`],[`settings.hotkeyMove`,g(`battle.right`)+` / `+S(`move`)],[`settings.hotkeyAttack`,S(`attack`)],[`settings.hotkeyAttackMove`,S(`attack_move`)],[`settings.hotkeyStop`,S(`stop`)],[`settings.hotkeyHold`,S(`hold`)],[`settings.hotkeyPatrol`,S(`patrol`)],[`commands.formations`,`Shift + `+S(`formation`)+` / `+S(`formation`)],[`settings.hotkeyAbility`,s.map(S).join(` / `)],[`battle.subgroup`,S(`subgroup`)],[`settings.hotkeyIdle`,S(`idle`)],[`settings.hotkeyArmy`,S(`army`)],[`battle.home`,S(`home`)],[`battle.pause`,S(`pause`)],[`battle.scores`,S(`scores`)],[`hud.chat`,S(`chat`)+` / Shift + `+S(`chat`)],...k()]}function k(){return[[`battle.face`,g(`battle.drag`)],[`settings.hotkeyGroups`,`Ctrl + 1–9`],[`battle.append`,`Shift + 1–9`],[`battle.focus`,`1–9 × 2`],[`settings.hotkeyMenu`,`Esc`],[`settings.hotkeyPing`,`Alt + `+g(`battle.click`)]]}export{T as bindSettingsPanel,O as matchBindings,E as mountSettings,D as openInGameSettings,w as settingsPanelHtml};
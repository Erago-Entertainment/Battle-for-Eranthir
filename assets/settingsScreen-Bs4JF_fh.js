import{A as e,Ar as t,E as n,F as r,I as i,L as a,M as o,N as s,Or as c,P as l,R as u,U as d,_ as f,j as p,kr as m,m as h,v as g,x as _,y as v,z as y}from"./index-CnpEYpI6.js";var b=[{id:`graphics`,labelKey:`settings.graphics`,icon:`sun`},{id:`interface`,labelKey:`settings.interface`,icon:`layout`},{id:`audio`,labelKey:`settings.audio`,icon:`sound`},{id:`gameplay`,labelKey:`settings.gameplay`,icon:`skirmish`},{id:`language`,labelKey:`settings.language`,icon:`language`},{id:`controls`,labelKey:`settings.controls`,icon:`keyboard`}].map(e=>({id:e.id,label:e.labelKey,icon:e.icon}));function x(){return[...Object.keys(i).map((e,n)=>[e,t(`settings.hotkeyCamera`)+` `+[`↑`,`←`,`↓`,`→`][n]]),[`home`,t(`battle.home`)],[`alert`,t(`settings.lastAlert`)],[`army`,t(`settings.hotkeyArmy`)],[`idle`,t(`settings.hotkeyIdle`)],[`subgroup`,t(`battle.subgroup`)],[`pause`,t(`battle.pause`)],[`practice`,t(`practice.start`)],[`quickSave`,t(`saves.quick`)],[`quickLoad`,t(`saves.quickLoad`)],[`scores`,t(`battle.scores`)],[`chat`,t(`hud.chat`)],[`help`,t(`settings.help`)],...Object.entries({move:`move`,attack:`attack`,attack_move:`attackMove`,stop:`stop`,hold:`hold`,patrol:`patrol`,formation:`formations`,stance_aggressive:`aggressive`,stance_defensive:`defensive`,stance_stand:`standGround`,stance_hold_fire:`holdFire`,gate:`openGate`}).map(([e,n])=>[e,t(`commands.`+n)]),[`rotateLeft`,t(`settings.rotate`)+` ↶`],[`rotateRight`,t(`settings.rotate`)+` ↷`],...s.map((e,n)=>[e,t(`settings.hotkeyAbility`)+` `+(n+1)]),...r.map((e,n)=>[e,t(`settings.hotkeyBuild`)+` `+(n+1)])]}function S(t){let n=y(e().bindings[t]);return n?(t===`army`?`Ctrl + `:``)+n:`—`}function C(e,n,r,i,a,o,s=`%`){return`<div class="setting-line">
    <div class="setting-copy"><label>${t(e)}</label><small>${Math.round(n*100)}${s}</small></div>
    <input class="range" aria-label="${t(e)}" type="range" min="${r}" max="${i}" step="${a}" value="${n}" data-setting="${o}">
  </div>`}function w(n){let r=e();if(n===`interface`)return`<div class="panel interface-panel">
      <div class="panel-head">${d(`layout`,16)}<h2>${t(`settings.interface`)}</h2></div>
      <div class="panel-body settings-grid">
        ${C(`settings.uiScale`,r.uiScale,.8,1.15,.05,`uiScale`)}
        ${C(`settings.textScale`,r.textScale,.85,1.15,.05,`textScale`)}
        ${C(`settings.hudOpacity`,r.hudOpacity,.55,1,.05,`hudOpacity`)}
        ${[`confirmLeft`,`repeatBuild`,`confirmMouse`].map(e=>`<label class="checkbox"><input type="checkbox" data-check="${e}" ${r[e]?`checked`:``}> ${t(`settings.`+e)}</label>`).join(``)}
      </div>
    </div>`;if(n===`graphics`)return`<div class="panel">
      <div class="panel-head">${d(`sun`,16)}<h2>${t(`settings.graphics`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${t(`settings.quality`)}</label><small>${t(`settings.shadows`)} · ${t(`settings.particles`)}</small></div>
          <div class="seg" data-quality>
            ${[`low`,`medium`,`high`,`ultra`].map(e=>`<button data-value="${e}" class="${r.quality===e?`is-active`:``}">${t(`settings.quality${e[0].toUpperCase()}${e.slice(1)}`)}</button>`).join(``)}
          </div>
        </div>
        <div class="setting-line">
          <div class="setting-copy"><label for="fps-cap">${t(`settings.fpsCap`)}</label><small>${r.fpsCap?r.fpsCap+` FPS`:t(`settings.uncapped`)}</small></div>
          <input class="range" type="range" id="fps-cap" min="30" max="240" step="1" value="${r.fpsCap||120}" data-setting="fpsCap" ${r.fpsCap?``:`disabled`}>
          <label class="checkbox"><input id="uncapped" type="checkbox" ${r.fpsCap?``:`checked`}> ${t(`settings.uncapped`)}</label>
        </div>
        ${C(`settings.renderScale`,r.renderScale,.5,1.5,.05,`renderScale`)}
        <div class="setting-line full">
          <label>${t(`settings.shadowSize`)}</label>
          <div class="seg" data-shadow-size>${[512,1024,2048,4096].map(e=>`<button data-size="${e}" class="${r.shadowSize===e?`is-active`:``}" ${r.shadows?``:`disabled`}>${e}</button>`).join(``)}</div>
        </div>
        <label class="checkbox"><input type="checkbox" data-check="grassMotion" ${r.grassMotion?`checked`:``}> ${t(`settings.grassMotion`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="shadows" ${r.shadows?`checked`:``}> ${t(`settings.shadows`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="particles" ${r.particles?`checked`:``}> ${t(`settings.particles`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="showFps" ${r.showFps?`checked`:``}> ${t(`settings.showFps`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${r.healthBars?`checked`:``}> ${t(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <button class="btn btn-ghost" id="toggle-fullscreen">${d(`fullscreen`,14)} ${t(`settings.fullscreen`)}</button>
        </div>
      </div>
    </div>`;if(n===`audio`){let e=e=>{let n=t(`settings.`+e),i=t(`settings.listen`)+` · `+n;return`<div class="mix-channel">
        ${C(`settings.`+e,r[e],0,1,.01,e)}
        <button class="btn btn-ghost mix-preview" id="test-${e===`interfaceVolume`?`audio`:e}"
          data-preview="${e}" aria-label="${h(i)}" title="${h(i)}">${d(`sound`,16)}</button>
      </div>`};return`<div class="panel audio-panel">
      <div class="panel-head">${d(`sound`,16)}<h2>${t(`settings.audio`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="full">${C(`settings.masterVolume`,r.master,0,1,.01,`master`)}</div>
        ${C(`settings.musicVolume`,r.music,0,1,.01,`music`)}
        ${C(`settings.sfxVolume`,r.sfx,0,1,.01,`sfx`)}
        <div class="mix-heading full">${d(`sound`,15)}<span>${t(`settings.mixHint`)}</span></div>
        ${e(`combat`)}${e(`interfaceVolume`)}
        ${e(`footsteps`)}${e(`mounts`)}
        ${e(`ambience`)}${e(`stereoWidth`)}
      </div>
    </div>`}return n===`gameplay`?`<div class="panel">
      <div class="panel-head">${d(`skirmish`,16)}<h2>${t(`settings.gameplay`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${t(`settings.cameraSpeed`)}</label><small>${Math.round(r.cameraSpeed)}</small></div>
          <input class="range" type="range" min="25" max="100" step="1" value="${r.cameraSpeed}" data-setting="cameraSpeed">
        </div>
        <label class="checkbox"><input type="checkbox" data-check="aiChat" ${r.aiChat?`checked`:``}> ${t(`battle.aiChat`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="edgeScroll" ${r.edgeScroll?`checked`:``}> ${t(`settings.edgeScroll`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${r.healthBars?`checked`:``}> ${t(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <label>${t(`settings.playerName`)}</label>
          <input class="input" type="text" maxlength="20" value="${h(r.playerName)}" data-setting="playerName">
        </div>
        <div class="setting-line full">
          <span class="small muted">${t(`settings.controlsHint`,{keys:Object.keys(i).map(S).join(` `)})}</span>
        </div>
      </div>
    </div>`:n===`language`?`<div class="panel">
      <div class="panel-head">${d(`language`,16)}<h2>${t(`settings.language`)}</h2></div>
      <div class="panel-body" style="display:flex;flex-direction:column;gap:10px">
        <p class="small muted" style="margin:0 0 4px">${t(`settings.languageDesc`)}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${c.map(e=>`<button class="chapter-btn ${e.code===m()?`is-active`:``}" data-locale="${e.code}" style="grid-template-columns:1fr">
              <span>
                <span class="ch-title">${e.nativeName}</span>
                <span class="ch-faction">${e.englishName}</span>
              </span>
              ${e.code===m()?d(`check`,18):``}
            </button>`).join(``)}
        </div>
      </div>
    </div>`:`<div class="panel controls-panel">
    <div class="panel-head">${d(`settings`,16)}<h2>${t(`settings.hotkeys`)}</h2>
      <button class="btn btn-ghost btn-sm" id="reset-keys">${t(`settings.resetKeys`)}</button>
    </div>
    <div class="panel-body">
      <p class="binding-help">${t(`settings.bindingHelp`)}</p>
      <div class="keybinds">${x().map(([e,t])=>`<div class="keybind-row">
        <span>${h(t)}</span><button type="button" class="bind-key" data-bind="${e}" aria-label="${h(t)}">${S(e)}</button>
      </div>`).join(``)}</div>
      <h3>${t(`settings.fixed`)}</h3>
      <div class="keybinds">${k().map(([e,n])=>`<div class="keybind-row"><span>${t(e)}</span><kbd>${n}</kbd></div>`).join(``)}</div>
    </div>
  </div>`}function T(r,i,s){r.querySelector(`#reset-keys`)?.addEventListener(`click`,()=>{o({bindings:{...u}}),i.session?.applySettings(),s()}),v(`[data-bind]`,r).forEach(n=>{let r=n.dataset.bind,s=()=>{n.textContent=S(r),n.classList.remove(`listening`)};n.addEventListener(`click`,()=>{n.focus(),n.classList.add(`listening`),n.textContent=t(`settings.keyPrompt`)}),n.addEventListener(`blur`,s),n.addEventListener(`keydown`,c=>{if(!n.classList.contains(`listening`)||(c.stopPropagation(),c.preventDefault(),c.repeat))return;if(c.code===`Escape`)return s();if([`Control`,`Shift`,`Alt`,`Meta`].includes(c.key))return;let u=[`Backspace`,`Delete`].includes(c.code)?``:c.code;if(u&&(!l(u)||c.altKey||c.shiftKey||(c.ctrlKey||c.metaKey)&&r!==`army`)){_(t(`settings.hotkeys`),t(`settings.keyInvalid`),`info`,`lock`);return}let d=e().bindings,f=a(d,r,u);if(f){let e=x().find(([e])=>e===f)?.[1];_(t(`settings.keyTaken`),y(u)+` / `+e,`info`,`lock`,1450)}else o({bindings:{...d,[r]:u}}),i.session?.applySettings(),s()})}),r.querySelector(`#uncapped`)?.addEventListener(`change`,e=>{o({fpsCap:e.currentTarget.checked?0:120}),s()}),v(`[data-size]`,r).forEach(e=>e.addEventListener(`click`,()=>{o({shadowSize:Number(e.dataset.size)}),i.session?.applySettings(),s()})),v(`[data-quality] button`,r).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.value;o({quality:t,shadows:t!==`low`,particles:t!==`low`,grassMotion:t!==`low`,shadowSize:{low:512,medium:1024,high:2048,ultra:4096}[t],renderScale:{low:.75,medium:.9,high:1,ultra:1.1}[t]}),i.session?.applySettings(),n.click(),s()})}),v(`[data-check]`,r).forEach(e=>{e.addEventListener(`change`,()=>{let t=e.dataset.check;o({[t]:e.checked}),t===`shadows`&&s(),i.session?.applySettings(),n.click()})}),v(`[data-setting]`,r).forEach(e=>{e.addEventListener(`input`,()=>{let t=e.dataset.setting,r=e.type===`range`?e.valueAsNumber:e.value,a=e.closest(`.setting-line`)?.querySelector(`small`);a&&typeof r==`number`&&(a.textContent=t===`fpsCap`?r+` FPS`:t===`cameraSpeed`?String(r):Math.round(100*r)+`%`),o({[t]:r}),e.closest(`.audio-panel`)&&n.applyVolumes(),t===`cameraSpeed`&&i.session?.setCameraSpeed(Number(r))}),e.addEventListener(`change`,()=>{e.dataset.setting===`renderScale`&&i.session?.applySettings(),e.dataset.setting===`playerName`&&e.value.trim()&&_(t(`common.saved`),t(`settings.saved`),`success`,`check`,1800)})}),v(`[data-locale]`,r).forEach(e=>{e.addEventListener(`click`,()=>{let n=e.dataset.locale;if(n&&(i.setLanguage(n),i.session)){s();let e=r.closest?.(`.modal`)?.querySelector(`.panel-head h2`);e&&(e.textContent=t(`settings.title`))}})}),r.querySelector(`#toggle-fullscreen`)?.addEventListener(`click`,()=>{i.toggleFullscreen()}),v(`[data-preview]`,r).forEach(e=>{e.addEventListener(`click`,()=>n.preview(e.dataset.preview))})}function E(e,r){let i=`graphics`;r.innerHTML=`
    <section class="screen settings-screen">
      <header class="screen-header">
        <button class="back-btn" id="settings-back">${d(`back`,15)} ${t(`common.back`)}</button>
        <div class="header-title">
          <p class="eyebrow">${t(`app.title`)}</p>
          <h1>${t(`settings.title`)}</h1>
        </div>
        <div class="header-actions">
          <button class="btn btn-ghost btn-sm" id="reset-settings">${d(`refresh`,13)} ${t(`settings.resetDefaults`)}</button>
        </div>
      </header>
      <div class="settings-layout">
        <nav class="settings-nav" id="settings-nav">
          ${b.map(e=>`<button data-tab="${e.id}" class="${e.id===i?`is-active`:``}">${d(e.icon,16)} ${t(e.label)}</button>`).join(``)}
        </nav>
        <div class="settings-content" id="settings-content"></div>
      </div>
    </section>`;function a(){let n=g(`#settings-content`);n.innerHTML=`${w(i)}
      <div class="settings-footer">
        <button class="btn btn-ghost" id="settings-done">${t(`common.close`)}</button>
      </div>`,T(n,e,a),g(`#settings-done`).addEventListener(`click`,()=>{e.navigate(`menu`)}),v(`#settings-nav [data-tab]`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.tab===i)})}return v(`#settings-nav [data-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{i=e.dataset.tab??`graphics`,n.click(),a()})}),g(`#settings-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),g(`#reset-settings`).addEventListener(`click`,()=>{p(),e.session?.applySettings(),n.applyVolumes(),a(),_(t(`common.saved`),t(`settings.saved`),`success`,`check`)}),a(),()=>{}}function D(e){let r=`graphics`;f(t(`settings.title`),`<div id="modal-settings-nav" class="codex-tabs" style="margin-bottom:12px"></div><div id="modal-settings-content"></div>`,[],{wide:!0,iconName:`settings`});let i=()=>{let a=document.querySelector(`#modal-settings-nav`),o=document.querySelector(`#modal-settings-content`);a&&o&&(a.innerHTML=b.map(e=>`<button class="codex-tab ${e.id===r?`is-active`:``}" data-mtab="${e.id}">${d(e.icon,13)} ${t(e.label)}</button>`).join(``),o.innerHTML=w(r),a.querySelectorAll(`[data-mtab]`).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.mtab??`graphics`,n.click(),i()})}),T(o,e,i))};i()}function O(){return[[`settings.hotkeyCamera`,Object.keys(i).map(S).join(` `)+` / ↑↓←→`],[`settings.hotkeyMove`,t(`battle.right`)+` / `+S(`move`)],[`settings.hotkeyAttack`,S(`attack`)],[`settings.hotkeyAttackMove`,S(`attack_move`)],[`settings.hotkeyStop`,S(`stop`)],[`settings.hotkeyHold`,S(`hold`)],[`settings.hotkeyPatrol`,S(`patrol`)],[`commands.formations`,`Shift + `+S(`formation`)+` / `+S(`formation`)],[`settings.hotkeyAbility`,s.map(S).join(` / `)],[`battle.subgroup`,S(`subgroup`)],[`settings.hotkeyIdle`,S(`idle`)],[`settings.hotkeyArmy`,S(`army`)],[`battle.home`,S(`home`)],[`battle.pause`,S(`pause`)],[`battle.scores`,S(`scores`)],[`hud.chat`,S(`chat`)+` / Shift + `+S(`chat`)],...k()]}function k(){return[[`battle.face`,t(`battle.drag`)],[`settings.hotkeyGroups`,`Ctrl + 1–9`],[`battle.append`,`Shift + 1–9`],[`battle.focus`,`1–9 × 2`],[`settings.hotkeyMenu`,`Esc`],[`settings.hotkeyPing`,`Alt + `+t(`battle.click`)]]}export{T as bindSettingsPanel,O as matchBindings,E as mountSettings,D as openInGameSettings,w as settingsPanelHtml};
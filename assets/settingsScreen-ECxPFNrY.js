import{A as e,F as t,I as n,L as r,M as i,Mr as a,N as o,Nr as s,O as c,P as l,Pr as u,T as d,V as f,_ as p,j as m,k as h,m as g,v as _,x as v,y}from"./index-CJW_1sRb.js";var b=[{id:`graphics`,labelKey:`settings.graphics`,icon:`sun`},{id:`interface`,labelKey:`settings.interface`,icon:`layout`},{id:`audio`,labelKey:`settings.audio`,icon:`sound`},{id:`gameplay`,labelKey:`settings.gameplay`,icon:`skirmish`},{id:`language`,labelKey:`settings.language`,icon:`language`},{id:`controls`,labelKey:`settings.controls`,icon:`keyboard`}].map(e=>({id:e.id,label:e.labelKey,icon:e.icon}));function x(){return[...Object.keys(l).map((e,t)=>[e,u(`settings.hotkeyCamera`)+` `+[`↑`,`←`,`↓`,`→`][t]]),[`home`,u(`battle.home`)],[`alert`,u(`settings.lastAlert`)],[`army`,u(`settings.hotkeyArmy`)],[`idle`,u(`settings.hotkeyIdle`)],[`subgroup`,u(`battle.subgroup`)],[`pause`,u(`battle.pause`)],[`practice`,u(`practice.start`)],[`quickSave`,u(`saves.quick`)],[`quickLoad`,u(`saves.quickLoad`)],[`scores`,u(`battle.scores`)],[`chat`,u(`hud.chat`)],[`help`,u(`settings.help`)],...Object.entries({move:`move`,attack:`attack`,attack_move:`attackMove`,stop:`stop`,hold:`hold`,patrol:`patrol`,formation:`formations`,stance_aggressive:`aggressive`,stance_defensive:`defensive`,stance_stand:`standGround`,stance_hold_fire:`holdFire`,gate:`openGate`}).map(([e,t])=>[e,u(`commands.`+t)]),[`rotateLeft`,u(`settings.rotate`)+` ↶`],[`rotateRight`,u(`settings.rotate`)+` ↷`],...m.map((e,t)=>[e,u(`settings.hotkeyAbility`)+` `+(t+1)]),...o.map((e,t)=>[e,u(`settings.hotkeyBuild`)+` `+(t+1)])]}function S(e){let t=r(c().bindings[e]);return t?(e===`army`?`Ctrl + `:``)+t:`—`}function C(e,t,n,r,i,a,o=`%`){return`<div class="setting-line">
    <div class="setting-copy"><label>${u(e)}</label><small>${Math.round(t*100)}${o}</small></div>
    <input class="range" aria-label="${u(e)}" type="range" min="${n}" max="${r}" step="${i}" value="${t}" data-setting="${a}">
  </div>`}function w(e){let t=c();if(e===`interface`)return`<div class="panel interface-panel">
      <div class="panel-head">${f(`layout`,16)}<h2>${u(`settings.interface`)}</h2></div>
      <div class="panel-body settings-grid">
        ${C(`settings.uiScale`,t.uiScale,.8,1.15,.05,`uiScale`)}
        ${C(`settings.textScale`,t.textScale,.85,1.15,.05,`textScale`)}
        ${C(`settings.hudOpacity`,t.hudOpacity,.55,1,.05,`hudOpacity`)}
        ${[`confirmLeft`,`repeatBuild`,`confirmMouse`].map(e=>`<label class="checkbox"><input type="checkbox" data-check="${e}" ${t[e]?`checked`:``}> ${u(`settings.`+e)}</label>`).join(``)}
      </div>
    </div>`;if(e===`graphics`)return`<div class="panel">
      <div class="panel-head">${f(`sun`,16)}<h2>${u(`settings.graphics`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${u(`settings.quality`)}</label><small>${u(`settings.shadows`)} · ${u(`settings.particles`)}</small></div>
          <div class="seg" data-quality>
            ${[`low`,`medium`,`high`,`ultra`].map(e=>`<button data-value="${e}" class="${t.quality===e?`is-active`:``}">${u(`settings.quality${e[0].toUpperCase()}${e.slice(1)}`)}</button>`).join(``)}
          </div>
        </div>
        <div class="setting-line">
          <div class="setting-copy"><label for="fps-cap">${u(`settings.fpsCap`)}</label><small>${t.fpsCap?t.fpsCap+` FPS`:u(`settings.uncapped`)}</small></div>
          <input class="range" type="range" id="fps-cap" min="30" max="240" step="1" value="${t.fpsCap||120}" data-setting="fpsCap" ${t.fpsCap?``:`disabled`}>
          <label class="checkbox"><input id="uncapped" type="checkbox" ${t.fpsCap?``:`checked`}> ${u(`settings.uncapped`)}</label>
        </div>
        ${C(`settings.renderScale`,t.renderScale,.5,1.5,.05,`renderScale`)}
        <div class="setting-line full">
          <label>${u(`settings.shadowSize`)}</label>
          <div class="seg" data-shadow-size>${[512,1024,2048,4096].map(e=>`<button data-size="${e}" class="${t.shadowSize===e?`is-active`:``}" ${t.shadows?``:`disabled`}>${e}</button>`).join(``)}</div>
        </div>
        <label class="checkbox"><input type="checkbox" data-check="grassMotion" ${t.grassMotion?`checked`:``}> ${u(`settings.grassMotion`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="shadows" ${t.shadows?`checked`:``}> ${u(`settings.shadows`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="particles" ${t.particles?`checked`:``}> ${u(`settings.particles`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="showFps" ${t.showFps?`checked`:``}> ${u(`settings.showFps`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${t.healthBars?`checked`:``}> ${u(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <button class="btn btn-ghost" id="toggle-fullscreen">${f(`fullscreen`,14)} ${u(`settings.fullscreen`)}</button>
        </div>
      </div>
    </div>`;if(e===`audio`){let e=e=>{let n=u(`settings.`+e),r=u(`settings.listen`)+` · `+n;return`<div class="mix-channel">
        ${C(`settings.`+e,t[e],0,1,.01,e)}
        <button class="btn btn-ghost mix-preview" id="test-${e===`interfaceVolume`?`audio`:e}"
          data-preview="${e}" aria-label="${g(r)}" title="${g(r)}">${f(`sound`,16)}</button>
      </div>`};return`<div class="panel audio-panel">
      <div class="panel-head">${f(`sound`,16)}<h2>${u(`settings.audio`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="full">${C(`settings.masterVolume`,t.master,0,1,.01,`master`)}</div>
        ${C(`settings.musicVolume`,t.music,0,1,.01,`music`)}
        ${C(`settings.sfxVolume`,t.sfx,0,1,.01,`sfx`)}
        <div class="mix-heading full">${f(`sound`,15)}<span>${u(`settings.mixHint`)}</span></div>
        ${e(`combat`)}${e(`interfaceVolume`)}
        ${e(`footsteps`)}${e(`mounts`)}
        ${e(`ambience`)}${e(`stereoWidth`)}
      </div>
    </div>`}return e===`gameplay`?`<div class="panel">
      <div class="panel-head">${f(`skirmish`,16)}<h2>${u(`settings.gameplay`)}</h2></div>
      <div class="panel-body settings-grid">
        <div class="setting-line full">
          <div class="setting-copy"><label>${u(`settings.cameraSpeed`)}</label><small>${Math.round(t.cameraSpeed)}</small></div>
          <input class="range" type="range" min="25" max="100" step="1" value="${t.cameraSpeed}" data-setting="cameraSpeed">
        </div>
        <label class="checkbox"><input type="checkbox" data-check="aiChat" ${t.aiChat?`checked`:``}> ${u(`battle.aiChat`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="edgeScroll" ${t.edgeScroll?`checked`:``}> ${u(`settings.edgeScroll`)}</label>
        <label class="checkbox"><input type="checkbox" data-check="healthBars" ${t.healthBars?`checked`:``}> ${u(`settings.healthBars`)}</label>
        <div class="setting-line full">
          <label>${u(`settings.playerName`)}</label>
          <input class="input" type="text" maxlength="20" value="${g(t.playerName)}" data-setting="playerName">
        </div>
        <div class="setting-line full">
          <span class="small muted">${u(`settings.controlsHint`,{keys:Object.keys(l).map(S).join(` `)})}</span>
        </div>
      </div>
    </div>`:e===`language`?`<div class="panel">
      <div class="panel-head">${f(`language`,16)}<h2>${u(`settings.language`)}</h2></div>
      <div class="panel-body" style="display:flex;flex-direction:column;gap:10px">
        <p class="small muted" style="margin:0 0 4px">${u(`settings.languageDesc`)}</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${a.map(e=>`<button class="chapter-btn ${e.code===s()?`is-active`:``}" data-locale="${e.code}" style="grid-template-columns:1fr">
              <span>
                <span class="ch-title">${e.nativeName}</span>
                <span class="ch-faction">${e.englishName}</span>
              </span>
              ${e.code===s()?f(`check`,18):``}
            </button>`).join(``)}
        </div>
      </div>
    </div>`:`<div class="panel controls-panel">
    <div class="panel-head">${f(`settings`,16)}<h2>${u(`settings.hotkeys`)}</h2>
      <button class="btn btn-ghost btn-sm" id="reset-keys">${u(`settings.resetKeys`)}</button>
    </div>
    <div class="panel-body">
      <p class="binding-help">${u(`settings.bindingHelp`)}</p>
      <div class="keybinds">${x().map(([e,t])=>`<div class="keybind-row">
        <span>${g(t)}</span><button type="button" class="bind-key" data-bind="${e}" aria-label="${g(t)}">${S(e)}</button>
      </div>`).join(``)}</div>
      <h3>${u(`settings.fixed`)}</h3>
      <div class="keybinds">${k().map(([e,t])=>`<div class="keybind-row"><span>${u(e)}</span><kbd>${t}</kbd></div>`).join(``)}</div>
    </div>
  </div>`}function T(a,o,s){a.querySelector(`#reset-keys`)?.addEventListener(`click`,()=>{e({bindings:{...n}}),o.session?.applySettings(),s()}),y(`[data-bind]`,a).forEach(n=>{let a=n.dataset.bind,s=()=>{n.textContent=S(a),n.classList.remove(`listening`)};n.addEventListener(`click`,()=>{n.focus(),n.classList.add(`listening`),n.textContent=u(`settings.keyPrompt`)}),n.addEventListener(`blur`,s),n.addEventListener(`keydown`,l=>{if(!n.classList.contains(`listening`)||(l.stopPropagation(),l.preventDefault(),l.repeat))return;if(l.code===`Escape`)return s();if([`Control`,`Shift`,`Alt`,`Meta`].includes(l.key))return;let d=[`Backspace`,`Delete`].includes(l.code)?``:l.code;if(d&&(!i(d)||l.altKey||l.shiftKey||(l.ctrlKey||l.metaKey)&&a!==`army`)){v(u(`settings.hotkeys`),u(`settings.keyInvalid`),`info`,`lock`);return}let f=c().bindings,p=t(f,a,d);if(p){let e=x().find(([e])=>e===p)?.[1];v(u(`settings.keyTaken`),r(d)+` / `+e,`info`,`lock`,1450)}else e({bindings:{...f,[a]:d}}),o.session?.applySettings(),s()})}),a.querySelector(`#uncapped`)?.addEventListener(`change`,t=>{e({fpsCap:t.currentTarget.checked?0:120}),s()}),y(`[data-size]`,a).forEach(t=>t.addEventListener(`click`,()=>{e({shadowSize:Number(t.dataset.size)}),o.session?.applySettings(),s()})),y(`[data-quality] button`,a).forEach(t=>{t.addEventListener(`click`,()=>{let n=t.dataset.value;e({quality:n,shadows:n!==`low`,particles:n!==`low`,grassMotion:n!==`low`,shadowSize:{low:512,medium:1024,high:2048,ultra:4096}[n],renderScale:{low:.75,medium:.9,high:1,ultra:1.1}[n]}),o.session?.applySettings(),d.click(),s()})}),y(`[data-check]`,a).forEach(t=>{t.addEventListener(`change`,()=>{let n=t.dataset.check;e({[n]:t.checked}),n===`shadows`&&s(),o.session?.applySettings(),d.click()})}),y(`[data-setting]`,a).forEach(t=>{t.addEventListener(`input`,()=>{let n=t.dataset.setting,r=t.type===`range`?t.valueAsNumber:t.value,i=t.closest(`.setting-line`)?.querySelector(`small`);i&&typeof r==`number`&&(i.textContent=n===`fpsCap`?r+` FPS`:n===`cameraSpeed`?String(r):Math.round(100*r)+`%`),e({[n]:r}),t.closest(`.audio-panel`)&&d.applyVolumes(),n===`cameraSpeed`&&o.session?.setCameraSpeed(Number(r))}),t.addEventListener(`change`,()=>{t.dataset.setting===`renderScale`&&o.session?.applySettings(),t.dataset.setting===`playerName`&&t.value.trim()&&v(u(`common.saved`),u(`settings.saved`),`success`,`check`,1800)})}),y(`[data-locale]`,a).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.locale;if(t&&(o.setLanguage(t),o.session)){s();let e=a.closest?.(`.modal`)?.querySelector(`.panel-head h2`);e&&(e.textContent=u(`settings.title`))}})}),a.querySelector(`#toggle-fullscreen`)?.addEventListener(`click`,()=>{o.toggleFullscreen()}),y(`[data-preview]`,a).forEach(e=>{e.addEventListener(`click`,()=>d.preview(e.dataset.preview))})}function E(e,t){let n=`graphics`;t.innerHTML=`
    <section class="screen settings-screen">
      <header class="screen-header">
        <button class="back-btn" id="settings-back">${f(`back`,15)} ${u(`common.back`)}</button>
        <div class="header-title">
          <p class="eyebrow">${u(`app.title`)}</p>
          <h1>${u(`settings.title`)}</h1>
        </div>
        <div class="header-actions">
          <button class="btn btn-ghost btn-sm" id="reset-settings">${f(`refresh`,13)} ${u(`settings.resetDefaults`)}</button>
        </div>
      </header>
      <div class="settings-layout">
        <nav class="settings-nav" id="settings-nav">
          ${b.map(e=>`<button data-tab="${e.id}" class="${e.id===n?`is-active`:``}">${f(e.icon,16)} ${u(e.label)}</button>`).join(``)}
        </nav>
        <div class="settings-content" id="settings-content"></div>
      </div>
    </section>`;function r(){let t=_(`#settings-content`);t.innerHTML=`${w(n)}
      <div class="settings-footer">
        <button class="btn btn-ghost" id="settings-done">${u(`common.close`)}</button>
      </div>`,T(t,e,r),_(`#settings-done`).addEventListener(`click`,()=>{e.navigate(`menu`)}),y(`#settings-nav [data-tab]`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.tab===n)})}return y(`#settings-nav [data-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{n=e.dataset.tab??`graphics`,d.click(),r()})}),_(`#settings-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),_(`#reset-settings`).addEventListener(`click`,()=>{h(),e.session?.applySettings(),d.applyVolumes(),r(),v(u(`common.saved`),u(`settings.saved`),`success`,`check`)}),r(),()=>{}}function D(e){let t=`graphics`;p(u(`settings.title`),`<div id="modal-settings-nav" class="codex-tabs" style="margin-bottom:12px"></div><div id="modal-settings-content"></div>`,[],{wide:!0,iconName:`settings`});let n=()=>{let r=document.querySelector(`#modal-settings-nav`),i=document.querySelector(`#modal-settings-content`);r&&i&&(r.innerHTML=b.map(e=>`<button class="codex-tab ${e.id===t?`is-active`:``}" data-mtab="${e.id}">${f(e.icon,13)} ${u(e.label)}</button>`).join(``),i.innerHTML=w(t),r.querySelectorAll(`[data-mtab]`).forEach(e=>{e.addEventListener(`click`,()=>{t=e.dataset.mtab??`graphics`,d.click(),n()})}),T(i,e,n))};n()}function O(){return[[`settings.hotkeyCamera`,Object.keys(l).map(S).join(` `)+` / ↑↓←→`],[`settings.hotkeyMove`,u(`battle.right`)+` / `+S(`move`)],[`settings.hotkeyAttack`,S(`attack`)],[`settings.hotkeyAttackMove`,S(`attack_move`)],[`settings.hotkeyStop`,S(`stop`)],[`settings.hotkeyHold`,S(`hold`)],[`settings.hotkeyPatrol`,S(`patrol`)],[`commands.formations`,`Shift + `+S(`formation`)+` / `+S(`formation`)],[`settings.hotkeyAbility`,m.map(S).join(` / `)],[`battle.subgroup`,S(`subgroup`)],[`settings.hotkeyIdle`,S(`idle`)],[`settings.hotkeyArmy`,S(`army`)],[`battle.home`,S(`home`)],[`battle.pause`,S(`pause`)],[`battle.scores`,S(`scores`)],[`hud.chat`,S(`chat`)+` / Shift + `+S(`chat`)],...k()]}function k(){return[[`battle.face`,u(`battle.drag`)],[`settings.hotkeyGroups`,`Ctrl + 1–9`],[`battle.append`,`Shift + 1–9`],[`battle.focus`,`1–9 × 2`],[`settings.hotkeyMenu`,`Esc`],[`settings.hotkeyPing`,`Alt + `+u(`battle.click`)]]}export{T as bindSettingsPanel,O as matchBindings,E as mountSettings,D as openInGameSettings,w as settingsPanelHtml};
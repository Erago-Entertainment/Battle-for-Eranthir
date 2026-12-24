/* empty css              */import{E as e,U as t,Wr as n,g as r,h as i,m as a,s as o,v as s,y as c}from"./index-CkpItkz_.js";import{a as l,i as u,r as d}from"./story-qXv9Hu3k.js";import{recordAchievements as f}from"./achievements-D9rZRrk6.js";import{i as p}from"./factions-B9HAc_ds.js";import{t as m}from"./score-D_GHv8iy.js";function h(h,g){let _=h.lastOutcome;if(!_)return h.navigate(`menu`),()=>void 0;let v=_,y=(e,t)=>v.mode===`campaign`?p.get(t)?.accent??o(e).hex:o(e).hex,b=v.snapshot.players.find(e=>e.id===v.localPlayerId),x=v.winnerTeam!==null&&b?.team===v.winnerTeam,S=v.game.story,C=S&&d(n).books.find(e=>e.key===S.campaignId),w=S&&C?C.campaign.missions.findIndex(e=>e.id===S.missionId):-1,T=C&&u(C,x?S?.missionId:void 0),E=x&&C&&T&&w>=0?C.campaign.missions[T.first]:void 0,D=!!(x&&C&&w>=0&&T?.first===C.campaign.missions.length),O=f(v,D),k=v.snapshot.players.some(e=>e.alive),A=x?`victory`:k?`defeat`:`draw`,j=`summary`,M=n(A===`victory`?`postgame.victory`:A===`defeat`?`postgame.defeat`:`postgame.draw`),N=n(A===`victory`?`postgame.subtitleWin`:A===`defeat`?`postgame.subtitleLose`:`postgame.subtitleDraw`),P=v.snapshot.players.find(e=>e.team===v.winnerTeam),F=[...v.snapshot.players].sort((e,t)=>m(t.stats)-m(e.stats));g.innerHTML=`
    <section class="screen postgame-screen">
      <div class="postgame-banner">
        <p class="eyebrow">${n(`postgame.battleReport`)} · ${v.game.presetId?n(`menu.presets`):v.mode===`campaign`?n(`menu.campaign`):v.mode===`multiplayer`?n(`menu.multiplayer`):n(`menu.skirmish`)}</p>
        <div class="postgame-result ${A===`defeat`?`defeat`:``}">${M}</div>
        <p class="postgame-sub">${a(S||v.game.presetId?v.game.mapTitle??N:N)}</p>
        <div class="postgame-meta">
          <span>${n(`postgame.matchLength`,{time:r(v.snapshot.duration)})}</span>
          <span>·</span>
          <span>${P?`${n(`postgame.winner`)}: ${a(P.name)}`:n(`postgame.draw`)}</span>
          <span>·</span>
          <span>${n(`postgame.victoryCondition`,{condition:(v.snapshot.reason??v.game.victory)===`townhall`?n(`maps.rules.townHall`):n(`maps.rules.annihilation`)})}</span>
        </div>
      </div>
      ${O.length?`<div class="war-earned" role="status">${t(`trophy`,20)} <strong>${n(`menu.achievements`)}</strong> ${O.map(a).join(` · `)}</div>`:``}
      ${S?`<section class="panel war-ending">
        <p class="eyebrow">${a(S.campaignTitle??n(`menu.campaign`))} · ${n(D?`story.complete`:`story.ending`)}</p>
        ${x&&S.outro?`<p class="war-prose">${a(S.outro)}</p>`:``}
        <div class="war-voice"></div>
        ${T&&!T.persisted?`<p>${n(`story.progressError`)}</p>`:``}
        <div class="war-orders">
          ${x?`<span>${a(E?.title??``)}</span>`:`<button class="btn btn-primary" id="pg-retry">${t(`refresh`,14)} ${n(`story.retry`)}</button>`}
          <button class="btn ${x?`btn-primary`:`btn-ghost`}" id="pg-campaign">${t(`campaign`,16)} ${n(E?`story.next`:`menu.campaign`)}</button>
        </div></section>`:``}
      <div class="postgame-layout">
        <div>
          <div class="postgame-tabs" id="pg-tabs">
            ${[`summary`,`economy`,`military`,`tech`,`timeline`].map(e=>`<button class="postgame-tab ${e===j?`is-active`:``}" data-tab="${e}">${n(`postgame.${e===`summary`?`summary`:e===`timeline`?`timeline`:e}`)}</button>`).join(``)}
          </div>
          <div class="panel postgame-stats">
            <div class="panel-head">${t(`codex`,16)}<h2>${n(`postgame.stats`)}</h2></div>
            <div class="panel-body" id="pg-content"></div>
          </div>
        </div>
        <aside class="col" style="gap:14px">
          <div class="panel">
            <div class="panel-head">${t(`crown`,16)}<h2>${n(`postgame.ranking`)}</h2></div>
            <div class="panel-body" style="display:flex;flex-direction:column;gap:8px">
              ${F.map((e,t)=>`<div style="display:flex;align-items:center;gap:9px;padding:7px 8px;border:1px solid ${e.id===v.localPlayerId?`rgba(231,196,112,.4)`:`rgba(201,166,74,.12)`};background:rgba(0,0,0,.16)">
                    <span style="font-family:var(--font-display);font-size:14px;color:${t===0?`var(--gold-bright)`:`var(--muted)`};width:18px">${t+1}</span>
                    <span style="width:10px;height:10px;border-radius:50%;background:${y(e.color,e.faction)};border:1px solid rgba(255,255,255,.4)"></span>
                    <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:${e.id===v.localPlayerId?`var(--gold-bright)`:`var(--parchment-dim)`}">${a(e.name)}</span>
                    <span style="font-family:var(--font-display);font-size:12px;color:var(--parchment)">${i(m(e.stats))}</span>
                  </div>`).join(``)}
            </div>
          </div>
          <div class="panel">
            <div class="panel-body" style="display:flex;flex-direction:column;gap:9px">
              <p class="small muted" style="margin:0">${n(`postgame.thanks`)}</p>
              ${v.game.presetId?`<button class="btn btn-ghost" id="pg-presets">${n(`menu.presets`)}</button>`:``}
              <button class="btn btn-primary" id="pg-rematch" ${S&&!x?`hidden`:``}>${t(`refresh`,15)} ${n(`postgame.rematch`)}</button>
              <button class="btn btn-ghost" id="pg-menu">${t(`house`,15)} ${n(`postgame.mainMenu`)}</button>
            </div>
          </div>
        </aside>
      </div>
    </section>`;function I(){let e=s(`#pg-content`);if(c(`#pg-tabs [data-tab]`).forEach(e=>{e.classList.toggle(`is-active`,e.dataset.tab===j)}),j===`timeline`){e.innerHTML=`<div class="postgame-chart"><canvas id="pg-chart" width="1200" height="420"></canvas></div>`,R();return}if(j===`summary`){e.innerHTML=`<table class="table">
        <thead><tr><th>${n(`postgame.player`)}</th><th>${n(`postgame.result`)}</th><th class="num">${n(`postgame.score`)}</th><th class="num">${n(`postgame.killsShort`)}</th><th class="num">${n(`postgame.lossesShort`)}</th><th class="num">${n(`postgame.techTier`)}</th></tr></thead>
        <tbody>${F.map(e=>{let t=e.team===v.winnerTeam;return`<tr class="${e.id===v.localPlayerId?`is-you`:``}">
              <td><span class="player-cell"><span class="dot" style="background:${y(e.color,e.faction)}"></span>${a(e.name)}${e.isAI?` <span class="chip" style="padding:0 4px">${n(`common.ai`)}</span>`:``}</span></td>
              <td>${t?n(`postgame.victory`):e.alive?`—`:n(`postgame.defeat`)}</td>
              <td class="num">${i(m(e.stats))}</td>
              <td class="num">${i(e.stats.unitsKilled)}</td>
              <td class="num">${i(e.stats.unitsLost)}</td>
              <td class="num">${[`I`,`II`,`III`][Math.min(3,e.tier)-1]??e.tier}</td>
            </tr>`}).join(``)}</tbody>
      </table>`;return}let t=e=>F.reduce((t,n)=>t+Number(n.stats[e]??0),0);e.innerHTML=j===`economy`?`<div class="codex-stats">
        ${L(n(`postgame.goldGathered`),i(t(`goldGathered`)))}
        ${L(n(`postgame.unitsTrained`),i(t(`unitsTrained`)))}
        ${L(n(`postgame.buildingsBuilt`),i(t(`buildingsBuilt`)))}
        ${L(n(`postgame.buildingsLost`),i(t(`buildingsLost`)))}
        ${L(n(`postgame.score`),i(F.reduce((e,t)=>e+m(t.stats),0)))}
      </div>`:j===`military`?`<div class="codex-stats">
        ${L(n(`postgame.unitsKilled`),i(t(`unitsKilled`)))}
        ${L(n(`postgame.unitsLost`),i(t(`unitsLost`)))}
        ${L(n(`postgame.unitsTrained`),i(t(`unitsTrained`)))}
        ${L(n(`stats.damage`),i(t(`damageDealt`)))}
        ${L(n(`postgame.buildingsLost`),i(t(`buildingsLost`)))}
        ${L(n(`postgame.score`),i(F.reduce((e,t)=>e+m(t.stats),0)))}
      </div>`:`<div class="codex-stats">
        ${L(n(`postgame.upgradesResearched`),i(t(`upgradesResearched`)))}
        ${L(n(`postgame.heroesLeveled`),i(t(`heroesLeveled`)))}
        ${L(n(`postgame.techTier`),String(Math.max(...v.snapshot.players.map(e=>e.tier))))}
        ${L(n(`stats.buildings`),i(t(`buildingsBuilt`)))}
      </div>`}function L(e,t){return`<div class="stat-cell"><label>${e}</label><strong>${t}</strong></div>`}function R(){let e=s(`#pg-chart`);if(!e)return;let t=e.getContext(`2d`);if(!t)return;let n=Math.min(2,window.devicePixelRatio||1),i=e.getBoundingClientRect();e.width=Math.max(320,Math.floor(i.width*n)),e.height=Math.max(200,Math.floor(i.height*n));let a=e.width,o=e.height;t.clearRect(0,0,a,o);let c={l:46*n,r:16*n,t:18*n,b:28*n},l=Math.max(1,v.snapshot.duration*20),u=Math.max(10,...v.snapshot.players.flatMap(e=>e.stats.armyHistory.map(e=>e.supply)));t.strokeStyle=`rgba(201,166,74,0.12)`,t.fillStyle=`rgba(238,222,185,0.55)`,t.font=`${10*n}px Cinzel, serif`;for(let e=0;e<=4;e++){let r=c.t+(o-c.t-c.b)*e/4;t.beginPath(),t.moveTo(c.l,r),t.lineTo(a-c.r,r),t.stroke(),t.fillText(String(Math.round(u*(1-e/4))),8*n,r+3*n)}for(let e=0;e<=4;e++){let i=c.l+(a-c.l-c.r)*e/4;t.fillText(r(v.snapshot.duration*e/4),i-12*n,o-8*n)}for(let e of v.snapshot.players){let r=e.stats.armyHistory;r.length!==0&&(t.strokeStyle=y(e.color,e.faction),t.lineWidth=2*n,t.beginPath(),r.forEach((e,n)=>{let r=c.l+e.tick/l*(a-c.l-c.r),i=c.t+(1-e.supply/u)*(o-c.t-c.b);n===0?t.moveTo(r,i):t.lineTo(r,i)}),t.stroke())}}c(`#pg-tabs [data-tab]`).forEach(t=>{t.addEventListener(`click`,()=>{j=t.dataset.tab,e.click(),I()})});let z=S&&x?l(s(`.war-voice`,g),S.outro??``,S.outroVoice):void 0;g.querySelector(`#pg-campaign`)?.addEventListener(`click`,()=>{S&&(h.campaignDraft={campaignId:S.campaignId}),h.navigate(`campaign`)}),g.querySelector(`#pg-presets`)?.addEventListener(`click`,()=>void h.navigate(`presets`));let B=g.querySelector(`#pg-retry`);B?.addEventListener(`click`,()=>{B.disabled=!0,h.startMatch(v.game,`campaign`).finally(()=>{B.disabled=!1})});let V=s(`#pg-rematch`);V.addEventListener(`click`,()=>{if(v.mode===`multiplayer`){h.navigate(`multiplayer`);return}let e=S||v.game.presetId?v.game:{...v.game,seed:(v.game.seed+7919)%99999999};V.disabled=!0,h.startMatch(e,v.mode===`campaign`?`campaign`:`skirmish`).finally(()=>{V.disabled=!1})}),s(`#pg-menu`).addEventListener(`click`,()=>void h.navigate(`menu`));let H=null,U=()=>{H!==null&&window.clearTimeout(H),H=window.setTimeout(()=>{H=null,I()},90)};return window.addEventListener(`resize`,U),I(),x?e.victory():e.defeat(),()=>{z?.(),H!==null&&window.clearTimeout(H),window.removeEventListener(`resize`,U)}}export{h as mountPostgame};
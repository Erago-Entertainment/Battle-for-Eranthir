import{An as e,B as t,Bn as n,Dn as r,En as i,Gn as a,H as o,K as s,Kn as c,On as l,Pr as u,Sr as d,T as f,Tr as p,V as m,br as h,bt as ee,dr as g,er as _,hr as v,ht as y,jr as b,kn as te,lr as x,m as S,mt as C,o as w,p as T,s as E,sr as D,tr as O,ur as ne,v as k,wt as re,xr as A,y as j,z as M,zn as N}from"./index-CJW_1sRb.js";import{i as P,l as F,n as I,o as L,r as R,t as z,x as B,y as V}from"./factions-BsKX0n7_.js";import{n as H}from"./tactics-DdViMFoL.js";import{h as ie}from"./types-CsgDmRUL.js";import{t as U}from"./commandCards-C6vxSeCs.js";function ae(){let e=new N({antialias:!0,alpha:!0,powerPreference:`high-performance`});return e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.outputColorSpace=A,e.toneMapping=4,e.toneMappingExposure=1.2,e.shadowMap.enabled=!0,e.shadowMap.type=1,e}function W(t,o,u,f,m){let S=!m,w=m??ae(),T=w.domElement;T.style.width=`100%`,T.style.height=`100%`,f.appendChild(T);let E=new d,k=new v(38,1,.1,100);E.add(new O(`#bcd6ea`,`#3b2e1d`,1.8));let A=new c(`#ffe6bc`,3.2);A.position.set(-4,7,6),A.castShadow=!0,A.shadow.mapSize.set(1024,1024),E.add(A);let j=new c(`#9fc4ff`,1.8);j.position.set(5,3,-5),E.add(j);let M=new x(new a(2.5,2.8,.35,32),new g({color:`#5c5445`,roughness:.9}));M.position.y=-.18,M.receiveShadow=!0,E.add(M);let N=new x(new h(2.1,2.4,48),new ne({color:o,transparent:!0,opacity:.35,side:2,blending:2}));N.rotation.x=-Math.PI/2,N.position.y=.02,E.add(N);let F,I=0,R=null,B=2.2,V=1.4,H=7,ie=()=>{let e=D.degToRad(k.fov)/2,t=Math.atan(Math.tan(e)*Math.max(.35,k.aspect));return Math.min(e,t)},U=e=>e/Math.max(.1,Math.sin(ie()))*1.12,W=(t,a,o,s=`bounds`,c=`#ffd27a`,u)=>{R&&E.remove(R);let d={body:r(),team:e(a),roof:te(a),glow:l(c,1.4)},f=i(t,d);F=u&&ee(f,u,d,y(u));let m=new n().setFromObject(f),h=new b;m.getSize(h);let g=Math.max(h.x,h.z),_=Math.max(h.x,h.y,h.z),v=o/Math.max(.5,s===`footprint`?g:_);f.scale.setScalar(v);let S=new n().setFromObject(f),C=new b;S.getCenter(C),f.position.set(-C.x,-S.min.y+.05,-C.z),f.traverse(e=>{e instanceof x&&(e.castShadow=!0,e.receiveShadow=!0)}),E.add(f),R=f;let w=new n().setFromObject(f),T=new b;w.getSize(T),B=Math.max(.7,w.getBoundingSphere(new p).radius),V=(w.min.y+w.max.y)/2,H=U(B);let O=D.clamp(g*v/4.8,.72,2.1);M.scale.setScalar(O),N.scale.setScalar(O)};if(u?.kind===`unit`){let e=P.get(u.id);e&&W(s(e),o,e.isHero?3.8:e.role===`siege`||e.domain===`naval`?4.2:3.2,`bounds`,re(e.faction))}else if(u?.kind===`building`){let e=z.get(u.id);e&&W(C(e),o,e.category===`hall`?5.2:4.3,`footprint`,void 0,e)}else{let e=L(t).find(e=>e.category===`hall`);e&&W(C(e),o,5.2,`footprint`)}function G(e){let t=e.clientWidth,n=e.clientHeight;w.setSize(t,n,!1),T.width=Math.max(1,Math.floor(t*w.getPixelRatio())),T.height=Math.max(1,Math.floor(n*w.getPixelRatio())),k.aspect=t/Math.max(1,n),k.updateProjectionMatrix();let r=H,i=r>0?J/r:1;H=U(B),J=H*(Number.isFinite(i)?Math.max(.55,Math.min(2.4,i)):1)}let K=.6,q=0,J=H,Y=!1,oe=!1,X=0,Z=0,Q=.14,se=e=>{Y=!0,X=e.clientX,Z=e.clientY,T.setPointerCapture(e.pointerId)},ce=e=>{Y&&(K-=(e.clientX-X)*.008,Q=Math.max(-.08,Math.min(.9,Q+(e.clientY-Z)*.005)),X=e.clientX,Z=e.clientY)},$=()=>{Y=!1},le=e=>{e.preventDefault(),J=Math.max(H*.55,Math.min(H*2.4,J*(1+Math.sign(e.deltaY)*.08)))};T.addEventListener(`pointerdown`,se),T.addEventListener(`pointermove`,ce),T.addEventListener(`pointerup`,$),T.addEventListener(`pointercancel`,$),T.addEventListener(`wheel`,le,{passive:!1}),G(f);let ue=()=>G(f);return window.addEventListener(`resize`,ue),new URLSearchParams(window.location.search).has(`debug`)&&(window.__codexView={setView:(e,t=.14,n=J)=>{oe=!0,q=0,K=e,Q=t,J=n},info:()=>{if(!R)return null;k.updateMatrixWorld(),k.updateProjectionMatrix();let e=new n().setFromObject(R),t=new b,r=new b;e.getSize(t),e.getCenter(r);let i=1,a=1,o=0,s=0,c=new b;for(let t of[e.min.x,e.max.x])for(let n of[e.min.y,e.max.y])for(let r of[e.min.z,e.max.z]){c.set(t,n,r).project(k);let e=(c.x+1)/2,l=(1-c.y)/2;i=Math.min(i,e),a=Math.min(a,l),o=Math.max(o,e),s=Math.max(s,l)}return{distance:Math.round(J*100)/100,fitRadius:Math.round(B*100)/100,centerY:Math.round(V*100)/100,model:{width:Math.round(t.x*100)/100,height:Math.round(t.y*100)/100,depth:Math.round(t.z*100)/100,footprint:Math.round(Math.max(t.x,t.z)*100)/100},screen:{width:Math.round((o-i)*1e3)/1e3,height:Math.round((s-a)*1e3)/1e3,left:Math.round(i*1e3)/1e3,top:Math.round(a*1e3)/1e3,centerX:Math.round((i+o)/2*1e3)/1e3},canvas:{width:T.clientWidth,height:T.clientHeight,aspect:Math.round(k.aspect*100)/100}}}}),{group:R??new _,camera:k,renderer:w,canvas:T,update:e=>{I+=e,F?.(I),!Y&&!oe&&(q+=e*.12);let t=K+Math.sin(q)*.16,n=Math.max(.04,Math.min(1.15,.16+Q)),r=J*Math.cos(n);k.position.set(Math.sin(t)*r,V+J*Math.sin(n),Math.cos(t)*r),k.lookAt(0,V,0),N.rotation.z+=e*.15;let i=N.material;i.opacity=.24+Math.sin(performance.now()*.001)*.08},render:()=>w.render(E,k),dispose:()=>{window.removeEventListener(`resize`,ue),T.removeEventListener(`pointerdown`,se),T.removeEventListener(`pointermove`,ce),T.removeEventListener(`pointerup`,$),T.removeEventListener(`pointercancel`,$),T.removeEventListener(`wheel`,le),delete window.__codexView,M.geometry.dispose(),M.material.dispose(),N.geometry.dispose(),N.material.dispose(),A.shadow.map?.dispose(),E.clear(),S&&w.dispose(),T.remove()}}}function G(e,n){let r=e.codexDraft??{},i=r.faction??`lichtleut`,a=r.tab??`overview`,s=r.color??null,c=r.selected??null,l=null,d=null;n.innerHTML=`
    <section class="screen codex-screen">
      <header class="screen-header">
        <button class="back-btn" id="codex-back">${m(`back`,15)} ${u(`common.back`)}</button>
        <div class="header-title">
          <h1>${u(`codex.title`)}</h1>
        </div>
      </header>
      <div class="codex-layout">
        <aside class="codex-factions" id="codex-factions"></aside>
        <div class="codex-stage">
          <div class="codex-stage-top">
            <span class="codex-stage-title" id="codex-stage-title"></span>
            <span class="codex-stage-hint">${u(`codex.previewHint`)}</span>
          </div>
          <div class="codex-view-host" id="codex-view"></div>
          <div class="codex-colorbar" id="codex-colors"></div>
          <div class="codex-roster" id="codex-roster"></div>
        </div>
        <aside class="codex-info" id="codex-info"></aside>
      </div>
    </section>`;function p(){return R.get(i)}function h(){let e=k(`#codex-factions`);e.innerHTML=I.map(e=>`<button class="codex-faction-btn ${e.id===i?`is-active`:``}" data-faction="${e.id}">
        ${M(e.id,34)}
        <span><span class="cf-name">${u(`factions.${e.id}.name`)}</span></span>
      </button>`).join(``),j(`[data-faction]`,e).forEach(e=>{e.addEventListener(`click`,()=>{i=e.dataset.faction,c=null,f.click(),D()})})}function ee(){return s?E(s).hex:p().teamColor}function g(){let e=k(`#codex-colors`);e.innerHTML=`<button class="color-swatch faction ${s===null?`is-active`:``}" data-color="" style="background:${p().teamColor}" title="${u(`factions.${i}.name`)}"></button>`+w.map(e=>`<button class="color-swatch ${e.id===s?`is-active`:``}" data-color="${e.id}" style="background:${e.hex}" title="${u(e.nameKey)}"></button>`).join(``),j(`[data-color]`,e).forEach(e=>{e.addEventListener(`click`,()=>{s=e.dataset.color||null,g(),C(),f.click()})})}function _(){if(a===`buildings`)return L(i).map(e=>({id:e.id,name:u(e.nameKey),iconName:t[e.category]??`house`,kind:`building`}));let e=F(i);return(a===`heroes`?e.filter(e=>e.isHero):a===`units`?e.filter(e=>!e.isHero):[]).map(e=>({id:e.id,name:u(e.nameKey),iconName:o(e),kind:`unit`,level:e.tier}))}function v(){let e=k(`#codex-roster`);a===`overview`||a===`upgrades`?e.style.display=`none`:(e.style.display=`grid`,e.innerHTML=_().map(e=>`<button class="codex-card ${c?.kind===e.kind&&c.id===e.id?`is-active`:``}" data-item="${e.kind}:${e.id}" title="${S(e.name)}">
          ${m(e.iconName,22)}
          <span class="cc-name">${S(e.name)}</span>
          <span class="cc-level">${a===`buildings`?``:`T${e.level??1}`}</span>
        </button>`).join(``),j(`[data-item]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let[t,n]=(e.dataset.item??``).split(`:`);c={kind:t,id:n},f.click(),y(),v(),C()})}))}function y(){let e=k(`#codex-info`);p();let n=[{id:`overview`,label:u(`codex.overview`)},{id:`units`,label:u(`codex.roster`)},{id:`heroes`,label:u(`codex.heroes`)},{id:`buildings`,label:u(`codex.structures`)},{id:`upgrades`,label:u(`codex.upgrades`)}].map(e=>`<button class="codex-tab ${a===e.id?`is-active`:``}" data-tab="${e.id}">${e.label}</button>`).join(``),r=k(`#codex-stage-title`);if(r.textContent=`${u(`factions.${i}.name`)} · ${c?te():u(`codex.overview`)}`,a===`overview`||!c)e.innerHTML=`
        <div class="row" style="gap:12px;align-items:flex-start">
          ${M(i,58)}
          <div>
            <h2>${u(`factions.${i}.name`)}</h2>
          </div>
        </div>
        <div class="codex-tabs">${n}</div>
        ${a===`overview`?`
          <div class="codex-stats">
            <div class="stat-cell"><label>${u(`codex.roster`)}</label><strong>${F(i).filter(e=>!e.isHero).length}</strong><small>${u(`codex.heroes`)} ${F(i).filter(e=>e.isHero).length}</small></div>
            <div class="stat-cell"><label>${u(`codex.structures`)}</label><strong>${L(i).length}</strong></div>
            <div class="stat-cell"><label>${u(`codex.upgrades`)}</label><strong>${V.filter(e=>e.faction===i).length}</strong></div>
          </div>
        `:b(a)}
      `;else if(c.kind===`unit`){let t=P.get(c.id),r=t.isHero?B.filter(e=>e.heroId===t.id):[],i=H(t),a=e=>e.replace(/^(Ultimate|Ultimativ|究極|アルティメット|终极技能|终极)[:：]\s*/i,``);e.innerHTML=`
        <div class="codex-tabs">${n}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${m(o(t),30)}</span>
          <div><h2 style="font-size:24px">${u(t.nameKey)}</h2><div class="codex-sub">${u(ie(t))} · ${u(`factions.${t.faction}.name`)}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${S(u(t.descKey))}</p>
        <div class="codex-stats">
          ${x(u(`stats.hp`),String(Math.round(t.hp)))}
          ${x(u(`stats.damage`),String(Math.round(t.damage)),u(`damageTypes.${t.damageType}`))}
          ${x(u(`stats.armor`),String(Number(t.armor.toFixed(1))),u(`armorTypes.${t.armorType}`))}
          ${x(u(`stats.range`),t.range>2.5?String(Number(t.range.toFixed(1))):u(`stats.none`))}
          ${x(u(`stats.speed`),String(Number(t.speed.toFixed(1))))}
          ${x(u(`stats.supply`),String(t.supply))}
          ${x(u(`stats.tier`),String(t.tier))}
          ${x(u(`stats.vision`),String(t.vision))}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${T(t.cost,!0)}</span>
          <span class="chip">${m(`clock`,11)} ${t.buildTime}s</span>
          ${t.domain===`land`?``:`<span class="chip">${u(`domains.${t.domain}`)}</span>`}
          ${t.battalion?`<span class="chip">${u(`codex.members`)}: ${t.battalion.members}</span>`:``}
          ${t.battalion?.officer?`<span class="chip">${u(`codex.officer`)}</span>`:``}
          ${t.attackAir?`<span class="chip">${u(`codex.antiAir`)}</span>`:``}
          ${t.support?`<span class="chip">${u(t.support.kind===`repair`?`stats.repair`:`stats.heal`)} ${t.support.amount}</span>`:``}
          ${i.length?`<span class="chip">${u(`codex.tactics`)}: ${i.map(e=>u(`tactics.${e}.name`)).join(`, `)}</span>`:``}
        </div>
        ${t.isHero?`<span class="eyebrow">${u(`codex.abilities`)}</span><div class="col" style="gap:6px">${r.map(e=>`<div class="ability-row">${U(`ability_`+e.id,u(e.nameKey),40)}<div><h4 class="${e.ultimate?`ult`:``}">${e.ultimate?u(`codex.ultimate`)+`: `:``}${u(e.nameKey)}</h4><p>${e.ultimate?a(u(e.descKey)):u(e.descKey)}</p></div></div>`).join(``)}</div>`:``}
      `}else if(c.kind===`building`){let r=z.get(c.id),i=r.trains.map(e=>P.get(e)).filter(Boolean),a=V.filter(e=>r.researches.includes(e.id));e.innerHTML=`
        <div class="codex-tabs">${n}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${m(t[r.category]??`house`,30)}</span>
          <div><h2 style="font-size:24px">${u(r.nameKey)}</h2><div class="codex-sub">${u(`factions.${r.faction}.name`)} · ${r.sizeX}×${r.sizeZ}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${S(u(r.descKey))}</p>
        <div class="codex-stats">
          ${x(u(`stats.hp`),String(Math.round(r.hp)))}
          ${x(u(`stats.armor`),String(Number(r.armor.toFixed(1))),u(`armorTypes.${r.armorType}`))}
          ${x(u(`stats.tier`),String(r.tier))}
          ${x(u(`stats.buildTime`),`${r.buildTime}s`)}
          ${x(u(`stats.supply`),r.supplyBonus?`+${r.supplyBonus}`:u(`stats.none`))}
          ${x(u(`stats.vision`),String(r.vision))}
          ${r.suppliesPerSecond>0?x(u(`codex.income`),`${r.suppliesPerSecond}/s`):``}
          ${r.attackDamage>0?x(u(`codex.towerAttack`),`${r.attackDamage}`,`${u(`stats.range`)} ${r.attackRange}`):``}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${T(r.cost)}</span>
        </div>
        ${i.length?`<span class="eyebrow">${u(`codex.produces`)}</span><div class="row wrap" style="gap:4px">${i.map(e=>`<span class="chip">${u(e.nameKey)}</span>`).join(``)}</div>`:``}
        ${a.length?`<span class="eyebrow">${u(`codex.researches`)}</span><div class="row wrap" style="gap:4px">${a.map(e=>`<span class="chip">${U(`research_`+e.id,u(e.nameKey),26)}${u(e.nameKey)}</span>`).join(``)}</div>`:``}
      `}else if(c.kind===`upgrade`){let t=V.find(e=>e.id===c.id);e.innerHTML=`
        <div class="codex-tabs">${n}</div>
        <h2 class="research-heading">${U(`research_`+t.id,u(t.nameKey),50)}${u(t.nameKey)}</h2>
        <p class="model-description">${S(u(t.descKey))}</p>
        <div class="codex-stats">
          ${x(u(`stats.tier`),String(t.tier))}
          ${x(u(`stats.buildTime`),`${t.researchTime}s`)}
        </div>
        <div class="row wrap" style="gap:6px">${T(t.cost)?`<span class="chip">${T(t.cost)}</span>`:``}</div>
      `}j(`[data-tab]`,e).forEach(e=>{e.addEventListener(`click`,()=>{a=e.dataset.tab,c=null,f.click(),D()})})}function b(e){return e===`upgrades`?`<div class="col" style="gap:6px">${V.filter(e=>e.faction===i).map(e=>`<button class="ability-row" data-upgrade="${e.id}" style="width:100%;text-align:left">${U(`research_`+e.id,u(e.nameKey),40)}<div><h4>${u(e.nameKey)}</h4><p>${u(e.descKey)}</p></div></button>`).join(``)}</div>`:`<p class="small muted">${u(`codex.selectUnit`)}</p>`}function te(){return c?c.kind===`unit`?u(P.get(c.id).nameKey):c.kind===`building`?u(z.get(c.id).nameKey):u(V.find(e=>e.id===c.id)?.nameKey??``):``}function x(e,t,n=``){return`<div class="stat-cell"><label>${e}</label><strong>${t}</strong>${n?`<small>${n}</small>`:``}</div>`}function C(){d?.dispose();let t=k(`#codex-view`);t.innerHTML=``;try{l??=ae(),d=W(i,ee(),c,t,l),e.setViewer(d.update,d.render)}catch(t){console.error(`[codex] viewer failed`,t),e.setViewer(null,null)}}function D(){h(),g(),v(),y(),C(),j(`[data-upgrade]`).forEach(e=>{e.addEventListener(`click`,()=>{c={kind:`upgrade`,id:e.dataset.upgrade??``},a=`upgrades`,f.click(),y(),v(),C()})}),e.codexDraft={faction:i,tab:a,color:s,selected:c}}return k(`#codex-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),D(),()=>{e.setViewer(null,null),d?.dispose(),d=null,l?.dispose(),l=null,delete window.__codexView,e.codexDraft={faction:i,tab:a,color:s,selected:c}}}export{G as mountCodex};
import{Ar as e,At as t,Bn as n,E as r,Fr as i,H as a,In as o,J as s,Ln as c,Mr as l,Pt as u,Rn as d,St as ee,Tr as f,U as p,V as m,Vr as h,W as g,Wr as _,Xn as v,Yn as y,_r as b,br as x,dr as S,jr as C,m as w,nr as T,o as E,p as D,s as O,tr as k,ur as te,v as A,xr as ne,xt as j,y as M,yr as N,zn as re}from"./index-B_4SsiwY.js";import{S as P,a as F,b as I,i as L,n as R,r as z,s as B,u as V}from"./factions-B9HAc_ds.js";import{n as H}from"./tactics-DdViMFoL.js";import{h as ie}from"./types-CsgDmRUL.js";import{t as U}from"./commandCards-2mBYMgVp.js";function ae(){let e=new y({antialias:!0,alpha:!0,powerPreference:`high-performance`});return e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.outputColorSpace=C,e.toneMapping=4,e.toneMappingExposure=1.2,e.shadowMap.enabled=!0,e.shadowMap.type=1,e}function W(r,a,p,m,g){let _=!g,y=g??ae(),C=y.domElement;C.style.width=`100%`,C.style.height=`100%`,m.appendChild(C);let w=new l,E=new f(38,1,.1,100);w.add(new S(`#bcd6ea`,`#3b2e1d`,1.8));let D=new T(`#ffe6bc`,3.2);D.position.set(-4,7,6),D.castShadow=!0,D.shadow.mapSize.set(1024,1024),w.add(D);let O=new T(`#9fc4ff`,1.8);O.position.set(5,3,-5),w.add(O);let A=new N(new k(2.5,2.8,.35,32),new ne({color:`#5c5445`,roughness:.9}));A.position.y=-.18,A.receiveShadow=!0,w.add(A);let M=new N(new e(2.1,2.4,48),new x({color:a,transparent:!0,opacity:.35,side:2,blending:2}));M.rotation.x=-Math.PI/2,M.position.y=.02,w.add(M);let P,I=0,L=null,z=2.2,V=1.4,H=7,ie=()=>{let e=b.degToRad(E.fov)/2,t=Math.atan(Math.tan(e)*Math.max(.35,E.aspect));return Math.min(e,t)},U=e=>e/Math.max(.1,Math.sin(ie()))*1.12,W=(e,r,a,s=`bounds`,l=`#ffd27a`,u)=>{L&&w.remove(L);let f={body:c(),team:n(r),roof:re(r),glow:d(l,1.4)},p=o(e,f);P=u&&t(p,u,f,ee(u));let m=new v().setFromObject(p),g=new h;m.getSize(g);let _=Math.max(g.x,g.z),y=Math.max(g.x,g.y,g.z),x=a/Math.max(.5,s===`footprint`?_:y);p.scale.setScalar(x);let S=new v().setFromObject(p),C=new h;S.getCenter(C),p.position.set(-C.x,-S.min.y+.05,-C.z),p.traverse(e=>{e instanceof N&&(e.castShadow=!0,e.receiveShadow=!0)}),w.add(p),L=p;let T=new v().setFromObject(p),E=new h;T.getSize(E),z=Math.max(.7,T.getBoundingSphere(new i).radius),V=(T.min.y+T.max.y)/2,H=U(z);let D=b.clamp(_*x/4.8,.72,2.1);A.scale.setScalar(D),M.scale.setScalar(D)};if(p?.kind===`unit`){let e=F.get(p.id);e&&W(s(e),a,e.isHero?3.8:e.role===`siege`||e.domain===`naval`?4.2:3.2,`bounds`,u(e.faction))}else if(p?.kind===`building`){let e=R.get(p.id);e&&W(j(e),a,e.category===`hall`?5.2:4.3,`footprint`,void 0,e)}else{let e=B(r).find(e=>e.category===`hall`);e&&W(j(e),a,5.2,`footprint`)}function G(e){let t=e.clientWidth,n=e.clientHeight;y.setSize(t,n,!1),C.width=Math.max(1,Math.floor(t*y.getPixelRatio())),C.height=Math.max(1,Math.floor(n*y.getPixelRatio())),E.aspect=t/Math.max(1,n),E.updateProjectionMatrix();let r=H,i=r>0?J/r:1;H=U(z),J=H*(Number.isFinite(i)?Math.max(.55,Math.min(2.4,i)):1)}let K=.6,q=0,J=H,Y=!1,oe=!1,X=0,Z=0,Q=.14,se=e=>{Y=!0,X=e.clientX,Z=e.clientY,C.setPointerCapture(e.pointerId)},ce=e=>{Y&&(K-=(e.clientX-X)*.008,Q=Math.max(-.08,Math.min(.9,Q+(e.clientY-Z)*.005)),X=e.clientX,Z=e.clientY)},$=()=>{Y=!1},le=e=>{e.preventDefault(),J=Math.max(H*.55,Math.min(H*2.4,J*(1+Math.sign(e.deltaY)*.08)))};C.addEventListener(`pointerdown`,se),C.addEventListener(`pointermove`,ce),C.addEventListener(`pointerup`,$),C.addEventListener(`pointercancel`,$),C.addEventListener(`wheel`,le,{passive:!1}),G(m);let ue=()=>G(m);return window.addEventListener(`resize`,ue),new URLSearchParams(window.location.search).has(`debug`)&&(window.__codexView={setView:(e,t=.14,n=J)=>{oe=!0,q=0,K=e,Q=t,J=n},info:()=>{if(!L)return null;E.updateMatrixWorld(),E.updateProjectionMatrix();let e=new v().setFromObject(L),t=new h,n=new h;e.getSize(t),e.getCenter(n);let r=1,i=1,a=0,o=0,s=new h;for(let t of[e.min.x,e.max.x])for(let n of[e.min.y,e.max.y])for(let c of[e.min.z,e.max.z]){s.set(t,n,c).project(E);let e=(s.x+1)/2,l=(1-s.y)/2;r=Math.min(r,e),i=Math.min(i,l),a=Math.max(a,e),o=Math.max(o,l)}return{distance:Math.round(J*100)/100,fitRadius:Math.round(z*100)/100,centerY:Math.round(V*100)/100,model:{width:Math.round(t.x*100)/100,height:Math.round(t.y*100)/100,depth:Math.round(t.z*100)/100,footprint:Math.round(Math.max(t.x,t.z)*100)/100},screen:{width:Math.round((a-r)*1e3)/1e3,height:Math.round((o-i)*1e3)/1e3,left:Math.round(r*1e3)/1e3,top:Math.round(i*1e3)/1e3,centerX:Math.round((r+a)/2*1e3)/1e3},canvas:{width:C.clientWidth,height:C.clientHeight,aspect:Math.round(E.aspect*100)/100}}}}),{group:L??new te,camera:E,renderer:y,canvas:C,update:e=>{I+=e,P?.(I),!Y&&!oe&&(q+=e*.12);let t=K+Math.sin(q)*.16,n=Math.max(.04,Math.min(1.15,.16+Q)),r=J*Math.cos(n);E.position.set(Math.sin(t)*r,V+J*Math.sin(n),Math.cos(t)*r),E.lookAt(0,V,0),M.rotation.z+=e*.15;let i=M.material;i.opacity=.24+Math.sin(performance.now()*.001)*.08},render:()=>y.render(w,E),dispose:()=>{window.removeEventListener(`resize`,ue),C.removeEventListener(`pointerdown`,se),C.removeEventListener(`pointermove`,ce),C.removeEventListener(`pointerup`,$),C.removeEventListener(`pointercancel`,$),C.removeEventListener(`wheel`,le),delete window.__codexView,A.geometry.dispose(),A.material.dispose(),M.geometry.dispose(),M.material.dispose(),D.shadow.map?.dispose(),w.clear(),_&&y.dispose(),C.remove()}}}function G(e,t){let n=e.codexDraft??{},i=n.faction??`lichtleut`,o=n.tab??`overview`,s=n.color??null,c=n.selected??null,l=null,u=null;t.innerHTML=`
    <section class="screen codex-screen">
      <header class="screen-header">
        <button class="back-btn" id="codex-back">${p(`back`,15)} ${_(`common.back`)}</button>
        <div class="header-title">
          <h1>${_(`codex.title`)}</h1>
        </div>
      </header>
      <div class="codex-layout">
        <aside class="codex-factions" id="codex-factions"></aside>
        <div class="codex-stage">
          <div class="codex-stage-top">
            <span class="codex-stage-title" id="codex-stage-title"></span>
            <span class="codex-stage-hint">${_(`codex.previewHint`)}</span>
          </div>
          <div class="codex-view-host" id="codex-view"></div>
          <div class="codex-colorbar" id="codex-colors"></div>
          <div class="codex-roster" id="codex-roster"></div>
        </div>
        <aside class="codex-info" id="codex-info"></aside>
      </div>
    </section>`;function d(){return L.get(i)}function ee(){let e=A(`#codex-factions`);e.innerHTML=z.map(e=>`<button class="codex-faction-btn ${e.id===i?`is-active`:``}" data-faction="${e.id}">
        ${m(e.id,34)}
        <span><span class="cf-name">${_(`factions.${e.id}.name`)}</span></span>
      </button>`).join(``),M(`[data-faction]`,e).forEach(e=>{e.addEventListener(`click`,()=>{i=e.dataset.faction,c=null,r.click(),k()})})}function f(){return s?O(s).hex:d().teamColor}function h(){let e=A(`#codex-colors`);e.innerHTML=`<button class="color-swatch faction ${s===null?`is-active`:``}" data-color="" style="background:${d().teamColor}" title="${_(`factions.${i}.name`)}"></button>`+E.map(e=>`<button class="color-swatch ${e.id===s?`is-active`:``}" data-color="${e.id}" style="background:${e.hex}" title="${_(e.nameKey)}"></button>`).join(``),M(`[data-color]`,e).forEach(e=>{e.addEventListener(`click`,()=>{s=e.dataset.color||null,h(),T(),r.click()})})}function v(){if(o===`buildings`)return B(i).map(e=>({id:e.id,name:_(e.nameKey),iconName:a[e.category]??`house`,kind:`building`}));let e=V(i);return(o===`heroes`?e.filter(e=>e.isHero):o===`units`?e.filter(e=>!e.isHero):[]).map(e=>({id:e.id,name:_(e.nameKey),iconName:g(e),kind:`unit`,level:e.tier}))}function y(){let e=A(`#codex-roster`);o===`overview`||o===`upgrades`?e.style.display=`none`:(e.style.display=`grid`,e.innerHTML=v().map(e=>`<button class="codex-card ${c?.kind===e.kind&&c.id===e.id?`is-active`:``}" data-item="${e.kind}:${e.id}" title="${w(e.name)}">
          ${p(e.iconName,22)}
          <span class="cc-name">${w(e.name)}</span>
          <span class="cc-level">${o===`buildings`?``:`T${e.level??1}`}</span>
        </button>`).join(``),M(`[data-item]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let[t,n]=(e.dataset.item??``).split(`:`);c={kind:t,id:n},r.click(),b(),y(),T()})}))}function b(){let e=A(`#codex-info`);d();let t=[{id:`overview`,label:_(`codex.overview`)},{id:`units`,label:_(`codex.roster`)},{id:`heroes`,label:_(`codex.heroes`)},{id:`buildings`,label:_(`codex.structures`)},{id:`upgrades`,label:_(`codex.upgrades`)}].map(e=>`<button class="codex-tab ${o===e.id?`is-active`:``}" data-tab="${e.id}">${e.label}</button>`).join(``),n=A(`#codex-stage-title`);if(n.textContent=`${_(`factions.${i}.name`)} · ${c?S():_(`codex.overview`)}`,o===`overview`||!c)e.innerHTML=`
        <div class="row" style="gap:12px;align-items:flex-start">
          ${m(i,58)}
          <div>
            <h2>${_(`factions.${i}.name`)}</h2>
          </div>
        </div>
        <div class="codex-tabs">${t}</div>
        ${o===`overview`?`
          <div class="codex-stats">
            <div class="stat-cell"><label>${_(`codex.roster`)}</label><strong>${V(i).filter(e=>!e.isHero).length}</strong><small>${_(`codex.heroes`)} ${V(i).filter(e=>e.isHero).length}</small></div>
            <div class="stat-cell"><label>${_(`codex.structures`)}</label><strong>${B(i).length}</strong></div>
            <div class="stat-cell"><label>${_(`codex.upgrades`)}</label><strong>${I.filter(e=>e.faction===i).length}</strong></div>
          </div>
        `:x(o)}
      `;else if(c.kind===`unit`){let n=F.get(c.id),r=n.isHero?P.filter(e=>e.heroId===n.id):[],i=H(n),a=e=>e.replace(/^(Ultimate|Ultimativ|究極|アルティメット|终极技能|终极)[:：]\s*/i,``);e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${p(g(n),30)}</span>
          <div><h2 style="font-size:24px">${_(n.nameKey)}</h2><div class="codex-sub">${_(ie(n))} · ${_(`factions.${n.faction}.name`)}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${w(_(n.descKey))}</p>
        <div class="codex-stats">
          ${C(_(`stats.hp`),String(Math.round(n.hp)))}
          ${C(_(`stats.damage`),String(Math.round(n.damage)),_(`damageTypes.${n.damageType}`))}
          ${C(_(`stats.armor`),String(Number(n.armor.toFixed(1))),_(`armorTypes.${n.armorType}`))}
          ${C(_(`stats.range`),n.range>2.5?String(Number(n.range.toFixed(1))):_(`stats.none`))}
          ${C(_(`stats.speed`),String(Number(n.speed.toFixed(1))))}
          ${C(_(`stats.supply`),String(n.supply))}
          ${C(_(`stats.tier`),String(n.tier))}
          ${C(_(`stats.vision`),String(n.vision))}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${D(n.cost,!0)}</span>
          <span class="chip">${p(`clock`,11)} ${n.buildTime}s</span>
          ${n.domain===`land`?``:`<span class="chip">${_(`domains.${n.domain}`)}</span>`}
          ${n.battalion?`<span class="chip">${_(`codex.members`)}: ${n.battalion.members}</span>`:``}
          ${n.battalion?.officer?`<span class="chip">${_(`codex.officer`)}</span>`:``}
          ${n.attackAir?`<span class="chip">${_(`codex.antiAir`)}</span>`:``}
          ${n.support?`<span class="chip">${_(n.support.kind===`repair`?`stats.repair`:`stats.heal`)} ${n.support.amount}</span>`:``}
          ${i.length?`<span class="chip">${_(`codex.tactics`)}: ${i.map(e=>_(`tactics.${e}.name`)).join(`, `)}</span>`:``}
        </div>
        ${n.isHero?`<span class="eyebrow">${_(`codex.abilities`)}</span><div class="col" style="gap:6px">${r.map(e=>`<div class="ability-row">${U(`ability_`+e.id,_(e.nameKey),40)}<div><h4 class="${e.ultimate?`ult`:``}">${e.ultimate?_(`codex.ultimate`)+`: `:``}${_(e.nameKey)}</h4><p>${e.ultimate?a(_(e.descKey)):_(e.descKey)}</p></div></div>`).join(``)}</div>`:``}
      `}else if(c.kind===`building`){let n=R.get(c.id),r=n.trains.map(e=>F.get(e)).filter(Boolean),i=I.filter(e=>n.researches.includes(e.id));e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${p(a[n.category]??`house`,30)}</span>
          <div><h2 style="font-size:24px">${_(n.nameKey)}</h2><div class="codex-sub">${_(`factions.${n.faction}.name`)} · ${n.sizeX}×${n.sizeZ}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${w(_(n.descKey))}</p>
        <div class="codex-stats">
          ${C(_(`stats.hp`),String(Math.round(n.hp)))}
          ${C(_(`stats.armor`),String(Number(n.armor.toFixed(1))),_(`armorTypes.${n.armorType}`))}
          ${C(_(`stats.tier`),String(n.tier))}
          ${C(_(`stats.buildTime`),`${n.buildTime}s`)}
          ${C(_(`stats.supply`),n.supplyBonus?`+${n.supplyBonus}`:_(`stats.none`))}
          ${C(_(`stats.vision`),String(n.vision))}
          ${n.suppliesPerSecond>0?C(_(`codex.income`),`${n.suppliesPerSecond}/s`):``}
          ${n.attackDamage>0?C(_(`codex.towerAttack`),`${n.attackDamage}`,`${_(`stats.range`)} ${n.attackRange}`):``}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${D(n.cost)}</span>
        </div>
        ${r.length?`<span class="eyebrow">${_(`codex.produces`)}</span><div class="row wrap" style="gap:4px">${r.map(e=>`<span class="chip">${_(e.nameKey)}</span>`).join(``)}</div>`:``}
        ${i.length?`<span class="eyebrow">${_(`codex.researches`)}</span><div class="row wrap" style="gap:4px">${i.map(e=>`<span class="chip">${U(`research_`+e.id,_(e.nameKey),26)}${_(e.nameKey)}</span>`).join(``)}</div>`:``}
      `}else if(c.kind===`upgrade`){let n=I.find(e=>e.id===c.id);e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <h2 class="research-heading">${U(`research_`+n.id,_(n.nameKey),50)}${_(n.nameKey)}</h2>
        <p class="model-description">${w(_(n.descKey))}</p>
        <div class="codex-stats">
          ${C(_(`stats.tier`),String(n.tier))}
          ${C(_(`stats.buildTime`),`${n.researchTime}s`)}
        </div>
        <div class="row wrap" style="gap:6px">${D(n.cost)?`<span class="chip">${D(n.cost)}</span>`:``}</div>
      `}M(`[data-tab]`,e).forEach(e=>{e.addEventListener(`click`,()=>{o=e.dataset.tab,c=null,r.click(),k()})})}function x(e){return e===`upgrades`?`<div class="col" style="gap:6px">${I.filter(e=>e.faction===i).map(e=>`<button class="ability-row" data-upgrade="${e.id}" style="width:100%;text-align:left">${U(`research_`+e.id,_(e.nameKey),40)}<div><h4>${_(e.nameKey)}</h4><p>${_(e.descKey)}</p></div></button>`).join(``)}</div>`:`<p class="small muted">${_(`codex.selectUnit`)}</p>`}function S(){return c?c.kind===`unit`?_(F.get(c.id).nameKey):c.kind===`building`?_(R.get(c.id).nameKey):_(I.find(e=>e.id===c.id)?.nameKey??``):``}function C(e,t,n=``){return`<div class="stat-cell"><label>${e}</label><strong>${t}</strong>${n?`<small>${n}</small>`:``}</div>`}function T(){u?.dispose();let t=A(`#codex-view`);t.innerHTML=``;try{l??=ae(),u=W(i,f(),c,t,l),e.setViewer(u.update,u.render)}catch(t){console.error(`[codex] viewer failed`,t),e.setViewer(null,null)}}function k(){ee(),h(),y(),b(),T(),M(`[data-upgrade]`).forEach(e=>{e.addEventListener(`click`,()=>{c={kind:`upgrade`,id:e.dataset.upgrade??``},o=`upgrades`,r.click(),b(),y(),T()})}),e.codexDraft={faction:i,tab:o,color:s,selected:c}}return A(`#codex-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),k(),()=>{e.setViewer(null,null),u?.dispose(),u=null,l?.dispose(),l=null,delete window.__codexView,e.codexDraft={faction:i,tab:o,color:s,selected:c}}}export{G as mountCodex};
import{Dn as e,Nn as t,St as n,T as r,Tn as i,U as a,V as o,bn as s,er as c,lt as l,ot as u,pt as d,r as f,ut as p,v as m}from"./three.core-pPyCTTZr.js";import{E as h,Gn as g,H as _,It as v,J as y,Mt as b,Qn as x,St as S,U as C,Un as ee,V as w,W as T,Wn as te,Xn as ne,_r as E,br as D,m as O,o as k,p as A,s as j,v as M,xt as re,y as N}from"./index-C_Oct8XD.js";import{C as P,a as F,i as I,n as L,r as R,s as z,u as B,x as V}from"./factions-DjhXzT2N.js";import{n as H}from"./tactics-Bv9-2EMa.js";import{h as ie}from"./types-Cpkhql5d.js";import{t as U}from"./commandCards-C50i8JiS.js";function ae(){let e=new E({antialias:!0,alpha:!0,powerPreference:`high-performance`});return e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.outputColorSpace=i,e.toneMapping=4,e.toneMappingExposure=1.2,e.shadowMap.enabled=!0,e.shadowMap.type=1,e}function W(i,h,_,C,w){let T=!w,E=w??ae(),D=E.domElement;D.style.width=`100%`,D.style.height=`100%`,C.appendChild(D);let O=new e,k=new n(38,1,.1,100);O.add(new a(`#bcd6ea`,`#3b2e1d`,1.8));let A=new r(`#ffe6bc`,3.2);A.position.set(-4,7,6),A.castShadow=!0,A.shadow.mapSize.set(1024,1024),O.add(A);let j=new r(`#9fc4ff`,1.8);j.position.set(5,3,-5),O.add(j);let M=new l(new m(2.5,2.8,.35,32),new d({color:`#5c5445`,roughness:.9}));M.position.y=-.18,M.receiveShadow=!0,O.add(M);let N=new l(new s(2.1,2.4,48),new p({color:h,transparent:!0,opacity:.35,side:2,blending:2}));N.rotation.x=-Math.PI/2,N.position.y=.02,O.add(N);let P,I=0,R=null,B=2.2,V=1.4,H=7,ie=()=>{let e=u.degToRad(k.fov)/2,t=Math.atan(Math.tan(e)*Math.max(.35,k.aspect));return Math.min(e,t)},U=e=>e/Math.max(.1,Math.sin(ie()))*1.12,W=(e,n,r,i=`bounds`,a=`#ffd27a`,o)=>{R&&O.remove(R);let s={body:te(),team:x(n),roof:ne(n),glow:g(a,1.4)},d=ee(e,s);P=o&&b(d,o,s,S(o));let p=new f().setFromObject(d),m=new c;p.getSize(m);let h=Math.max(m.x,m.z),_=Math.max(m.x,m.y,m.z),v=r/Math.max(.5,i===`footprint`?h:_);d.scale.setScalar(v);let y=new f().setFromObject(d),C=new c;y.getCenter(C),d.position.set(-C.x,-y.min.y+.05,-C.z),d.traverse(e=>{e instanceof l&&(e.castShadow=!0,e.receiveShadow=!0)}),O.add(d),R=d;let w=new f().setFromObject(d),T=new c;w.getSize(T),B=Math.max(.7,w.getBoundingSphere(new t).radius),V=(w.min.y+w.max.y)/2,H=U(B);let E=u.clamp(h*v/4.8,.72,2.1);M.scale.setScalar(E),N.scale.setScalar(E)};if(_?.kind===`unit`){let e=F.get(_.id);e&&W(y(e),h,e.isHero?3.8:e.role===`siege`||e.domain===`naval`?4.2:3.2,`bounds`,v(e.faction))}else if(_?.kind===`building`){let e=L.get(_.id);e&&W(re(e),h,e.category===`hall`?5.2:4.3,`footprint`,void 0,e)}else{let e=z(i).find(e=>e.category===`hall`);e&&W(re(e),h,5.2,`footprint`)}function G(e){let t=e.clientWidth,n=e.clientHeight;E.setSize(t,n,!1),D.width=Math.max(1,Math.floor(t*E.getPixelRatio())),D.height=Math.max(1,Math.floor(n*E.getPixelRatio())),k.aspect=t/Math.max(1,n),k.updateProjectionMatrix();let r=H,i=r>0?J/r:1;H=U(B),J=H*(Number.isFinite(i)?Math.max(.55,Math.min(2.4,i)):1)}let K=.6,q=0,J=H,Y=!1,oe=!1,X=0,Z=0,Q=.14,se=e=>{Y=!0,X=e.clientX,Z=e.clientY,D.setPointerCapture(e.pointerId)},ce=e=>{Y&&(K-=(e.clientX-X)*.008,Q=Math.max(-.08,Math.min(.9,Q+(e.clientY-Z)*.005)),X=e.clientX,Z=e.clientY)},$=()=>{Y=!1},le=e=>{e.preventDefault(),J=Math.max(H*.55,Math.min(H*2.4,J*(1+Math.sign(e.deltaY)*.08)))};D.addEventListener(`pointerdown`,se),D.addEventListener(`pointermove`,ce),D.addEventListener(`pointerup`,$),D.addEventListener(`pointercancel`,$),D.addEventListener(`wheel`,le,{passive:!1}),G(C);let ue=()=>G(C);return window.addEventListener(`resize`,ue),new URLSearchParams(window.location.search).has(`debug`)&&(window.__codexView={setView:(e,t=.14,n=J)=>{oe=!0,q=0,K=e,Q=t,J=n},info:()=>{if(!R)return null;k.updateMatrixWorld(),k.updateProjectionMatrix();let e=new f().setFromObject(R),t=new c,n=new c;e.getSize(t),e.getCenter(n);let r=1,i=1,a=0,o=0,s=new c;for(let t of[e.min.x,e.max.x])for(let n of[e.min.y,e.max.y])for(let c of[e.min.z,e.max.z]){s.set(t,n,c).project(k);let e=(s.x+1)/2,l=(1-s.y)/2;r=Math.min(r,e),i=Math.min(i,l),a=Math.max(a,e),o=Math.max(o,l)}return{distance:Math.round(J*100)/100,fitRadius:Math.round(B*100)/100,centerY:Math.round(V*100)/100,model:{width:Math.round(t.x*100)/100,height:Math.round(t.y*100)/100,depth:Math.round(t.z*100)/100,footprint:Math.round(Math.max(t.x,t.z)*100)/100},screen:{width:Math.round((a-r)*1e3)/1e3,height:Math.round((o-i)*1e3)/1e3,left:Math.round(r*1e3)/1e3,top:Math.round(i*1e3)/1e3,centerX:Math.round((r+a)/2*1e3)/1e3},canvas:{width:D.clientWidth,height:D.clientHeight,aspect:Math.round(k.aspect*100)/100}}}}),{group:R??new o,camera:k,renderer:E,canvas:D,update:e=>{I+=e,P?.(I),!Y&&!oe&&(q+=e*.12);let t=K+Math.sin(q)*.16,n=Math.max(.04,Math.min(1.15,.16+Q)),r=J*Math.cos(n);k.position.set(Math.sin(t)*r,V+J*Math.sin(n),Math.cos(t)*r),k.lookAt(0,V,0),N.rotation.z+=e*.15;let i=N.material;i.opacity=.24+Math.sin(performance.now()*.001)*.08},render:()=>E.render(O,k),dispose:()=>{window.removeEventListener(`resize`,ue),D.removeEventListener(`pointerdown`,se),D.removeEventListener(`pointermove`,ce),D.removeEventListener(`pointerup`,$),D.removeEventListener(`pointercancel`,$),D.removeEventListener(`wheel`,le),delete window.__codexView,M.geometry.dispose(),M.material.dispose(),N.geometry.dispose(),N.material.dispose(),A.shadow.map?.dispose(),O.clear(),T&&E.dispose(),D.remove()}}}function G(e,t){let n=e.codexDraft??{},r=n.faction??`lichtleut`,i=n.tab??`overview`,a=n.color??null,o=n.selected??null,s=null,c=null;t.innerHTML=`
    <section class="screen codex-screen">
      <header class="screen-header">
        <button class="back-btn" id="codex-back">${C(`back`,15)} ${D(`common.back`)}</button>
        <div class="header-title">
          <h1>${D(`codex.title`)}</h1>
        </div>
      </header>
      <div class="codex-layout">
        <aside class="codex-factions" id="codex-factions"></aside>
        <div class="codex-stage">
          <div class="codex-stage-top">
            <span class="codex-stage-title" id="codex-stage-title"></span>
            <span class="codex-stage-hint">${D(`codex.previewHint`)}</span>
          </div>
          <div class="codex-view-host" id="codex-view"></div>
          <div class="codex-colorbar" id="codex-colors"></div>
          <div class="codex-roster" id="codex-roster"></div>
        </div>
        <aside class="codex-info" id="codex-info"></aside>
      </div>
    </section>`;function l(){return I.get(r)}function u(){let e=M(`#codex-factions`);e.innerHTML=R.map(e=>`<button class="codex-faction-btn ${e.id===r?`is-active`:``}" data-faction="${e.id}">
        ${w(e.id,34)}
        <span><span class="cf-name">${D(`factions.${e.id}.name`)}</span></span>
      </button>`).join(``),N(`[data-faction]`,e).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.faction,o=null,h.click(),S()})})}function d(){return a?j(a).hex:l().teamColor}function f(){let e=M(`#codex-colors`);e.innerHTML=`<button class="color-swatch faction ${a===null?`is-active`:``}" data-color="" style="background:${l().teamColor}" title="${D(`factions.${r}.name`)}"></button>`+k.map(e=>`<button class="color-swatch ${e.id===a?`is-active`:``}" data-color="${e.id}" style="background:${e.hex}" title="${D(e.nameKey)}"></button>`).join(``),N(`[data-color]`,e).forEach(e=>{e.addEventListener(`click`,()=>{a=e.dataset.color||null,f(),x(),h.click()})})}function p(){if(i===`buildings`)return z(r).map(e=>({id:e.id,name:D(e.nameKey),iconName:_[e.category]??`house`,kind:`building`}));let e=B(r);return(i===`heroes`?e.filter(e=>e.isHero):i===`units`?e.filter(e=>!e.isHero):[]).map(e=>({id:e.id,name:D(e.nameKey),iconName:T(e),kind:`unit`,level:e.tier}))}function m(){let e=M(`#codex-roster`);i===`overview`||i===`upgrades`?e.style.display=`none`:(e.style.display=`grid`,e.innerHTML=p().map(e=>`<button class="codex-card ${o?.kind===e.kind&&o.id===e.id?`is-active`:``}" data-item="${e.kind}:${e.id}" title="${O(e.name)}">
          ${C(e.iconName,22)}
          <span class="cc-name">${O(e.name)}</span>
          <span class="cc-level">${i===`buildings`?``:`T${e.level??1}`}</span>
        </button>`).join(``),N(`[data-item]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let[t,n]=(e.dataset.item??``).split(`:`);o={kind:t,id:n},h.click(),g(),m(),x()})}))}function g(){let e=M(`#codex-info`);l();let t=[{id:`overview`,label:D(`codex.overview`)},{id:`units`,label:D(`codex.roster`)},{id:`heroes`,label:D(`codex.heroes`)},{id:`buildings`,label:D(`codex.structures`)},{id:`upgrades`,label:D(`codex.upgrades`)}].map(e=>`<button class="codex-tab ${i===e.id?`is-active`:``}" data-tab="${e.id}">${e.label}</button>`).join(``),n=M(`#codex-stage-title`);if(n.textContent=`${D(`factions.${r}.name`)} · ${o?y():D(`codex.overview`)}`,i===`overview`||!o)e.innerHTML=`
        <div class="row" style="gap:12px;align-items:flex-start">
          ${w(r,58)}
          <div>
            <h2>${D(`factions.${r}.name`)}</h2>
          </div>
        </div>
        <div class="codex-tabs">${t}</div>
        ${i===`overview`?`
          <div class="codex-stats">
            <div class="stat-cell"><label>${D(`codex.roster`)}</label><strong>${B(r).filter(e=>!e.isHero).length}</strong><small>${D(`codex.heroes`)} ${B(r).filter(e=>e.isHero).length}</small></div>
            <div class="stat-cell"><label>${D(`codex.structures`)}</label><strong>${z(r).length}</strong></div>
            <div class="stat-cell"><label>${D(`codex.upgrades`)}</label><strong>${V.filter(e=>e.faction===r).length}</strong></div>
          </div>
        `:v(i)}
      `;else if(o.kind===`unit`){let n=F.get(o.id),r=n.isHero?P.filter(e=>e.heroId===n.id):[],i=H(n),a=e=>e.replace(/^(Ultimate|Ultimativ|究極|アルティメット|终极技能|终极)[:：]\s*/i,``);e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${C(T(n),30)}</span>
          <div><h2 style="font-size:24px">${D(n.nameKey)}</h2><div class="codex-sub">${D(ie(n))} · ${D(`factions.${n.faction}.name`)}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${O(D(n.descKey))}</p>
        <div class="codex-stats">
          ${b(D(`stats.hp`),String(Math.round(n.hp)))}
          ${b(D(`stats.damage`),String(Math.round(n.damage)),D(`damageTypes.${n.damageType}`))}
          ${b(D(`stats.armor`),String(Number(n.armor.toFixed(1))),D(`armorTypes.${n.armorType}`))}
          ${b(D(`stats.range`),n.range>2.5?String(Number(n.range.toFixed(1))):D(`stats.none`))}
          ${b(D(`stats.speed`),String(Number(n.speed.toFixed(1))))}
          ${b(D(`stats.supply`),String(n.supply))}
          ${b(D(`stats.tier`),String(n.tier))}
          ${b(D(`stats.vision`),String(n.vision))}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${A(n.cost,!0)}</span>
          <span class="chip">${C(`clock`,11)} ${n.buildTime}s</span>
          ${n.domain===`land`?``:`<span class="chip">${D(`domains.${n.domain}`)}</span>`}
          ${n.battalion?`<span class="chip">${D(`codex.members`)}: ${n.battalion.members}</span>`:``}
          ${n.battalion?.officer?`<span class="chip">${D(`codex.officer`)}</span>`:``}
          ${n.attackAir?`<span class="chip">${D(`codex.antiAir`)}</span>`:``}
          ${n.support?`<span class="chip">${D(n.support.kind===`repair`?`stats.repair`:`stats.heal`)} ${n.support.amount}</span>`:``}
          ${i.length?`<span class="chip">${D(`codex.tactics`)}: ${i.map(e=>D(`tactics.${e}.name`)).join(`, `)}</span>`:``}
        </div>
        ${n.isHero?`<span class="eyebrow">${D(`codex.abilities`)}</span><div class="col" style="gap:6px">${r.map(e=>`<div class="ability-row">${U(`ability_`+e.id,D(e.nameKey),40)}<div><h4 class="${e.ultimate?`ult`:``}">${e.ultimate?D(`codex.ultimate`)+`: `:``}${D(e.nameKey)}</h4><p>${e.ultimate?a(D(e.descKey)):D(e.descKey)}</p></div></div>`).join(``)}</div>`:``}
      `}else if(o.kind===`building`){let n=L.get(o.id),r=n.trains.map(e=>F.get(e)).filter(Boolean),i=V.filter(e=>n.researches.includes(e.id));e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${C(_[n.category]??`house`,30)}</span>
          <div><h2 style="font-size:24px">${D(n.nameKey)}</h2><div class="codex-sub">${D(`factions.${n.faction}.name`)} · ${n.sizeX}×${n.sizeZ}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${O(D(n.descKey))}</p>
        <div class="codex-stats">
          ${b(D(`stats.hp`),String(Math.round(n.hp)))}
          ${b(D(`stats.armor`),String(Number(n.armor.toFixed(1))),D(`armorTypes.${n.armorType}`))}
          ${b(D(`stats.tier`),String(n.tier))}
          ${b(D(`stats.buildTime`),`${n.buildTime}s`)}
          ${b(D(`stats.supply`),n.supplyBonus?`+${n.supplyBonus}`:D(`stats.none`))}
          ${b(D(`stats.vision`),String(n.vision))}
          ${n.suppliesPerSecond>0?b(D(`codex.income`),`${n.suppliesPerSecond}/s`):``}
          ${n.attackDamage>0?b(D(`codex.towerAttack`),`${n.attackDamage}`,`${D(`stats.range`)} ${n.attackRange}`):``}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${A(n.cost)}</span>
        </div>
        ${r.length?`<span class="eyebrow">${D(`codex.produces`)}</span><div class="row wrap" style="gap:4px">${r.map(e=>`<span class="chip">${D(e.nameKey)}</span>`).join(``)}</div>`:``}
        ${i.length?`<span class="eyebrow">${D(`codex.researches`)}</span><div class="row wrap" style="gap:4px">${i.map(e=>`<span class="chip">${U(`research_`+e.id,D(e.nameKey),26)}${D(e.nameKey)}</span>`).join(``)}</div>`:``}
      `}else if(o.kind===`upgrade`){let n=V.find(e=>e.id===o.id);e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <h2 class="research-heading">${U(`research_`+n.id,D(n.nameKey),50)}${D(n.nameKey)}</h2>
        <p class="model-description">${O(D(n.descKey))}</p>
        <div class="codex-stats">
          ${b(D(`stats.tier`),String(n.tier))}
          ${b(D(`stats.buildTime`),`${n.researchTime}s`)}
        </div>
        <div class="row wrap" style="gap:6px">${A(n.cost)?`<span class="chip">${A(n.cost)}</span>`:``}</div>
      `}N(`[data-tab]`,e).forEach(e=>{e.addEventListener(`click`,()=>{i=e.dataset.tab,o=null,h.click(),S()})})}function v(e){return e===`upgrades`?`<div class="col" style="gap:6px">${V.filter(e=>e.faction===r).map(e=>`<button class="ability-row" data-upgrade="${e.id}" style="width:100%;text-align:left">${U(`research_`+e.id,D(e.nameKey),40)}<div><h4>${D(e.nameKey)}</h4><p>${D(e.descKey)}</p></div></button>`).join(``)}</div>`:`<p class="small muted">${D(`codex.selectUnit`)}</p>`}function y(){return o?o.kind===`unit`?D(F.get(o.id).nameKey):o.kind===`building`?D(L.get(o.id).nameKey):D(V.find(e=>e.id===o.id)?.nameKey??``):``}function b(e,t,n=``){return`<div class="stat-cell"><label>${e}</label><strong>${t}</strong>${n?`<small>${n}</small>`:``}</div>`}function x(){c?.dispose();let t=M(`#codex-view`);t.innerHTML=``;try{s??=ae(),c=W(r,d(),o,t,s),e.setViewer(c.update,c.render)}catch(t){console.error(`[codex] viewer failed`,t),e.setViewer(null,null)}}function S(){u(),f(),m(),g(),x(),N(`[data-upgrade]`).forEach(e=>{e.addEventListener(`click`,()=>{o={kind:`upgrade`,id:e.dataset.upgrade??``},i=`upgrades`,h.click(),g(),m(),x()})}),e.codexDraft={faction:r,tab:i,color:a,selected:o}}return M(`#codex-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),S(),()=>{e.setViewer(null,null),c?.dispose(),c=null,s?.dispose(),s=null,delete window.__codexView,e.codexDraft={faction:r,tab:i,color:a,selected:o}}}export{G as mountCodex};
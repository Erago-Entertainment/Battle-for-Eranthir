import{$n as e,B as t,Dn as n,H as r,Mn as i,St as a,T as o,Tn as s,bn as c,lt as l,ot as u,pt as d,r as f,ut as p,v as m}from"./three.core-Bc_M3pQz.js";import{At as h,Bn as ee,E as g,H as _,In as te,J as v,Ln as y,Pt as b,Qn as x,Rn as ne,St as re,U as S,V as C,W as w,Yn as T,m as E,o as D,p as O,s as k,v as A,xt as j,y as M,zn as ie}from"./index-C9AO3Esd.js";import{S as N,a as P,b as F,i as I,n as L,r as R,s as z,u as B}from"./factions-B9HAc_ds.js";import{n as V}from"./tactics-DdViMFoL.js";import{h as H}from"./types-CsgDmRUL.js";import{t as U}from"./commandCards-DEh4QjBn.js";function ae(){let e=new T({antialias:!0,alpha:!0,powerPreference:`high-performance`});return e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.outputColorSpace=s,e.toneMapping=4,e.toneMappingExposure=1.2,e.shadowMap.enabled=!0,e.shadowMap.type=1,e}function W(s,g,_,x,S){let C=!S,w=S??ae(),T=w.domElement;T.style.width=`100%`,T.style.height=`100%`,x.appendChild(T);let E=new n,D=new a(38,1,.1,100);E.add(new r(`#bcd6ea`,`#3b2e1d`,1.8));let O=new o(`#ffe6bc`,3.2);O.position.set(-4,7,6),O.castShadow=!0,O.shadow.mapSize.set(1024,1024),E.add(O);let k=new o(`#9fc4ff`,1.8);k.position.set(5,3,-5),E.add(k);let A=new l(new m(2.5,2.8,.35,32),new d({color:`#5c5445`,roughness:.9}));A.position.y=-.18,A.receiveShadow=!0,E.add(A);let M=new l(new c(2.1,2.4,48),new p({color:g,transparent:!0,opacity:.35,side:2,blending:2}));M.rotation.x=-Math.PI/2,M.position.y=.02,E.add(M);let N,F=0,I=null,R=2.2,B=1.4,V=7,H=()=>{let e=u.degToRad(D.fov)/2,t=Math.atan(Math.tan(e)*Math.max(.35,D.aspect));return Math.min(e,t)},U=e=>e/Math.max(.1,Math.sin(H()))*1.12,W=(t,n,r,a=`bounds`,o=`#ffd27a`,s)=>{I&&E.remove(I);let c={body:y(),team:ee(n),roof:ie(n),glow:ne(o,1.4)},d=te(t,c);N=s&&h(d,s,c,re(s));let p=new f().setFromObject(d),m=new e;p.getSize(m);let g=Math.max(m.x,m.z),_=Math.max(m.x,m.y,m.z),v=r/Math.max(.5,a===`footprint`?g:_);d.scale.setScalar(v);let b=new f().setFromObject(d),x=new e;b.getCenter(x),d.position.set(-x.x,-b.min.y+.05,-x.z),d.traverse(e=>{e instanceof l&&(e.castShadow=!0,e.receiveShadow=!0)}),E.add(d),I=d;let S=new f().setFromObject(d),C=new e;S.getSize(C),R=Math.max(.7,S.getBoundingSphere(new i).radius),B=(S.min.y+S.max.y)/2,V=U(R);let w=u.clamp(g*v/4.8,.72,2.1);A.scale.setScalar(w),M.scale.setScalar(w)};if(_?.kind===`unit`){let e=P.get(_.id);e&&W(v(e),g,e.isHero?3.8:e.role===`siege`||e.domain===`naval`?4.2:3.2,`bounds`,b(e.faction))}else if(_?.kind===`building`){let e=L.get(_.id);e&&W(j(e),g,e.category===`hall`?5.2:4.3,`footprint`,void 0,e)}else{let e=z(s).find(e=>e.category===`hall`);e&&W(j(e),g,5.2,`footprint`)}function G(e){let t=e.clientWidth,n=e.clientHeight;w.setSize(t,n,!1),T.width=Math.max(1,Math.floor(t*w.getPixelRatio())),T.height=Math.max(1,Math.floor(n*w.getPixelRatio())),D.aspect=t/Math.max(1,n),D.updateProjectionMatrix();let r=V,i=r>0?J/r:1;V=U(R),J=V*(Number.isFinite(i)?Math.max(.55,Math.min(2.4,i)):1)}let K=.6,q=0,J=V,Y=!1,oe=!1,X=0,Z=0,Q=.14,se=e=>{Y=!0,X=e.clientX,Z=e.clientY,T.setPointerCapture(e.pointerId)},ce=e=>{Y&&(K-=(e.clientX-X)*.008,Q=Math.max(-.08,Math.min(.9,Q+(e.clientY-Z)*.005)),X=e.clientX,Z=e.clientY)},$=()=>{Y=!1},le=e=>{e.preventDefault(),J=Math.max(V*.55,Math.min(V*2.4,J*(1+Math.sign(e.deltaY)*.08)))};T.addEventListener(`pointerdown`,se),T.addEventListener(`pointermove`,ce),T.addEventListener(`pointerup`,$),T.addEventListener(`pointercancel`,$),T.addEventListener(`wheel`,le,{passive:!1}),G(x);let ue=()=>G(x);return window.addEventListener(`resize`,ue),new URLSearchParams(window.location.search).has(`debug`)&&(window.__codexView={setView:(e,t=.14,n=J)=>{oe=!0,q=0,K=e,Q=t,J=n},info:()=>{if(!I)return null;D.updateMatrixWorld(),D.updateProjectionMatrix();let t=new f().setFromObject(I),n=new e,r=new e;t.getSize(n),t.getCenter(r);let i=1,a=1,o=0,s=0,c=new e;for(let e of[t.min.x,t.max.x])for(let n of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z]){c.set(e,n,r).project(D);let t=(c.x+1)/2,l=(1-c.y)/2;i=Math.min(i,t),a=Math.min(a,l),o=Math.max(o,t),s=Math.max(s,l)}return{distance:Math.round(J*100)/100,fitRadius:Math.round(R*100)/100,centerY:Math.round(B*100)/100,model:{width:Math.round(n.x*100)/100,height:Math.round(n.y*100)/100,depth:Math.round(n.z*100)/100,footprint:Math.round(Math.max(n.x,n.z)*100)/100},screen:{width:Math.round((o-i)*1e3)/1e3,height:Math.round((s-a)*1e3)/1e3,left:Math.round(i*1e3)/1e3,top:Math.round(a*1e3)/1e3,centerX:Math.round((i+o)/2*1e3)/1e3},canvas:{width:T.clientWidth,height:T.clientHeight,aspect:Math.round(D.aspect*100)/100}}}}),{group:I??new t,camera:D,renderer:w,canvas:T,update:e=>{F+=e,N?.(F),!Y&&!oe&&(q+=e*.12);let t=K+Math.sin(q)*.16,n=Math.max(.04,Math.min(1.15,.16+Q)),r=J*Math.cos(n);D.position.set(Math.sin(t)*r,B+J*Math.sin(n),Math.cos(t)*r),D.lookAt(0,B,0),M.rotation.z+=e*.15;let i=M.material;i.opacity=.24+Math.sin(performance.now()*.001)*.08},render:()=>w.render(E,D),dispose:()=>{window.removeEventListener(`resize`,ue),T.removeEventListener(`pointerdown`,se),T.removeEventListener(`pointermove`,ce),T.removeEventListener(`pointerup`,$),T.removeEventListener(`pointercancel`,$),T.removeEventListener(`wheel`,le),delete window.__codexView,A.geometry.dispose(),A.material.dispose(),M.geometry.dispose(),M.material.dispose(),O.shadow.map?.dispose(),E.clear(),C&&w.dispose(),T.remove()}}}function G(e,t){let n=e.codexDraft??{},r=n.faction??`lichtleut`,i=n.tab??`overview`,a=n.color??null,o=n.selected??null,s=null,c=null;t.innerHTML=`
    <section class="screen codex-screen">
      <header class="screen-header">
        <button class="back-btn" id="codex-back">${S(`back`,15)} ${x(`common.back`)}</button>
        <div class="header-title">
          <h1>${x(`codex.title`)}</h1>
        </div>
      </header>
      <div class="codex-layout">
        <aside class="codex-factions" id="codex-factions"></aside>
        <div class="codex-stage">
          <div class="codex-stage-top">
            <span class="codex-stage-title" id="codex-stage-title"></span>
            <span class="codex-stage-hint">${x(`codex.previewHint`)}</span>
          </div>
          <div class="codex-view-host" id="codex-view"></div>
          <div class="codex-colorbar" id="codex-colors"></div>
          <div class="codex-roster" id="codex-roster"></div>
        </div>
        <aside class="codex-info" id="codex-info"></aside>
      </div>
    </section>`;function l(){return I.get(r)}function u(){let e=A(`#codex-factions`);e.innerHTML=R.map(e=>`<button class="codex-faction-btn ${e.id===r?`is-active`:``}" data-faction="${e.id}">
        ${C(e.id,34)}
        <span><span class="cf-name">${x(`factions.${e.id}.name`)}</span></span>
      </button>`).join(``),M(`[data-faction]`,e).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.faction,o=null,g.click(),b()})})}function d(){return a?k(a).hex:l().teamColor}function f(){let e=A(`#codex-colors`);e.innerHTML=`<button class="color-swatch faction ${a===null?`is-active`:``}" data-color="" style="background:${l().teamColor}" title="${x(`factions.${r}.name`)}"></button>`+D.map(e=>`<button class="color-swatch ${e.id===a?`is-active`:``}" data-color="${e.id}" style="background:${e.hex}" title="${x(e.nameKey)}"></button>`).join(``),M(`[data-color]`,e).forEach(e=>{e.addEventListener(`click`,()=>{a=e.dataset.color||null,f(),y(),g.click()})})}function p(){if(i===`buildings`)return z(r).map(e=>({id:e.id,name:x(e.nameKey),iconName:_[e.category]??`house`,kind:`building`}));let e=B(r);return(i===`heroes`?e.filter(e=>e.isHero):i===`units`?e.filter(e=>!e.isHero):[]).map(e=>({id:e.id,name:x(e.nameKey),iconName:w(e),kind:`unit`,level:e.tier}))}function m(){let e=A(`#codex-roster`);i===`overview`||i===`upgrades`?e.style.display=`none`:(e.style.display=`grid`,e.innerHTML=p().map(e=>`<button class="codex-card ${o?.kind===e.kind&&o.id===e.id?`is-active`:``}" data-item="${e.kind}:${e.id}" title="${E(e.name)}">
          ${S(e.iconName,22)}
          <span class="cc-name">${E(e.name)}</span>
          <span class="cc-level">${i===`buildings`?``:`T${e.level??1}`}</span>
        </button>`).join(``),M(`[data-item]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let[t,n]=(e.dataset.item??``).split(`:`);o={kind:t,id:n},g.click(),h(),m(),y()})}))}function h(){let e=A(`#codex-info`);l();let t=[{id:`overview`,label:x(`codex.overview`)},{id:`units`,label:x(`codex.roster`)},{id:`heroes`,label:x(`codex.heroes`)},{id:`buildings`,label:x(`codex.structures`)},{id:`upgrades`,label:x(`codex.upgrades`)}].map(e=>`<button class="codex-tab ${i===e.id?`is-active`:``}" data-tab="${e.id}">${e.label}</button>`).join(``),n=A(`#codex-stage-title`);if(n.textContent=`${x(`factions.${r}.name`)} · ${o?te():x(`codex.overview`)}`,i===`overview`||!o)e.innerHTML=`
        <div class="row" style="gap:12px;align-items:flex-start">
          ${C(r,58)}
          <div>
            <h2>${x(`factions.${r}.name`)}</h2>
          </div>
        </div>
        <div class="codex-tabs">${t}</div>
        ${i===`overview`?`
          <div class="codex-stats">
            <div class="stat-cell"><label>${x(`codex.roster`)}</label><strong>${B(r).filter(e=>!e.isHero).length}</strong><small>${x(`codex.heroes`)} ${B(r).filter(e=>e.isHero).length}</small></div>
            <div class="stat-cell"><label>${x(`codex.structures`)}</label><strong>${z(r).length}</strong></div>
            <div class="stat-cell"><label>${x(`codex.upgrades`)}</label><strong>${F.filter(e=>e.faction===r).length}</strong></div>
          </div>
        `:ee(i)}
      `;else if(o.kind===`unit`){let n=P.get(o.id),r=n.isHero?N.filter(e=>e.heroId===n.id):[],i=V(n),a=e=>e.replace(/^(Ultimate|Ultimativ|究極|アルティメット|终极技能|终极)[:：]\s*/i,``);e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${S(w(n),30)}</span>
          <div><h2 style="font-size:24px">${x(n.nameKey)}</h2><div class="codex-sub">${x(H(n))} · ${x(`factions.${n.faction}.name`)}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${E(x(n.descKey))}</p>
        <div class="codex-stats">
          ${v(x(`stats.hp`),String(Math.round(n.hp)))}
          ${v(x(`stats.damage`),String(Math.round(n.damage)),x(`damageTypes.${n.damageType}`))}
          ${v(x(`stats.armor`),String(Number(n.armor.toFixed(1))),x(`armorTypes.${n.armorType}`))}
          ${v(x(`stats.range`),n.range>2.5?String(Number(n.range.toFixed(1))):x(`stats.none`))}
          ${v(x(`stats.speed`),String(Number(n.speed.toFixed(1))))}
          ${v(x(`stats.supply`),String(n.supply))}
          ${v(x(`stats.tier`),String(n.tier))}
          ${v(x(`stats.vision`),String(n.vision))}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${O(n.cost,!0)}</span>
          <span class="chip">${S(`clock`,11)} ${n.buildTime}s</span>
          ${n.domain===`land`?``:`<span class="chip">${x(`domains.${n.domain}`)}</span>`}
          ${n.battalion?`<span class="chip">${x(`codex.members`)}: ${n.battalion.members}</span>`:``}
          ${n.battalion?.officer?`<span class="chip">${x(`codex.officer`)}</span>`:``}
          ${n.attackAir?`<span class="chip">${x(`codex.antiAir`)}</span>`:``}
          ${n.support?`<span class="chip">${x(n.support.kind===`repair`?`stats.repair`:`stats.heal`)} ${n.support.amount}</span>`:``}
          ${i.length?`<span class="chip">${x(`codex.tactics`)}: ${i.map(e=>x(`tactics.${e}.name`)).join(`, `)}</span>`:``}
        </div>
        ${n.isHero?`<span class="eyebrow">${x(`codex.abilities`)}</span><div class="col" style="gap:6px">${r.map(e=>`<div class="ability-row">${U(`ability_`+e.id,x(e.nameKey),40)}<div><h4 class="${e.ultimate?`ult`:``}">${e.ultimate?x(`codex.ultimate`)+`: `:``}${x(e.nameKey)}</h4><p>${e.ultimate?a(x(e.descKey)):x(e.descKey)}</p></div></div>`).join(``)}</div>`:``}
      `}else if(o.kind===`building`){let n=L.get(o.id),r=n.trains.map(e=>P.get(e)).filter(Boolean),i=F.filter(e=>n.researches.includes(e.id));e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${S(_[n.category]??`house`,30)}</span>
          <div><h2 style="font-size:24px">${x(n.nameKey)}</h2><div class="codex-sub">${x(`factions.${n.faction}.name`)} · ${n.sizeX}×${n.sizeZ}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${E(x(n.descKey))}</p>
        <div class="codex-stats">
          ${v(x(`stats.hp`),String(Math.round(n.hp)))}
          ${v(x(`stats.armor`),String(Number(n.armor.toFixed(1))),x(`armorTypes.${n.armorType}`))}
          ${v(x(`stats.tier`),String(n.tier))}
          ${v(x(`stats.buildTime`),`${n.buildTime}s`)}
          ${v(x(`stats.supply`),n.supplyBonus?`+${n.supplyBonus}`:x(`stats.none`))}
          ${v(x(`stats.vision`),String(n.vision))}
          ${n.suppliesPerSecond>0?v(x(`codex.income`),`${n.suppliesPerSecond}/s`):``}
          ${n.attackDamage>0?v(x(`codex.towerAttack`),`${n.attackDamage}`,`${x(`stats.range`)} ${n.attackRange}`):``}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${O(n.cost)}</span>
        </div>
        ${r.length?`<span class="eyebrow">${x(`codex.produces`)}</span><div class="row wrap" style="gap:4px">${r.map(e=>`<span class="chip">${x(e.nameKey)}</span>`).join(``)}</div>`:``}
        ${i.length?`<span class="eyebrow">${x(`codex.researches`)}</span><div class="row wrap" style="gap:4px">${i.map(e=>`<span class="chip">${U(`research_`+e.id,x(e.nameKey),26)}${x(e.nameKey)}</span>`).join(``)}</div>`:``}
      `}else if(o.kind===`upgrade`){let n=F.find(e=>e.id===o.id);e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <h2 class="research-heading">${U(`research_`+n.id,x(n.nameKey),50)}${x(n.nameKey)}</h2>
        <p class="model-description">${E(x(n.descKey))}</p>
        <div class="codex-stats">
          ${v(x(`stats.tier`),String(n.tier))}
          ${v(x(`stats.buildTime`),`${n.researchTime}s`)}
        </div>
        <div class="row wrap" style="gap:6px">${O(n.cost)?`<span class="chip">${O(n.cost)}</span>`:``}</div>
      `}M(`[data-tab]`,e).forEach(e=>{e.addEventListener(`click`,()=>{i=e.dataset.tab,o=null,g.click(),b()})})}function ee(e){return e===`upgrades`?`<div class="col" style="gap:6px">${F.filter(e=>e.faction===r).map(e=>`<button class="ability-row" data-upgrade="${e.id}" style="width:100%;text-align:left">${U(`research_`+e.id,x(e.nameKey),40)}<div><h4>${x(e.nameKey)}</h4><p>${x(e.descKey)}</p></div></button>`).join(``)}</div>`:`<p class="small muted">${x(`codex.selectUnit`)}</p>`}function te(){return o?o.kind===`unit`?x(P.get(o.id).nameKey):o.kind===`building`?x(L.get(o.id).nameKey):x(F.find(e=>e.id===o.id)?.nameKey??``):``}function v(e,t,n=``){return`<div class="stat-cell"><label>${e}</label><strong>${t}</strong>${n?`<small>${n}</small>`:``}</div>`}function y(){c?.dispose();let t=A(`#codex-view`);t.innerHTML=``;try{s??=ae(),c=W(r,d(),o,t,s),e.setViewer(c.update,c.render)}catch(t){console.error(`[codex] viewer failed`,t),e.setViewer(null,null)}}function b(){u(),f(),m(),h(),y(),M(`[data-upgrade]`).forEach(e=>{e.addEventListener(`click`,()=>{o={kind:`upgrade`,id:e.dataset.upgrade??``},i=`upgrades`,g.click(),h(),m(),y()})}),e.codexDraft={faction:r,tab:i,color:a,selected:o}}return A(`#codex-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),b(),()=>{e.setViewer(null,null),c?.dispose(),c=null,s?.dispose(),s=null,delete window.__codexView,e.codexDraft={faction:r,tab:i,color:a,selected:o}}}export{G as mountCodex};
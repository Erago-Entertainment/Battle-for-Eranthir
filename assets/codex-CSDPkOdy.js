import{Dn as e,Nn as t,St as n,T as r,Tn as i,U as a,V as o,bn as s,er as c,lt as l,ot as u,pt as d,r as f,ut as p,v as m}from"./three.core-pPyCTTZr.js";import{E as h,Gn as g,H as _,Hn as ee,It as v,J as y,Kn as b,Mt as x,St as te,U as S,Un as ne,V as C,W as w,Wn as re,ar as T,m as E,nr as D,o as O,p as k,s as A,v as j,xt as M,y as N}from"./index-Cif0HNhN.js";import{C as P,a as F,i as I,n as L,r as R,s as z,u as B,x as V}from"./factions-DjhXzT2N.js";import{n as H}from"./tactics-DdViMFoL.js";import{h as ie}from"./types-Cpkhql5d.js";import{t as U}from"./commandCards-Ck39o5x_.js";function ae(){let e=new D({antialias:!0,alpha:!0,powerPreference:`high-performance`});return e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.outputColorSpace=i,e.toneMapping=4,e.toneMappingExposure=1.2,e.shadowMap.enabled=!0,e.shadowMap.type=1,e}function W(i,h,_,S,C){let w=!C,T=C??ae(),E=T.domElement;E.style.width=`100%`,E.style.height=`100%`,S.appendChild(E);let D=new e,O=new n(38,1,.1,100);D.add(new a(`#bcd6ea`,`#3b2e1d`,1.8));let k=new r(`#ffe6bc`,3.2);k.position.set(-4,7,6),k.castShadow=!0,k.shadow.mapSize.set(1024,1024),D.add(k);let A=new r(`#9fc4ff`,1.8);A.position.set(5,3,-5),D.add(A);let j=new l(new m(2.5,2.8,.35,32),new d({color:`#5c5445`,roughness:.9}));j.position.y=-.18,j.receiveShadow=!0,D.add(j);let N=new l(new s(2.1,2.4,48),new p({color:h,transparent:!0,opacity:.35,side:2,blending:2}));N.rotation.x=-Math.PI/2,N.position.y=.02,D.add(N);let P,I=0,R=null,B=2.2,V=1.4,H=7,ie=()=>{let e=u.degToRad(O.fov)/2,t=Math.atan(Math.tan(e)*Math.max(.35,O.aspect));return Math.min(e,t)},U=e=>e/Math.max(.1,Math.sin(ie()))*1.12,W=(e,n,r,i=`bounds`,a=`#ffd27a`,o)=>{R&&D.remove(R);let s={body:ne(),team:b(n),roof:g(n),glow:re(a,1.4)},d=ee(e,s);P=o&&x(d,o,s,te(o));let p=new f().setFromObject(d),m=new c;p.getSize(m);let h=Math.max(m.x,m.z),_=Math.max(m.x,m.y,m.z),v=r/Math.max(.5,i===`footprint`?h:_);d.scale.setScalar(v);let y=new f().setFromObject(d),S=new c;y.getCenter(S),d.position.set(-S.x,-y.min.y+.05,-S.z),d.traverse(e=>{e instanceof l&&(e.castShadow=!0,e.receiveShadow=!0)}),D.add(d),R=d;let C=new f().setFromObject(d),w=new c;C.getSize(w),B=Math.max(.7,C.getBoundingSphere(new t).radius),V=(C.min.y+C.max.y)/2,H=U(B);let T=u.clamp(h*v/4.8,.72,2.1);j.scale.setScalar(T),N.scale.setScalar(T)};if(_?.kind===`unit`){let e=F.get(_.id);e&&W(y(e),h,e.isHero?3.8:e.role===`siege`||e.domain===`naval`?4.2:3.2,`bounds`,v(e.faction))}else if(_?.kind===`building`){let e=L.get(_.id);e&&W(M(e),h,e.category===`hall`?5.2:4.3,`footprint`,void 0,e)}else{let e=z(i).find(e=>e.category===`hall`);e&&W(M(e),h,5.2,`footprint`)}function G(e){let t=e.clientWidth,n=e.clientHeight;T.setSize(t,n,!1),E.width=Math.max(1,Math.floor(t*T.getPixelRatio())),E.height=Math.max(1,Math.floor(n*T.getPixelRatio())),O.aspect=t/Math.max(1,n),O.updateProjectionMatrix();let r=H,i=r>0?J/r:1;H=U(B),J=H*(Number.isFinite(i)?Math.max(.55,Math.min(2.4,i)):1)}let K=.6,q=0,J=H,Y=!1,oe=!1,X=0,Z=0,Q=.14,se=e=>{Y=!0,X=e.clientX,Z=e.clientY,E.setPointerCapture(e.pointerId)},ce=e=>{Y&&(K-=(e.clientX-X)*.008,Q=Math.max(-.08,Math.min(.9,Q+(e.clientY-Z)*.005)),X=e.clientX,Z=e.clientY)},$=()=>{Y=!1},le=e=>{e.preventDefault(),J=Math.max(H*.55,Math.min(H*2.4,J*(1+Math.sign(e.deltaY)*.08)))};E.addEventListener(`pointerdown`,se),E.addEventListener(`pointermove`,ce),E.addEventListener(`pointerup`,$),E.addEventListener(`pointercancel`,$),E.addEventListener(`wheel`,le,{passive:!1}),G(S);let ue=()=>G(S);return window.addEventListener(`resize`,ue),new URLSearchParams(window.location.search).has(`debug`)&&(window.__codexView={setView:(e,t=.14,n=J)=>{oe=!0,q=0,K=e,Q=t,J=n},info:()=>{if(!R)return null;O.updateMatrixWorld(),O.updateProjectionMatrix();let e=new f().setFromObject(R),t=new c,n=new c;e.getSize(t),e.getCenter(n);let r=1,i=1,a=0,o=0,s=new c;for(let t of[e.min.x,e.max.x])for(let n of[e.min.y,e.max.y])for(let c of[e.min.z,e.max.z]){s.set(t,n,c).project(O);let e=(s.x+1)/2,l=(1-s.y)/2;r=Math.min(r,e),i=Math.min(i,l),a=Math.max(a,e),o=Math.max(o,l)}return{distance:Math.round(J*100)/100,fitRadius:Math.round(B*100)/100,centerY:Math.round(V*100)/100,model:{width:Math.round(t.x*100)/100,height:Math.round(t.y*100)/100,depth:Math.round(t.z*100)/100,footprint:Math.round(Math.max(t.x,t.z)*100)/100},screen:{width:Math.round((a-r)*1e3)/1e3,height:Math.round((o-i)*1e3)/1e3,left:Math.round(r*1e3)/1e3,top:Math.round(i*1e3)/1e3,centerX:Math.round((r+a)/2*1e3)/1e3},canvas:{width:E.clientWidth,height:E.clientHeight,aspect:Math.round(O.aspect*100)/100}}}}),{group:R??new o,camera:O,renderer:T,canvas:E,update:e=>{I+=e,P?.(I),!Y&&!oe&&(q+=e*.12);let t=K+Math.sin(q)*.16,n=Math.max(.04,Math.min(1.15,.16+Q)),r=J*Math.cos(n);O.position.set(Math.sin(t)*r,V+J*Math.sin(n),Math.cos(t)*r),O.lookAt(0,V,0),N.rotation.z+=e*.15;let i=N.material;i.opacity=.24+Math.sin(performance.now()*.001)*.08},render:()=>T.render(D,O),dispose:()=>{window.removeEventListener(`resize`,ue),E.removeEventListener(`pointerdown`,se),E.removeEventListener(`pointermove`,ce),E.removeEventListener(`pointerup`,$),E.removeEventListener(`pointercancel`,$),E.removeEventListener(`wheel`,le),delete window.__codexView,j.geometry.dispose(),j.material.dispose(),N.geometry.dispose(),N.material.dispose(),k.shadow.map?.dispose(),D.clear(),w&&T.dispose(),E.remove()}}}function G(e,t){let n=e.codexDraft??{},r=n.faction??`lichtleut`,i=n.tab??`overview`,a=n.color??null,o=n.selected??null,s=null,c=null;t.innerHTML=`
    <section class="screen codex-screen">
      <header class="screen-header">
        <button class="back-btn" id="codex-back">${S(`back`,15)} ${T(`common.back`)}</button>
        <div class="header-title">
          <h1>${T(`codex.title`)}</h1>
        </div>
      </header>
      <div class="codex-layout">
        <aside class="codex-factions" id="codex-factions"></aside>
        <div class="codex-stage">
          <div class="codex-stage-top">
            <span class="codex-stage-title" id="codex-stage-title"></span>
            <span class="codex-stage-hint">${T(`codex.previewHint`)}</span>
          </div>
          <div class="codex-view-host" id="codex-view"></div>
          <div class="codex-colorbar" id="codex-colors"></div>
          <div class="codex-roster" id="codex-roster"></div>
        </div>
        <aside class="codex-info" id="codex-info"></aside>
      </div>
    </section>`;function l(){return I.get(r)}function u(){let e=j(`#codex-factions`);e.innerHTML=R.map(e=>`<button class="codex-faction-btn ${e.id===r?`is-active`:``}" data-faction="${e.id}">
        ${C(e.id,34)}
        <span><span class="cf-name">${T(`factions.${e.id}.name`)}</span></span>
      </button>`).join(``),N(`[data-faction]`,e).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.faction,o=null,h.click(),x()})})}function d(){return a?A(a).hex:l().teamColor}function f(){let e=j(`#codex-colors`);e.innerHTML=`<button class="color-swatch faction ${a===null?`is-active`:``}" data-color="" style="background:${l().teamColor}" title="${T(`factions.${r}.name`)}"></button>`+O.map(e=>`<button class="color-swatch ${e.id===a?`is-active`:``}" data-color="${e.id}" style="background:${e.hex}" title="${T(e.nameKey)}"></button>`).join(``),N(`[data-color]`,e).forEach(e=>{e.addEventListener(`click`,()=>{a=e.dataset.color||null,f(),b(),h.click()})})}function p(){if(i===`buildings`)return z(r).map(e=>({id:e.id,name:T(e.nameKey),iconName:_[e.category]??`house`,kind:`building`}));let e=B(r);return(i===`heroes`?e.filter(e=>e.isHero):i===`units`?e.filter(e=>!e.isHero):[]).map(e=>({id:e.id,name:T(e.nameKey),iconName:w(e),kind:`unit`,level:e.tier}))}function m(){let e=j(`#codex-roster`);i===`overview`||i===`upgrades`?e.style.display=`none`:(e.style.display=`grid`,e.innerHTML=p().map(e=>`<button class="codex-card ${o?.kind===e.kind&&o.id===e.id?`is-active`:``}" data-item="${e.kind}:${e.id}" title="${E(e.name)}">
          ${S(e.iconName,22)}
          <span class="cc-name">${E(e.name)}</span>
          <span class="cc-level">${i===`buildings`?``:`T${e.level??1}`}</span>
        </button>`).join(``),N(`[data-item]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let[t,n]=(e.dataset.item??``).split(`:`);o={kind:t,id:n},h.click(),g(),m(),b()})}))}function g(){let e=j(`#codex-info`);l();let t=[{id:`overview`,label:T(`codex.overview`)},{id:`units`,label:T(`codex.roster`)},{id:`heroes`,label:T(`codex.heroes`)},{id:`buildings`,label:T(`codex.structures`)},{id:`upgrades`,label:T(`codex.upgrades`)}].map(e=>`<button class="codex-tab ${i===e.id?`is-active`:``}" data-tab="${e.id}">${e.label}</button>`).join(``),n=j(`#codex-stage-title`);if(n.textContent=`${T(`factions.${r}.name`)} · ${o?v():T(`codex.overview`)}`,i===`overview`||!o)e.innerHTML=`
        <div class="row" style="gap:12px;align-items:flex-start">
          ${C(r,58)}
          <div>
            <h2>${T(`factions.${r}.name`)}</h2>
          </div>
        </div>
        <div class="codex-tabs">${t}</div>
        ${i===`overview`?`
          <div class="codex-stats">
            <div class="stat-cell"><label>${T(`codex.roster`)}</label><strong>${B(r).filter(e=>!e.isHero).length}</strong><small>${T(`codex.heroes`)} ${B(r).filter(e=>e.isHero).length}</small></div>
            <div class="stat-cell"><label>${T(`codex.structures`)}</label><strong>${z(r).length}</strong></div>
            <div class="stat-cell"><label>${T(`codex.upgrades`)}</label><strong>${V.filter(e=>e.faction===r).length}</strong></div>
          </div>
        `:ee(i)}
      `;else if(o.kind===`unit`){let n=F.get(o.id),r=n.isHero?P.filter(e=>e.heroId===n.id):[],i=H(n),a=e=>e.replace(/^(Ultimate|Ultimativ|究極|アルティメット|终极技能|终极)[:：]\s*/i,``);e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${S(w(n),30)}</span>
          <div><h2 style="font-size:24px">${T(n.nameKey)}</h2><div class="codex-sub">${T(ie(n))} · ${T(`factions.${n.faction}.name`)}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${E(T(n.descKey))}</p>
        <div class="codex-stats">
          ${y(T(`stats.hp`),String(Math.round(n.hp)))}
          ${y(T(`stats.damage`),String(Math.round(n.damage)),T(`damageTypes.${n.damageType}`))}
          ${y(T(`stats.armor`),String(Number(n.armor.toFixed(1))),T(`armorTypes.${n.armorType}`))}
          ${y(T(`stats.range`),n.range>2.5?String(Number(n.range.toFixed(1))):T(`stats.none`))}
          ${y(T(`stats.speed`),String(Number(n.speed.toFixed(1))))}
          ${y(T(`stats.supply`),String(n.supply))}
          ${y(T(`stats.tier`),String(n.tier))}
          ${y(T(`stats.vision`),String(n.vision))}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${k(n.cost,!0)}</span>
          <span class="chip">${S(`clock`,11)} ${n.buildTime}s</span>
          ${n.domain===`land`?``:`<span class="chip">${T(`domains.${n.domain}`)}</span>`}
          ${n.battalion?`<span class="chip">${T(`codex.members`)}: ${n.battalion.members}</span>`:``}
          ${n.battalion?.officer?`<span class="chip">${T(`codex.officer`)}</span>`:``}
          ${n.attackAir?`<span class="chip">${T(`codex.antiAir`)}</span>`:``}
          ${n.support?`<span class="chip">${T(n.support.kind===`repair`?`stats.repair`:`stats.heal`)} ${n.support.amount}</span>`:``}
          ${i.length?`<span class="chip">${T(`codex.tactics`)}: ${i.map(e=>T(`tactics.${e}.name`)).join(`, `)}</span>`:``}
        </div>
        ${n.isHero?`<span class="eyebrow">${T(`codex.abilities`)}</span><div class="col" style="gap:6px">${r.map(e=>`<div class="ability-row">${U(`ability_`+e.id,T(e.nameKey),40)}<div><h4 class="${e.ultimate?`ult`:``}">${e.ultimate?T(`codex.ultimate`)+`: `:``}${T(e.nameKey)}</h4><p>${e.ultimate?a(T(e.descKey)):T(e.descKey)}</p></div></div>`).join(``)}</div>`:``}
      `}else if(o.kind===`building`){let n=L.get(o.id),r=n.trains.map(e=>F.get(e)).filter(Boolean),i=V.filter(e=>n.researches.includes(e.id));e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${S(_[n.category]??`house`,30)}</span>
          <div><h2 style="font-size:24px">${T(n.nameKey)}</h2><div class="codex-sub">${T(`factions.${n.faction}.name`)} · ${n.sizeX}×${n.sizeZ}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${E(T(n.descKey))}</p>
        <div class="codex-stats">
          ${y(T(`stats.hp`),String(Math.round(n.hp)))}
          ${y(T(`stats.armor`),String(Number(n.armor.toFixed(1))),T(`armorTypes.${n.armorType}`))}
          ${y(T(`stats.tier`),String(n.tier))}
          ${y(T(`stats.buildTime`),`${n.buildTime}s`)}
          ${y(T(`stats.supply`),n.supplyBonus?`+${n.supplyBonus}`:T(`stats.none`))}
          ${y(T(`stats.vision`),String(n.vision))}
          ${n.suppliesPerSecond>0?y(T(`codex.income`),`${n.suppliesPerSecond}/s`):``}
          ${n.attackDamage>0?y(T(`codex.towerAttack`),`${n.attackDamage}`,`${T(`stats.range`)} ${n.attackRange}`):``}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${k(n.cost)}</span>
        </div>
        ${r.length?`<span class="eyebrow">${T(`codex.produces`)}</span><div class="row wrap" style="gap:4px">${r.map(e=>`<span class="chip">${T(e.nameKey)}</span>`).join(``)}</div>`:``}
        ${i.length?`<span class="eyebrow">${T(`codex.researches`)}</span><div class="row wrap" style="gap:4px">${i.map(e=>`<span class="chip">${U(`research_`+e.id,T(e.nameKey),26)}${T(e.nameKey)}</span>`).join(``)}</div>`:``}
      `}else if(o.kind===`upgrade`){let n=V.find(e=>e.id===o.id);e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <h2 class="research-heading">${U(`research_`+n.id,T(n.nameKey),50)}${T(n.nameKey)}</h2>
        <p class="model-description">${E(T(n.descKey))}</p>
        <div class="codex-stats">
          ${y(T(`stats.tier`),String(n.tier))}
          ${y(T(`stats.buildTime`),`${n.researchTime}s`)}
        </div>
        <div class="row wrap" style="gap:6px">${k(n.cost)?`<span class="chip">${k(n.cost)}</span>`:``}</div>
      `}N(`[data-tab]`,e).forEach(e=>{e.addEventListener(`click`,()=>{i=e.dataset.tab,o=null,h.click(),x()})})}function ee(e){return e===`upgrades`?`<div class="col" style="gap:6px">${V.filter(e=>e.faction===r).map(e=>`<button class="ability-row" data-upgrade="${e.id}" style="width:100%;text-align:left">${U(`research_`+e.id,T(e.nameKey),40)}<div><h4>${T(e.nameKey)}</h4><p>${T(e.descKey)}</p></div></button>`).join(``)}</div>`:`<p class="small muted">${T(`codex.selectUnit`)}</p>`}function v(){return o?o.kind===`unit`?T(F.get(o.id).nameKey):o.kind===`building`?T(L.get(o.id).nameKey):T(V.find(e=>e.id===o.id)?.nameKey??``):``}function y(e,t,n=``){return`<div class="stat-cell"><label>${e}</label><strong>${t}</strong>${n?`<small>${n}</small>`:``}</div>`}function b(){c?.dispose();let t=j(`#codex-view`);t.innerHTML=``;try{s??=ae(),c=W(r,d(),o,t,s),e.setViewer(c.update,c.render)}catch(t){console.error(`[codex] viewer failed`,t),e.setViewer(null,null)}}function x(){u(),f(),m(),g(),b(),N(`[data-upgrade]`).forEach(e=>{e.addEventListener(`click`,()=>{o={kind:`upgrade`,id:e.dataset.upgrade??``},i=`upgrades`,h.click(),g(),m(),b()})}),e.codexDraft={faction:r,tab:i,color:a,selected:o}}return j(`#codex-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),x(),()=>{e.setViewer(null,null),c?.dispose(),c=null,s?.dispose(),s=null,delete window.__codexView,e.codexDraft={faction:r,tab:i,color:a,selected:o}}}export{G as mountCodex};
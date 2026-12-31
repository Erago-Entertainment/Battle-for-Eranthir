import{Dn as e,Nn as t,St as n,T as r,Tn as i,U as a,V as o,bn as s,er as c,lt as l,ot as u,pt as d,r as f,ut as p,v as m}from"./three.core-pPyCTTZr.js";import{$n as h,Ar as g,Dr as _,E as v,H as y,It as b,J as x,Mt as S,St as C,U as w,V as T,W as E,Zn as ee,cr as te,er as ne,m as D,o as O,or as re,p as k,s as A,v as j,xt as ie,y as M}from"./index-CnpEYpI6.js";import{a as N,b as P,i as F,n as I,r as L,s as R,u as z,v as B}from"./factions-DKt3iBcT.js";import{n as V}from"./tactics-Bv9-2EMa.js";import{h as ae}from"./types-Cpkhql5d.js";import{t as H}from"./commandCards-DLRbfN3Q.js";function oe(){let e=new _({antialias:!0,alpha:!0,powerPreference:`high-performance`});return e.setPixelRatio(Math.min(window.devicePixelRatio,2)),e.outputColorSpace=i,e.toneMapping=4,e.toneMappingExposure=1.2,e.shadowMap.enabled=!0,e.shadowMap.type=1,e}function U(i,g,_,v,y){let w=!y,T=y??oe(),E=T.domElement;E.style.width=`100%`,E.style.height=`100%`,v.appendChild(E);let D=new e,O=new n(38,1,.1,100);D.add(new a(`#bcd6ea`,`#3b2e1d`,1.8));let k=new r(`#ffe6bc`,3.2);k.position.set(-4,7,6),k.castShadow=!0,k.shadow.mapSize.set(1024,1024),D.add(k);let A=new r(`#9fc4ff`,1.8);A.position.set(5,3,-5),D.add(A);let j=new l(new m(2.5,2.8,.35,32),new d({color:`#5c5445`,roughness:.9}));j.position.y=-.18,j.receiveShadow=!0,D.add(j);let M=new l(new s(2.1,2.4,48),new p({color:g,transparent:!0,opacity:.35,side:2,blending:2}));M.rotation.x=-Math.PI/2,M.position.y=.02,D.add(M);let P,F=0,L=null,z=2.2,B=1.4,V=7,ae=()=>{let e=u.degToRad(O.fov)/2,t=Math.atan(Math.tan(e)*Math.max(.35,O.aspect));return Math.min(e,t)},H=e=>e/Math.max(.1,Math.sin(ae()))*1.12,U=(e,n,r,i=`bounds`,a=`#ffd27a`,o)=>{L&&D.remove(L);let s={body:h(),team:te(n),roof:re(n),glow:ne(a,1.4)},d=ee(e,s);P=o&&S(d,o,s,C(o));let p=new f().setFromObject(d),m=new c;p.getSize(m);let g=Math.max(m.x,m.z),_=Math.max(m.x,m.y,m.z),v=r/Math.max(.5,i===`footprint`?g:_);d.scale.setScalar(v);let y=new f().setFromObject(d),b=new c;y.getCenter(b),d.position.set(-b.x,-y.min.y+.05,-b.z),d.traverse(e=>{e instanceof l&&(e.castShadow=!0,e.receiveShadow=!0)}),D.add(d),L=d;let x=new f().setFromObject(d),w=new c;x.getSize(w),z=Math.max(.7,x.getBoundingSphere(new t).radius),B=(x.min.y+x.max.y)/2,V=H(z);let T=u.clamp(g*v/4.8,.72,2.1);j.scale.setScalar(T),M.scale.setScalar(T)};if(_?.kind===`unit`){let e=N.get(_.id);e&&U(x(e),g,e.isHero?3.8:e.role===`siege`||e.domain===`naval`?4.2:3.2,`bounds`,b(e.faction))}else if(_?.kind===`building`){let e=I.get(_.id);e&&U(ie(e),g,e.category===`hall`?5.2:4.3,`footprint`,void 0,e)}else{let e=R(i).find(e=>e.category===`hall`);e&&U(ie(e),g,5.2,`footprint`)}function W(e){let t=e.clientWidth,n=e.clientHeight;T.setSize(t,n,!1),E.width=Math.max(1,Math.floor(t*T.getPixelRatio())),E.height=Math.max(1,Math.floor(n*T.getPixelRatio())),O.aspect=t/Math.max(1,n),O.updateProjectionMatrix();let r=V,i=r>0?q/r:1;V=H(z),q=V*(Number.isFinite(i)?Math.max(.55,Math.min(2.4,i)):1)}let G=.6,K=0,q=V,J=!1,se=!1,Y=0,X=0,Z=.14,Q=e=>{J=!0,Y=e.clientX,X=e.clientY,E.setPointerCapture(e.pointerId)},ce=e=>{J&&(G-=(e.clientX-Y)*.008,Z=Math.max(-.08,Math.min(.9,Z+(e.clientY-X)*.005)),Y=e.clientX,X=e.clientY)},$=()=>{J=!1},le=e=>{e.preventDefault(),q=Math.max(V*.55,Math.min(V*2.4,q*(1+Math.sign(e.deltaY)*.08)))};E.addEventListener(`pointerdown`,Q),E.addEventListener(`pointermove`,ce),E.addEventListener(`pointerup`,$),E.addEventListener(`pointercancel`,$),E.addEventListener(`wheel`,le,{passive:!1}),W(v);let ue=()=>W(v);return window.addEventListener(`resize`,ue),new URLSearchParams(window.location.search).has(`debug`)&&(window.__codexView={setView:(e,t=.14,n=q)=>{se=!0,K=0,G=e,Z=t,q=n},info:()=>{if(!L)return null;O.updateMatrixWorld(),O.updateProjectionMatrix();let e=new f().setFromObject(L),t=new c,n=new c;e.getSize(t),e.getCenter(n);let r=1,i=1,a=0,o=0,s=new c;for(let t of[e.min.x,e.max.x])for(let n of[e.min.y,e.max.y])for(let c of[e.min.z,e.max.z]){s.set(t,n,c).project(O);let e=(s.x+1)/2,l=(1-s.y)/2;r=Math.min(r,e),i=Math.min(i,l),a=Math.max(a,e),o=Math.max(o,l)}return{distance:Math.round(q*100)/100,fitRadius:Math.round(z*100)/100,centerY:Math.round(B*100)/100,model:{width:Math.round(t.x*100)/100,height:Math.round(t.y*100)/100,depth:Math.round(t.z*100)/100,footprint:Math.round(Math.max(t.x,t.z)*100)/100},screen:{width:Math.round((a-r)*1e3)/1e3,height:Math.round((o-i)*1e3)/1e3,left:Math.round(r*1e3)/1e3,top:Math.round(i*1e3)/1e3,centerX:Math.round((r+a)/2*1e3)/1e3},canvas:{width:E.clientWidth,height:E.clientHeight,aspect:Math.round(O.aspect*100)/100}}}}),{group:L??new o,camera:O,renderer:T,canvas:E,update:e=>{F+=e,P?.(F),!J&&!se&&(K+=e*.12);let t=G+Math.sin(K)*.16,n=Math.max(.04,Math.min(1.15,.16+Z)),r=q*Math.cos(n);O.position.set(Math.sin(t)*r,B+q*Math.sin(n),Math.cos(t)*r),O.lookAt(0,B,0),M.rotation.z+=e*.15;let i=M.material;i.opacity=.24+Math.sin(performance.now()*.001)*.08},render:()=>T.render(D,O),dispose:()=>{window.removeEventListener(`resize`,ue),E.removeEventListener(`pointerdown`,Q),E.removeEventListener(`pointermove`,ce),E.removeEventListener(`pointerup`,$),E.removeEventListener(`pointercancel`,$),E.removeEventListener(`wheel`,le),delete window.__codexView,j.geometry.dispose(),j.material.dispose(),M.geometry.dispose(),M.material.dispose(),k.shadow.map?.dispose(),D.clear(),w&&T.dispose(),E.remove()}}}function W(e,t){let n=e.codexDraft??{},r=n.faction??`lichtleut`,i=n.tab??`overview`,a=n.color??null,o=n.selected??null,s=null,c=null;t.innerHTML=`
    <section class="screen codex-screen">
      <header class="screen-header">
        <button class="back-btn" id="codex-back">${w(`back`,15)} ${g(`common.back`)}</button>
        <div class="header-title">
          <h1>${g(`codex.title`)}</h1>
        </div>
      </header>
      <div class="codex-layout">
        <aside class="codex-factions" id="codex-factions"></aside>
        <div class="codex-stage">
          <div class="codex-stage-top">
            <span class="codex-stage-title" id="codex-stage-title"></span>
            <span class="codex-stage-hint">${g(`codex.previewHint`)}</span>
          </div>
          <div class="codex-view-host" id="codex-view"></div>
          <div class="codex-colorbar" id="codex-colors"></div>
          <div class="codex-roster" id="codex-roster"></div>
        </div>
        <aside class="codex-info" id="codex-info"></aside>
      </div>
    </section>`;function l(){return F.get(r)}function u(){let e=j(`#codex-factions`);e.innerHTML=L.map(e=>`<button class="codex-faction-btn ${e.id===r?`is-active`:``}" data-faction="${e.id}">
        ${T(e.id,34)}
        <span><span class="cf-name">${g(`factions.${e.id}.name`)}</span></span>
      </button>`).join(``),M(`[data-faction]`,e).forEach(e=>{e.addEventListener(`click`,()=>{r=e.dataset.faction,o=null,v.click(),C()})})}function d(){return a?A(a).hex:l().teamColor}function f(){let e=j(`#codex-colors`);e.innerHTML=`<button class="color-swatch faction ${a===null?`is-active`:``}" data-color="" style="background:${l().teamColor}" title="${g(`factions.${r}.name`)}"></button>`+O.map(e=>`<button class="color-swatch ${e.id===a?`is-active`:``}" data-color="${e.id}" style="background:${e.hex}" title="${g(e.nameKey)}"></button>`).join(``),M(`[data-color]`,e).forEach(e=>{e.addEventListener(`click`,()=>{a=e.dataset.color||null,f(),S(),v.click()})})}function p(){if(i===`buildings`)return R(r).map(e=>({id:e.id,name:g(e.nameKey),iconName:y[e.category]??`house`,kind:`building`}));let e=z(r);return(i===`heroes`?e.filter(e=>e.isHero):i===`units`?e.filter(e=>!e.isHero):[]).map(e=>({id:e.id,name:g(e.nameKey),iconName:E(e),kind:`unit`,level:e.tier}))}function m(){let e=j(`#codex-roster`);i===`overview`||i===`upgrades`?e.style.display=`none`:(e.style.display=`grid`,e.innerHTML=p().map(e=>`<button class="codex-card ${o?.kind===e.kind&&o.id===e.id?`is-active`:``}" data-item="${e.kind}:${e.id}" title="${D(e.name)}">
          ${w(e.iconName,22)}
          <span class="cc-name">${D(e.name)}</span>
          <span class="cc-level">${i===`buildings`?``:`T${e.level??1}`}</span>
        </button>`).join(``),M(`[data-item]`,e).forEach(e=>{e.addEventListener(`click`,()=>{let[t,n]=(e.dataset.item??``).split(`:`);o={kind:t,id:n},v.click(),h(),m(),S()})}))}function h(){let e=j(`#codex-info`);l();let t=[{id:`overview`,label:g(`codex.overview`)},{id:`units`,label:g(`codex.roster`)},{id:`heroes`,label:g(`codex.heroes`)},{id:`buildings`,label:g(`codex.structures`)},{id:`upgrades`,label:g(`codex.upgrades`)}].map(e=>`<button class="codex-tab ${i===e.id?`is-active`:``}" data-tab="${e.id}">${e.label}</button>`).join(``),n=j(`#codex-stage-title`);if(n.textContent=`${g(`factions.${r}.name`)} · ${o?b():g(`codex.overview`)}`,i===`overview`||!o)e.innerHTML=`
        <div class="row" style="gap:12px;align-items:flex-start">
          ${T(r,58)}
          <div>
            <h2>${g(`factions.${r}.name`)}</h2>
          </div>
        </div>
        <div class="codex-tabs">${t}</div>
        ${i===`overview`?`
          <div class="codex-stats">
            <div class="stat-cell"><label>${g(`codex.roster`)}</label><strong>${z(r).filter(e=>!e.isHero).length}</strong><small>${g(`codex.heroes`)} ${z(r).filter(e=>e.isHero).length}</small></div>
            <div class="stat-cell"><label>${g(`codex.structures`)}</label><strong>${R(r).length}</strong></div>
            <div class="stat-cell"><label>${g(`codex.upgrades`)}</label><strong>${B.filter(e=>e.faction===r).length}</strong></div>
          </div>
        `:_(i)}
      `;else if(o.kind===`unit`){let n=N.get(o.id),r=n.isHero?P.filter(e=>e.heroId===n.id):[],i=V(n),a=e=>e.replace(/^(Ultimate|Ultimativ|究極|アルティメット|终极技能|终极)[:：]\s*/i,``);e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${w(E(n),30)}</span>
          <div><h2 style="font-size:24px">${g(n.nameKey)}</h2><div class="codex-sub">${g(ae(n))} · ${g(`factions.${n.faction}.name`)}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${D(g(n.descKey))}</p>
        <div class="codex-stats">
          ${x(g(`stats.hp`),String(Math.round(n.hp)))}
          ${x(g(`stats.damage`),String(Math.round(n.damage)),g(`damageTypes.${n.damageType}`))}
          ${x(g(`stats.armor`),String(Number(n.armor.toFixed(1))),g(`armorTypes.${n.armorType}`))}
          ${x(g(`stats.range`),n.range>2.5?String(Number(n.range.toFixed(1))):g(`stats.none`))}
          ${x(g(`stats.speed`),String(Number(n.speed.toFixed(1))))}
          ${x(g(`stats.supply`),String(n.supply))}
          ${x(g(`stats.tier`),String(n.tier))}
          ${x(g(`stats.vision`),String(n.vision))}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${k(n.cost,!0)}</span>
          <span class="chip">${w(`clock`,11)} ${n.buildTime}s</span>
          ${n.domain===`land`?``:`<span class="chip">${g(`domains.${n.domain}`)}</span>`}
          ${n.battalion?`<span class="chip">${g(`codex.members`)}: ${n.battalion.members}</span>`:``}
          ${n.battalion?.officer?`<span class="chip">${g(`codex.officer`)}</span>`:``}
          ${n.attackAir?`<span class="chip">${g(`codex.antiAir`)}</span>`:``}
          ${n.support?`<span class="chip">${g(n.support.kind===`repair`?`stats.repair`:`stats.heal`)} ${n.support.amount}</span>`:``}
          ${i.length?`<span class="chip">${g(`codex.tactics`)}: ${i.map(e=>g(`tactics.${e}.name`)).join(`, `)}</span>`:``}
        </div>
        ${n.isHero?`<span class="eyebrow">${g(`codex.abilities`)}</span><div class="col" style="gap:6px">${r.map(e=>`<div class="ability-row">${H(`ability_`+e.id,g(e.nameKey),40)}<div><h4 class="${e.ultimate?`ult`:``}">${e.ultimate?g(`codex.ultimate`)+`: `:``}${g(e.nameKey)}</h4><p>${e.ultimate?a(g(e.descKey)):g(e.descKey)}</p></div></div>`).join(``)}</div>`:``}
      `}else if(o.kind===`building`){let n=I.get(o.id),r=n.trains.map(e=>N.get(e)).filter(Boolean),i=B.filter(e=>n.researches.includes(e.id));e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <div class="row" style="gap:12px;align-items:flex-start">
          <span style="width:54px;height:54px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(201,166,74,.3);background:rgba(201,166,74,.06);color:var(--gold)">${w(y[n.category]??`house`,30)}</span>
          <div><h2 style="font-size:24px">${g(n.nameKey)}</h2><div class="codex-sub">${g(`factions.${n.faction}.name`)} · ${n.sizeX}×${n.sizeZ}</div></div>
        </div>
        <p class="model-description" style="font-size:13.5px">${D(g(n.descKey))}</p>
        <div class="codex-stats">
          ${x(g(`stats.hp`),String(Math.round(n.hp)))}
          ${x(g(`stats.armor`),String(Number(n.armor.toFixed(1))),g(`armorTypes.${n.armorType}`))}
          ${x(g(`stats.tier`),String(n.tier))}
          ${x(g(`stats.buildTime`),`${n.buildTime}s`)}
          ${x(g(`stats.supply`),n.supplyBonus?`+${n.supplyBonus}`:g(`stats.none`))}
          ${x(g(`stats.vision`),String(n.vision))}
          ${n.suppliesPerSecond>0?x(g(`codex.income`),`${n.suppliesPerSecond}/s`):``}
          ${n.attackDamage>0?x(g(`codex.towerAttack`),`${n.attackDamage}`,`${g(`stats.range`)} ${n.attackRange}`):``}
        </div>
        <div class="row wrap" style="gap:6px">
          <span class="chip">${k(n.cost)}</span>
        </div>
        ${r.length?`<span class="eyebrow">${g(`codex.produces`)}</span><div class="row wrap" style="gap:4px">${r.map(e=>`<span class="chip">${g(e.nameKey)}</span>`).join(``)}</div>`:``}
        ${i.length?`<span class="eyebrow">${g(`codex.researches`)}</span><div class="row wrap" style="gap:4px">${i.map(e=>`<span class="chip">${H(`research_`+e.id,g(e.nameKey),26)}${g(e.nameKey)}</span>`).join(``)}</div>`:``}
      `}else if(o.kind===`upgrade`){let n=B.find(e=>e.id===o.id);e.innerHTML=`
        <div class="codex-tabs">${t}</div>
        <h2 class="research-heading">${H(`research_`+n.id,g(n.nameKey),50)}${g(n.nameKey)}</h2>
        <p class="model-description">${D(g(n.descKey))}</p>
        <div class="codex-stats">
          ${x(g(`stats.tier`),String(n.tier))}
          ${x(g(`stats.buildTime`),`${n.researchTime}s`)}
        </div>
        <div class="row wrap" style="gap:6px">${k(n.cost)?`<span class="chip">${k(n.cost)}</span>`:``}</div>
      `}M(`[data-tab]`,e).forEach(e=>{e.addEventListener(`click`,()=>{i=e.dataset.tab,o=null,v.click(),C()})})}function _(e){return e===`upgrades`?`<div class="col" style="gap:6px">${B.filter(e=>e.faction===r).map(e=>`<button class="ability-row" data-upgrade="${e.id}" style="width:100%;text-align:left">${H(`research_`+e.id,g(e.nameKey),40)}<div><h4>${g(e.nameKey)}</h4><p>${g(e.descKey)}</p></div></button>`).join(``)}</div>`:`<p class="small muted">${g(`codex.selectUnit`)}</p>`}function b(){return o?o.kind===`unit`?g(N.get(o.id).nameKey):o.kind===`building`?g(I.get(o.id).nameKey):g(B.find(e=>e.id===o.id)?.nameKey??``):``}function x(e,t,n=``){return`<div class="stat-cell"><label>${e}</label><strong>${t}</strong>${n?`<small>${n}</small>`:``}</div>`}function S(){c?.dispose();let t=j(`#codex-view`);t.innerHTML=``;try{s??=oe(),c=U(r,d(),o,t,s),e.setViewer(c.update,c.render)}catch(t){console.error(`[codex] viewer failed`,t),e.setViewer(null,null)}}function C(){u(),f(),m(),h(),S(),M(`[data-upgrade]`).forEach(e=>{e.addEventListener(`click`,()=>{o={kind:`upgrade`,id:e.dataset.upgrade??``},i=`upgrades`,v.click(),h(),m(),S()})}),e.codexDraft={faction:r,tab:i,color:a,selected:o}}return j(`#codex-back`).addEventListener(`click`,()=>void e.navigate(`menu`)),C(),()=>{e.setViewer(null,null),c?.dispose(),c=null,s?.dispose(),s=null,delete window.__codexView,e.codexDraft={faction:r,tab:i,color:a,selected:o}}}export{W as mountCodex};
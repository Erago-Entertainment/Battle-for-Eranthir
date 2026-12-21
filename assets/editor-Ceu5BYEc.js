const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./worldEditor-Co-8LqVN.js","./mapgen-BMMZddKA.js","./index-CJW_1sRb.js","./types-CsgDmRUL.js","./formation-D0_UEvma.js","./buildingGrade-DpXEth4g.js","./factions-BsKX0n7_.js","./index-BzgDSko_.css","./worldEditor-DIMCOUXx.css"])))=>i.map(i=>d[i]);
import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,p as c,r as l,s as u,t as d,u as f}from"./atlasMaps-jjMPo1Se.js";import{Nr as p,Pr as m,T as h,V as g,a as _,d as v,f as y,m as b,n as x,o as S,t as C,x as w,z as T}from"./index-CJW_1sRb.js";import{b as E,g as D,i as O,y as k,z as A}from"./mapgen-BMMZddKA.js";import{t as j}from"./pathfinding-BmP3J2ko.js";import{n as M}from"./minimap-CdsI0xC_.js";import{l as N,n as P}from"./factions-BsKX0n7_.js";var F={road:`#d9b685`,ford:`#84dbd4`,water:`#4eaccc`,land:`#b3be74`,raise:`#dbc9ac`,lower:`#978c88`,forest:`#669253`,house:`#d67849`,camp:`#c24131`,start:`#ffdc68`,clear:`#97826a`};function I(){return`<div class="atlas-tools">
    <div class="atlas-brushes">${k.map(e=>`<button type="button" data-brush="${e}" style="--ink:${F[e]}">${m(`maps.`+e)}</button>`).join(``)}</div>
    <div class="atlas-strip">
      <label>${m(`maps.brush`)} <output>2</output><input type="range" min="0" max="10" value="2" id="ed-radius"></label>
      <label>${m(`maps.start`)} <select id="ed-slot"></select></label>
      <button id="ed-undo">↶ ${m(`maps.undo`)}</button><button id="ed-redo">↷ ${m(`maps.redo`)}</button>
    </div>
    <div class="atlas-info"><span id="ed-hint" role="status">${m(`maps.paint`)}</span><span id="ed-coord"></span></div>
  </div>`}function L(e,t){let n=t=>e.querySelector(t),r=n(`#ed-preview`),i=r.getContext(`2d`),a=n(`#ed-radius`),o=n(`#ed-slot`),s=n(`#ed-hint`),c=n(`#ed-undo`),l=n(`#ed-redo`),u=n(`#ed-town`),d=[],f=[],h=p().startsWith(`de`),g=`road`,y,b=-1,x=t(),C=_(x.size).tiles,w=()=>O({...x,strokes:void 0,scenery:void 0,size:C,factions:[x.faction,x.opponent]}),T=w();function k(e){let t=structuredClone(T);return E(t,e),t}let N=k(x.strokes??[]),P={...N,terrain:N.terrain.slice()},I=A(P,x.scenery),L=()=>({strokes:x.strokes??=[],pieces:x.scenery??=[]});function R(e){e.strokes!==x.strokes&&(N=k(e.strokes)),x.strokes=e.strokes,x.scenery=e.pieces,z()}function z(){P={...N,terrain:N.terrain.slice()},I=A(P,x.scenery),U()}function B(e){d.push(L()),d.length>120&&d.shift(),f.length=0,R(e)}function V(e){let t=L(),n=e?d.pop():f.pop();n?((e?f:d).push(t),R(n)):e&&t.strokes.length&&t.strokes.at(-1)?.kind!==`coast`&&(f.push(t),R({...t,strokes:t.strokes.slice(0,-1)}))}function H(){c.disabled=!d.length&&(!x.strokes?.length||x.strokes.at(-1)?.kind===`coast`),l.disabled=!f.length,a.disabled=[`start`,`camp`,`house`].includes(g),u.disabled=D(x.climate);let t=x.strokes?.[0]?.kind===`coast`;n(`#ed-blank`).disabled=t,u.disabled&&(u.value=``,delete x.town),o.options.length!==x.players&&(o.innerHTML=Array.from({length:x.players},(e,t)=>`<option value="${t}">${t+1}</option>`).join(``)),e.querySelectorAll(`[data-brush]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.brush===g))),s.textContent=m(`maps.`+(g===`ford`?`fordHint`:g===`house`&&!P.town&&!x.climate.endsWith(`_city`)?`chooseTown`:`paint`)),I.size&&(s.textContent=I.size+(h?` Objekte in 3D prüfen`:` objects need attention in 3D`)),n(`#ed-caption`).textContent=C+` × `+C+`   ·   `+m(`maps.climates.`+x.climate+`.name`)+`   ·   #`+x.seed}function U(){let t=r.width/C,a=P.spawns[0],o=new j(P).reachableLand([[a.tx,a.tz]]),s=P.spawns.map((e,t)=>o[e.tz*C+e.tx]?0:t+1).filter(Boolean),c=e.querySelector(`.atlas-route`);c||(c=document.createElement(`span`),c.className=`atlas-route`,n(`#ed-caption`).after(c)),c.textContent=s.length?m(`maps.isolated`)+` `+s.join(`, `):`✓ `+m(`maps.connected`),c.classList.toggle(`isolated`,s.length>0),i.drawImage(M(P,!1),0,0,r.width,r.height),i.fillStyle=`#f05645`;for(let e of I.keys()){let n=x.scenery[e];i.fillRect(n.x*t/2-4,n.z*t/2-4,8,8)}for(let e of P.creepCamps){let n=(e.tx+.5)*t,r=(e.tz+.5)*t;i.fillStyle=`#b33524`,i.strokeStyle=`#ffe0a2`,i.lineWidth=2,i.beginPath(),i.moveTo(n,r-10),i.lineTo(n-9,r+7),i.lineTo(n+9,r+7),i.closePath(),i.fill(),i.stroke()}P.spawns.forEach(({tx:e,tz:n},r)=>{let a=(e+.5)*t,o=(n+.5)*t;i.beginPath(),i.arc(a,o,17,0,2*Math.PI),i.fillStyle=S[r].dark,i.fill(),i.strokeStyle=`#ffe6aa`,i.lineWidth=3,i.stroke(),i.font=`bold 22px Georgia`,i.textAlign=`center`,i.fillStyle=`white`,i.fillText(String(r+1),a,o+7)}),H()}for(let t of e.querySelectorAll(`[data-brush]`))t.onclick=()=>{g=t.dataset.brush,H()};o.onchange=()=>{g=`start`,H()},a.oninput=()=>{n(`output`).textContent=a.value},c.onclick=()=>V(!0),l.onclick=()=>V(!1);let W=n(`#ed-3d`),G,K=!1;W.onclick=async()=>{if(!W.disabled){W.disabled=!0,W.setAttribute(`aria-busy`,`true`),t();try{let{openWorldEditor:e}=await v(async()=>{let{openWorldEditor:e}=await import(`./worldEditor-Co-8LqVN.js`);return{openWorldEditor:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8]),import.meta.url);if(K)return;G=e({title:x.name,de:h,canvas:r,frame:L,terrain:k,edit:B,step:V,ground:()=>N,rejected:()=>I,history:()=>[!c.disabled,!l.disabled],save:()=>n(`#ed-save`).click()})}catch(e){console.warn(`3D editor`,e),s.textContent=h?`3D-Ansicht konnte nicht geladen werden. WebGL prüfen.`:`Cannot open the 3D view. Check WebGL.`}finally{W.disabled=!1,W.removeAttribute(`aria-busy`)}}};function q(){x=t();let e=_(x.size).tiles;(e!==C||x.strokes?.some(e=>e.slot!==void 0&&e.slot>=x.players))&&(x.strokes=(x.strokes??[]).filter(e=>e.slot===void 0||e.slot<x.players).map(t=>({...t,points:t.points.map(t=>Math.floor((Math.floor(t/C)+.5)*e/C)*e+Math.floor((t%C+.5)*e/C))}))),C!==e&&x.scenery&&(x.scenery=x.scenery.map(t=>({...t,x:t.x*e/C,z:t.z*e/C}))),C=e,d.length=f.length=0,T=w(),N=k(x.strokes??[]),z()}for(let e of[`size`,`climate`,`town`,`seed`,`archetype`,`players`,`blank`])n(`#ed-`+e).onchange=q;let J=e=>{let t=r.getBoundingClientRect(),i=(e,t)=>Math.max(0,Math.min(C-1,Math.floor(e*C/t))),a=i(e.clientX-t.left,t.width),o=i(e.clientY-t.top,t.height);return n(`#ed-coord`).textContent=a+` / `+o,o*C+a};function Y(e){let t=J(e);if(!y||b===t||b!==-1&&[`house`,`start`,`camp`].includes(y.kind))return;b<0&&(b=t);let n=t%C-b%C,a=Math.floor(t/C)-Math.floor(b/C),o=Math.max(1,Math.abs(n),Math.abs(a)),s=r.width/C;i.fillStyle=F[y.kind];for(let e=1;e<=o;e++){let t=Math.round(b%C+n*e/o),r=Math.round(Math.floor(b/C)+a*e/o);y.points.push(r*C+t),i.beginPath(),i.arc((t+.5)*s,(r+.5)*s,(y.radius+.5)*s,0,Math.PI*2),i.fill()}b=t}return r.oncontextmenu=e=>e.preventDefault(),r.onpointerdown=e=>{if(!e.isPrimary||y||e.button===1)return;let t=e.button===2?`clear`:g;(t!==`house`||P.town||x.climate.endsWith(`_city`))&&(r.ownerDocument.defaultView&&e.isTrusted&&r.setPointerCapture(e.pointerId),y={kind:t,radius:[`start`,`camp`,`house`].includes(t)?0:Number(a.value),points:[]},t===`start`&&(y.slot=Number(o.value)),b=-1,Y(e))},r.onpointermove=e=>{e.isPrimary&&Y(e)},r.onpointercancel=()=>{y=void 0,U()},r.onpointerup=e=>{if(!y||!e.isPrimary)return;Y(e);let t=y;y=void 0;let n=N,r=k([...x.strokes??[],t]),i=t.points[0];if(t.kind===`camp`&&n.creepCamps.length===r.creepCamps.length||t.kind===`start`&&r.spawns[t.slot].tz*C+r.spawns[t.slot].tx!==i||t.kind===`house`&&n.terrain[i]===r.terrain[i]){U(),s.textContent=m(`maps.space`);return}let a=L(),o=a.pieces;if(t.kind===`clear`){let e=new Set;for(let n of t.points)for(let r=-t.radius;r<=t.radius;r++)for(let i=-t.radius;i<=t.radius;i++)n%C+r>=0&&n%C+r<C&&r*r+i*i<=t.radius**2&&e.add(n+r+C*i);o=o.filter(t=>!e.has(Math.floor(t.x/2)+C*Math.floor(t.z/2)))}B({strokes:[...a.strokes,t],pieces:o})},U(),Object.assign(q,{dispose(){K=!0,G?.()}})}var R=e=>m(`scenarioEditor.`+e),z=[`castleLimit`,`opening`,`openingTarget`,`location`,`images`],B=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,V=(e,t)=>[e,t].map(e=>(e*100).toFixed(1)+`%`).join(`  ·  `);function H(e,t){let n=(e.images??t?.images)?.length??0;return[R(`castle`+(e.castleLimit??t?.castleLimit??3)),R(e.opening??t?.opening??`none`),e.location??t?.location?R(`marked`):``,n?m(`scenarioEditor.count`,{count:n}):``].filter(Boolean).join(`  ·  `)}function U(e,t){return`<button type="button" class="scenario-link" id="ed-scenario" aria-haspopup="dialog">
    ${g(`map`,22)}<span><strong>${R(`title`)}</strong><small>${H(e,t)}</small></span>${g(`arrow`,16)}
  </button>`}function W(e,t,n){function r(e,t){n({x:B(e),y:B(t)})}e.onclick=n=>{if(!n.detail&&!n.clientX&&!n.clientY){let e=t();r(e?.x??.5,e?.y??.5);return}let i=e.getBoundingClientRect();r((n.clientX-i.left)/i.width,(n.clientY-i.top)/i.height)},e.onkeydown=n=>{let i=Number(n.key===`ArrowRight`)-Number(n.key===`ArrowLeft`),a=Number(n.key===`ArrowDown`)-Number(n.key===`ArrowUp`);if(i||a){n.preventDefault();let o=t()??{x:.5,y:.5},s=n.shiftKey?.02:.002;r(o.x+i*s,o.y+a*s),e.querySelector(`.scenario-pin`)?.scrollIntoView({block:`nearest`,inline:`nearest`})}}}function G(e,t){let n=e.querySelector(`.scenario-pin`);n.hidden=!t,t&&(n.style.left=t.x*100+`%`,n.style.top=t.y*100+`%`)}function K(e,t,n,i){let a=n??t,o=n?t:{},s={castleLimit:a.castleLimit,opening:a.opening,images:a.images?.slice(),location:a.location,openingTarget:a.openingTarget},l=e=>n?`<option value="">${R(`inherit`)} · ${R(e)}</option>`:``,u=e=>`<button type="button" class="btn btn-sm btn-ghost" data-reset="${e}">${R(n?`inherit`:`clear`)}</button>`,d=document.createElement(`dialog`);d.className=`scenario-dialog`,d.setAttribute(`aria-labelledby`,`scenario-title`),d.innerHTML=`
    <header class="panel-head">
      ${g(`campaign`,20)} <h2 id="scenario-title">${R(`title`)}</h2>
      <span>${b(n?.title||t.name)}</span>
      <button class="icon-btn" id="ed-scenario-close" aria-label="${m(`common.close`)}">${g(`close`,16)}</button>
    </header>
    <div class="scenario-body">
      <section class="scenario-world">
        <div class="scenario-line">
          <h3>${R(`atlas`)}</h3>
          <div class="scenario-zoom">
            <button type="button" class="icon-btn" data-zoom="-1" aria-label="${R(`out`)}">${g(`minus`,14)}</button>
            <output id="ed-atlas-scale">1×</output>
            <button type="button" class="icon-btn" data-zoom="1" aria-label="${R(`in`)}">${g(`plus`,14)}</button>
          </div>
        </div>
        <div class="scenario-window">
          <button type="button" class="scenario-picker" id="ed-atlas" aria-label="${R(`place`)}">
            <img src="${r}" draggable="false" alt="">
            <span class="scenario-pin" hidden></span>
          </button>
        </div>
        <div class="scenario-line">
          <output id="ed-atlas-coord"></output>
          ${u(`location`)}
        </div>
      </section>
      <section class="scenario-settings">
        <div class="scenario-rules">
          <label>${R(`build`)}
            <select class="select" id="ed-castle-limit">
              ${l(`castle`+(t.castleLimit??3))}
              ${[3,1,0].map(e=>`<option value="${e}">${R(`castle`+e)}</option>`).join(``)}
            </select>
          </label>
          <label>${R(`opening`)}
            <select class="select" id="ed-opening">
              ${l(t.opening??`none`)}
              ${[`none`,`arrival`,`march`].map(e=>`<option value="${e}">${R(e)}</option>`).join(``)}
            </select>
          </label>
        </div>
        <p id="ed-rule-hint"></p>
        <h3>${R(`destination`)}</h3>
        <div class="scenario-destination">
          <button type="button" class="scenario-picker" id="ed-destination" aria-label="${R(`target`)}">
            <canvas width="512" height="512" aria-hidden="true"></canvas>
            <span class="scenario-pin" hidden></span>
          </button>
          <div>
            <p id="ed-action-hint"></p>
            <output id="ed-target-coord"></output>
            ${u(`target`)}
          </div>
        </div>
      </section>
      <section class="scenario-gallery">
        <div class="scenario-line">
          <h3>${R(`images`)}</h3>
          <span id="ed-image-summary"></span>
          ${n?`<button type="button" class="btn btn-sm btn-ghost" id="ed-clear-gallery">${R(`clear`)}</button>`:``}
          ${u(`images`)}
        </div>
        <div class="scenario-choices">
          ${c.map(({id:e,src:t,labelKey:n})=>`<button type="button" data-illustration="${e}" aria-pressed="false">
              <img src="${t}" alt="" draggable="false">
              <span>${m(n)}</span>
              <b></b>
            </button>`).join(``)}
        </div>
      </section>
    </div>
    <footer>
      <p>${R(n?`chapterHint`:`mapHint`)}</p>
      <button class="btn btn-ghost" id="ed-scenario-cancel">${m(`common.cancel`)}</button>
      <button class="btn btn-primary" id="ed-scenario-apply">${m(`common.apply`)}</button>
    </footer>`,e.append(d);let f=e=>d.querySelector(e),p=f(`#ed-atlas`),h=f(`#ed-destination`),v=f(`#ed-castle-limit`),y=f(`#ed-opening`),x=Array.from(d.querySelectorAll(`[data-illustration]`)),S=()=>s.location??o.location,C=()=>{let e=s.openingTarget??o.openingTarget;if(e)return{x:e.x,y:e.z}},w=()=>s.images??o.images??[];v.value=String(s.castleLimit??(n?``:3)),y.value=s.opening??(n?``:`none`);function T(e,t,n){return e?(t?R(`inherit`)+` · `:``)+V(e.x,e.y):R(n)}function E(){let e=s.castleLimit??o.castleLimit??3,t=s.opening??o.opening??`none`,r=S(),i=C();G(p,r),G(h,t===`none`?void 0:i),f(`#ed-atlas-coord`).textContent=T(r,!s.location,`place`),f(`[data-reset='location']`).toggleAttribute(`disabled`,!s.location),f(`#ed-rule-hint`).textContent=R(`rule`+e),f(`#ed-action-hint`).textContent=R(t+`Hint`)+(t===`none`?``:` `+R(`target`)),h.disabled=t===`none`,f(`#ed-target-coord`).textContent=h.disabled?``:T(i,!s.openingTarget,`spawn`),f(`[data-reset='target']`).toggleAttribute(`disabled`,!s.openingTarget||h.disabled);let a=w();f(`[data-reset='images']`).toggleAttribute(`disabled`,n?s.images===void 0:a.length===0),n&&f(`#ed-clear-gallery`).toggleAttribute(`disabled`,s.images?.length===0);for(let e of x){let t=a.indexOf(e.dataset.illustration);e.setAttribute(`aria-pressed`,String(t>=0)),e.querySelector(`b`).textContent=t>=0?String(t+1):``}f(`#ed-image-summary`).textContent=(n&&s.images===void 0?R(`inherit`)+` · `:``)+R(`order`)}W(p,S,e=>{s.location=e,E()}),W(h,C,e=>{s.openingTarget={x:e.x,z:e.y},E()});let D=f(`.scenario-window`),k=1;for(let e of d.querySelectorAll(`[data-zoom]`))e.disabled=e.dataset.zoom===`-1`,e.onclick=()=>{let t=S()??{x:(D.scrollLeft+D.clientWidth/2)/p.clientWidth,y:(D.scrollTop+D.clientHeight/2)/p.clientHeight};k=Math.min(4,Math.max(1,k+Number(e.dataset.zoom))),p.style.width=k*100+`%`,f(`#ed-atlas-scale`).textContent=k+`×`,f(`[data-zoom='-1']`).toggleAttribute(`disabled`,k===1),f(`[data-zoom='1']`).toggleAttribute(`disabled`,k===4),D.scrollLeft=t.x*p.clientWidth-D.clientWidth/2,D.scrollTop=t.y*p.clientHeight-D.clientHeight/2};let A,j=!1;p.onpointerdown=e=>{j=!1,k!==1&&e.pointerType===`mouse`&&e.button===0&&(p.setPointerCapture(e.pointerId),A={x:e.clientX,y:e.clientY,left:D.scrollLeft,top:D.scrollTop})},p.onpointermove=e=>{if(!A)return;let t=A.x-e.clientX,n=A.y-e.clientY;!j&&Math.abs(t)+Math.abs(n)<5||(j=!0,D.scrollLeft=A.left+t,D.scrollTop=A.top+n)},p.onlostpointercapture=()=>{A=void 0},p.addEventListener(`click`,e=>{j&&e.detail&&e.stopImmediatePropagation(),j=!1},!0),v.onchange=()=>{s.castleLimit=v.value===``?void 0:Number(v.value),E()},y.onchange=()=>{s.opening=y.value||void 0,E()};for(let e of x)e.onclick=()=>{let t=e.dataset.illustration,n=w();s.images=n.includes(t)?n.filter(e=>e!==t):[...n,t],E()};f(`[data-reset='location']`).onclick=()=>{delete s.location,E()},f(`[data-reset='target']`).onclick=()=>{delete s.openingTarget,E()},f(`[data-reset='images']`).onclick=()=>{n?delete s.images:s.images=[],E()},n&&(f(`#ed-clear-gallery`).onclick=()=>{s.images=[],E()}),f(`#ed-scenario-apply`).onclick=()=>{for(let e of z)delete a[e];for(let e of z)s[e]===void 0&&delete s[e];Object.assign(a,s),e.querySelector(`#ed-scenario small`).textContent=H(a,o),d.close(),i?.()},f(`#ed-scenario-close`).onclick=f(`#ed-scenario-cancel`).onclick=()=>d.close(),d.onclose=()=>d.remove(),E(),d.showModal();let N=f(`canvas`).getContext(`2d`),P=e.querySelector(`#ed-preview`);P?N.drawImage(P,0,0,512,512):requestAnimationFrame(()=>{if(!d.open)return;let e=O({...t,size:_(t.size).tiles,factions:[t.faction,n?.opponent??t.opponent]});N.drawImage(M(e,!1),0,0,512,512),e.spawns.forEach(({tx:t,tz:n},r)=>{let i=(t+.5)*512/e.size,a=(n+.5)*512/e.size;N.beginPath(),N.arc(i,a,15,0,Math.PI*2),N.fillStyle=r?`#8c3323`:`#1d4e79`,N.fill(),N.strokeStyle=`#ffe49a`,N.lineWidth=2,N.stroke(),N.font=`bold 20px Georgia`,N.textAlign=`center`,N.fillStyle=`white`,N.fillText(String(r+1),i,a+7)})})}var q=e=>m(`storyEditor.`+e),J=(e,t,n)=>`<option value="${b(e)}" ${e===n?`selected`:``}>${b(t)}</option>`;function Y(e,r,s){let{shell:c,newId:u,redraw:f}=e;function p(){return{schema:1,id:u(`camp`),name:``,description:``,missions:[],createdAt:new Date().toISOString()}}let h=structuredClone(s?.campaign??r[0]??p()),_=s?.maps??[],v=!!s,x=()=>{let t=e.maps();return[...t,..._,...d.filter(e=>!t.some(t=>t.id===e.id))]};function S(){let e=x()[0];return{id:u(`mission`),title:``,description:``,mapId:e?.id??``,opponent:e?.opponent??`mokger`,difficulty:`medium`}}let C=h.missions[0]??S(),E=()=>h.missions.indexOf(C),D=e=>c.querySelector(`#ed-`+e),O=(e,t=!1)=>w(m(`menu.editor`),q(e),t?`danger`:`success`,t?`info`:`check`,t?3500:1600),k=async()=>!v||y(q(`unsaved`),q(`discardHint`),q(`discard`));function A(e){h=structuredClone(e),_=[],C=h.missions[0]??S(),v=!1,f()}function j(){!v&&!h.missions.length&&(C=S());let e=x(),t=C,n=e.find(e=>e.id===t.mapId),i=E(),a=r.some(e=>e.id===h.id);return`<section class="story-desk">
      <div class="story-tools editor-panel">
        <select id="ed-camp-selector" aria-label="${q(`campaigns`)}">
          ${a?``:J(h.id,h.name||m(`editor.newCampaign`),h.id)}
          ${r.map(e=>J(e.id,e.name,h.id)).join(``)}
        </select>
        <button class="btn btn-ghost" id="ed-new-camp">${g(`plus`,14)} ${m(`editor.newCampaign`)}</button>
        <label class="btn btn-ghost" tabindex="0">${q(`import`)}<input id="ed-import-camp" type="file" accept=".json,application/json" hidden></label>
        <button class="btn btn-ghost" id="ed-export-camp">${q(`export`)}</button>
        <button class="icon-btn" id="ed-delete-camp" aria-label="${q(`deleteCampaign`)}" title="${q(`deleteCampaign`)}" ${a?``:`disabled`}>${g(`trash`,16)}</button>
        <button class="btn btn-primary" id="ed-save-camp">${g(`check`,15)} ${q(`save`)}</button>
      </div>
      <div id="ed-import-error" class="editor-import-error hidden" role="alert"></div>
      <aside class="editor-panel story-rail">
        <h2>${g(`campaign`,20)} ${q(`campaign`)}</h2>
        <div class="editor-form">
          <label>${q(`title`)}<input id="ed-camp-name" value="${b(h.name)}" maxlength="120" placeholder="${q(`untitled`)}"></label>
          <label>${q(`synopsis`)}<textarea id="ed-camp-desc" rows="3" maxlength="240">${b(h.description)}</textarea></label>
        </div>
        <div class="story-order"><b>${q(`chapters`)} · ${h.missions.length}</b><span id="ed-unsaved" role="status">${v?q(`unsaved`):a?q(`saved`):``}</span></div>
        <ol>${h.missions.map((t,n)=>{let r=e.find(e=>e.id===t.mapId),a=(e,n,r=!1)=>`<button data-order="${e}" aria-label="${b(q(e)+` · `+t.title)}" title="${q(e)}" ${r?`disabled`:``}>${n}</button>`;return`<li class="story-row ${n===i?`is-current`:``}" data-index="${n}">
        <button data-order="edit" aria-current="${n===i?`step`:`false`}">
          <span>${String(n+1).padStart(2,`0`)}</span>
          <span><strong>${b(t.title)}</strong><small>${b(r?.name??m(`campaignHub.mapMissing`))}</small></span>
        </button>
        ${a(`up`,`↑`,n===0)}${a(`down`,`↓`,n===h.missions.length-1)}${a(`remove`,g(`trash`,15))}
      </li>`}).join(``)}</ol>
        ${h.missions.length?``:`<p class="small muted">${q(`first`)}</p>`}
        ${i<0?``:`<button class="btn btn-ghost" id="ed-new-mission">${g(`plus`,14)} ${q(`add`)}</button>`}
      </aside>
      <div class="editor-panel story-chapter">
        <div class="story-heading">${n?T(n.faction,36):``}
          <div><p class="eyebrow">${(e=>m(`storyEditor.chapter`,{number:e}))(i<0?h.missions.length+1:i+1)}</p>
          <h2>${m(n?`factions.`+n.faction+`.name`:`campaignHub.mapMissing`)}</h2></div>
          <button class="btn" id="ed-add-mission">${i<0?g(`plus`,14)+q(`add`):g(`check`,14)+q(`update`)}</button>
        </div>
        <div class="editor-form">
          <label class="story-span">${q(`missionTitle`)}<input id="ed-mission-title" maxlength="120" value="${b(t.title)}"></label>
          <label>${m(`common.map`)}<select id="ed-mission-map">${n?``:J(``,m(`campaignHub.mapMissing`),``)}${e.map(e=>J(e.id,e.name,t.mapId)).join(``)}</select></label>
          <label>${q(`opponent`)}<select id="ed-mission-opponent">${P.map(e=>J(e.id,m(e.nameKey),t.opponent)).join(``)}</select></label>
          <label>${m(`common.difficulty`)}<select id="ed-mission-diff">${l.map(e=>J(e,m(`difficulty.`+e),t.difficulty)).join(``)}</select></label>
          <label>${q(`hero`)}<select id="ed-hero"><option value="">${q(`none`)}</option>
            ${n?N(n.faction).filter(e=>e.isHero).map(e=>J(e.id,m(e.nameKey),t.hero?.unitId??``)).join(``):``}</select></label>
          <label>${q(`heroName`)}<input id="ed-hero-name" value="${b(t.hero?.name??``)}" maxlength="60" ${t.hero?``:`disabled`}></label>
          <label>${q(`level`)}<input id="ed-hero-level" type="number" required min="1" max="10" value="${t.hero?.level??1}" ${t.hero?``:`disabled`}></label>
          ${n?U(t,n):``}
          <div class="story-texts story-span">
            <label>${q(`briefing`)}<textarea rows="5" id="ed-mission-desc" maxlength="4000" placeholder="${b(n?.briefing??``)}">${b(t.description)}</textarea></label>
            <label>${q(`outro`)}<textarea rows="5" id="ed-mission-outro" maxlength="4000">${b(t.outro??``)}</textarea></label>
          </div>
          ${n?.briefing||n?.voice?`<p class="story-span small muted">${m(`scenarioEditor.narration`)}</p>`:``}
          <details class="story-span" ${t.voice||t.outroVoice?`open`:``}>
            <summary>${g(`sound`,16)} ${q(`audio`)}</summary>
            <p class="small muted">${q(`audioHint`)}</p>
            <div class="story-texts">
              <label>${q(`briefing`)}<input id="ed-voice" value="${b(t.voice??``)}" maxlength="200" placeholder="chapter-1/intro.mp3"></label>
              <label>${q(`outro`)}<input id="ed-outro-voice" value="${b(t.outroVoice??``)}" maxlength="200" placeholder="chapter-1/victory.ogg"></label>
            </div>
          </details>
        </div>
      </div>
    </section>`}function M(){if(!D(`camp-name`))return;let e=e=>D(e).value;h.name=e(`camp-name`),h.description=e(`camp-desc`),C.title=e(`mission-title`),C.description=e(`mission-desc`),C.mapId=e(`mission-map`)||C.mapId,C.opponent=e(`mission-opponent`),C.difficulty=e(`mission-diff`),C.outro=e(`mission-outro`)||void 0,C.voice=e(`voice`).trim()||void 0,C.outroVoice=e(`outro-voice`).trim()||void 0,C.hero=e(`hero`)?{unitId:e(`hero`),name:e(`hero-name`).trim(),level:Number(e(`hero-level`))}:void 0}function F(t){e.errors(t),c.querySelector(`#ed-import-error`)?.scrollIntoView({block:`nearest`})}function I(t,n=[]){let a=[...e.maps(),...n];try{let e=localStorage.getItem(i);n.length&&localStorage.setItem(i,JSON.stringify(a));try{localStorage.setItem(o,JSON.stringify(t))}catch(t){throw n.length&&(e===null?localStorage.removeItem(i):localStorage.setItem(i,e)),t}}catch{return O(`storage`,!0),!1}return e.updateMaps(a),r=t,!0}let L=()=>C.title.trim()||C.description||C.outro||C.hero||C.voice||C.outroVoice||C.location||C.castleLimit!==void 0||C.opening||C.openingTarget||C.images;function R(e=!1,i=C.id){M();let a=E()<0&&(e||L());if((a||E()>=0)&&!C.title.trim())return O(`missingTitle`,!0),D(`mission-title`).focus(),!1;if(C.hero&&!C.hero.name)return O(`missingName`,!0),D(`hero-name`).focus(),!1;if(C.hero&&!D(`hero-level`).reportValidity())return!1;for(let[e,n]of[[C.voice,`voice`],[C.outroVoice,`outro-voice`]])if(e&&!t(e))return O(`invalidFile`,!0),D(n).closest(`details`).open=!0,D(n).focus(),!1;let o=n({...h,name:h.name.trim()||q(`untitled`),missions:a?[...h.missions,C]:h.missions},x());if(!o.value)return F(o.errors),!1;let s=o.value;return I([s,...r.filter(e=>e.id!==s.id)],_)?(_=[],h=structuredClone(s),C=h.missions.find(e=>e.id===i)??S(),v=!1,f(),!0):!1}async function z(t){let n=[...e.maps(),...d],i=a(t,n);if(!i.value){if(F(i.errors),i.errors.every(e=>e.code===`collision`)){let e=c.querySelector(`#ed-import-error`),r=document.createElement(`button`);r.className=`btn btn-sm`,r.id=`ed-import-copy`,r.textContent=q(`copy`),r.onclick=()=>{let e=structuredClone(t);for(let t of e.maps){if(!n.some(e=>e.id===t.id))continue;let r=t.id;t.id=u(`map`);for(let n of e.missions)n.mapId===r&&(n.mapId=t.id)}z(e)},e.appendChild(r)}return}if(!await k())return;let{campaign:o,maps:s}=i.value;o.id=u(`camp`),I([o,...r],s)&&(A(o),O(`imported`))}function B(){let t=(e,t)=>D(e)?.addEventListener(`click`,t),n=c.querySelector(`.story-desk`);n.addEventListener(`input`,e=>{e.target.closest(`.editor-form`)&&(v=!0,D(`unsaved`).textContent=q(`unsaved`),M())}),t(`scenario`,()=>{M();let e=x().find(e=>e.id===C.mapId);e&&K(c,e,C,()=>{v=!0,D(`unsaved`).textContent=q(`unsaved`)})}),D(`mission-map`).onchange=()=>{v=!0,M();let e=x().find(e=>e.id===C.mapId);e&&(E()<0&&(C.opponent=e.opponent),C.hero&&!N(e.faction).some(e=>e.id===C.hero?.unitId)&&(C.hero=void 0),f())},D(`hero`).onchange=()=>{let e=!!D(`hero`).value;D(`hero-name`).disabled=D(`hero-level`).disabled=!e,e&&!D(`hero-name`).value&&D(`hero-name`).focus(),M()},t(`new-camp`,async()=>{await k()&&A(p())}),t(`save-camp`,()=>{R()}),t(`add-mission`,()=>{R(!0,E()<0?``:C.id)}),t(`new-mission`,()=>{(!v||R())&&(C=S(),f(),D(`mission-title`).focus())}),D(`camp-selector`).onchange=async()=>{let e=r.find(e=>e.id===D(`camp-selector`).value);e&&await k()?A(e):D(`camp-selector`).value=h.id},t(`delete-camp`,async()=>{await y(q(`deleteCampaign`),m(`storyEditor.deleteHint`,{name:h.name}),q(`remove`))&&I(r.filter(e=>e.id!==h.id))&&A(r[0]??p())}),n.querySelectorAll(`[data-order]`).forEach(e=>e.onclick=async()=>{let t=Number(e.closest(`[data-index]`).dataset.index),n=e.dataset.order,r=h.missions[t];if(n===`edit`){if(M(),E()<0&&L()&&!R())return;C=h.missions[t],f(),D(`mission-title`).focus()}else if(n!==`remove`||await y(q(`remove`),m(`storyEditor.removeHint`,{name:r.title}),q(`remove`))){if(M(),n===`remove`)h.missions.splice(t,1),C===r&&(C=h.missions[t]??h.missions[t-1]??S());else{let e=t+(n===`up`?-1:1);if(!h.missions[e])return;[h.missions[t],h.missions[e]]=[h.missions[e],h.missions[t]]}v=!0,f(),R()}}),t(`export-camp`,()=>{if(!R())return;let t=structuredClone(h),n=x().filter(e=>h.missions.some(t=>t.mapId===e.id)).map(e=>{if(!d.some(t=>t.id===e.id))return e;let n=u(`map`);for(let r of t.missions)r.mapId===e.id&&(r.mapId=n);return{...e,id:n}});e.download(t.name+`.bfe-campaign.json`,{...t,maps:n})});let i=c.querySelector(`#ed-import-camp`);i.parentElement.onkeydown=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),i.click())},i.onchange=async()=>{let t=i.files?.[0];if(t)try{await z(await e.readJson(t))}catch{F([{path:`root`,code:`root`}])}finally{i.value=``}}}function V(e){return v&&C.mapId===e||[h,...r].some(t=>t.missions.some(t=>t.mapId===e))}return{panel:j,bind:B,capture:M,mayDiscard:k,usesMap:V}}var ee={de:{title:`Werkstatt`,name:`Name`,seed:`Seed`,size:`Größe`,climate:`Klima`,archetype:`Gelände`,players:`Spieler`,faction:`Fraktion`,opponent:`Gegner`,preview:`Vorschau`,generate:`Neu generieren`,save:`Karte speichern`,test:`Karte testen`,export:`Exportieren`,import:`Importieren`,load:`Laden`,remove:`Löschen`,empty:`Noch keine gespeicherten Einträge.`,mapsTitle:`Eigene Karten`,saved:`Gespeichert`,imported:`Importiert`,invalid:`Ungültige Datei`,testStarted:`Testkarte gestartet`,small:`Klein`,medium:`Mittel`,large:`Groß`,huge:`Riesig`,temperate:`Gemäßigt`,arid:`Trocken`,desert:`Wüste`,tundra:`Tundra`,deepforest:`Tiefwald`,riverlands:`Flusslande`,archipelago:`Archipel`,inland_sea:`Binnenmeer`,highland:`Hochland`,river:`Flusstal`,lakes:`Kleine Seen`,dryland:`Festland`},en:{title:`Workshop`,name:`Name`,seed:`Seed`,size:`Size`,climate:`Climate`,archetype:`Terrain`,players:`Players`,faction:`Faction`,opponent:`Opponent`,preview:`Preview`,generate:`Regenerate`,save:`Save map`,test:`Test map`,export:`Export`,import:`Import`,load:`Load`,remove:`Delete`,empty:`No saved entries yet.`,mapsTitle:`Custom maps`,saved:`Saved`,imported:`Imported`,invalid:`Invalid file`,testStarted:`Test map started`,small:`Small`,medium:`Medium`,large:`Large`,huge:`Huge`,temperate:`Temperate`,arid:`Arid`,desert:`Desert`,tundra:`Tundra`,deepforest:`Deep forest`,riverlands:`Riverlands`,archipelago:`Archipelago`,inland_sea:`Inland sea`,highland:`Highland`,river:`River valley`,lakes:`Small lakes`,dryland:`Dry land`}};function te(){return p().startsWith(`de`)?`de`:`en`}function X(e){return ee[te()][e]??ee.en[e]??e}function Z(e){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function Q(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return w(X(`title`),X(`invalid`),`danger`,`skull`,3200),!1}}var $=new URLSearchParams(location.search).has(`studio`);async function ne(e,t){let n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=window.showSaveFilePicker;if($&&r)try{let t=await(await r.call(window,{suggestedName:e.replace(/[<>:"/\\|?*]/g,`-`)})).createWritable();await t.write(n),await t.close(),w(m(`maps.studio`),X(`saved`),`success`,`check`,1800);return}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return}let i=URL.createObjectURL(n),a=document.createElement(`a`);a.href=i,a.download=e.endsWith(`.json`)?e:`${e}.json`,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function re(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{try{t(JSON.parse(String(r.result)))}catch(e){n(e)}},r.onerror=()=>n(r.error),r.readAsText(e)})}function ie(){return{schema:1,id:Z(`map`),name:`Neue Karte`,seed:4711,size:`medium`,climate:`temperate`,archetype:`riverlands`,players:2,faction:`lichtleut`,opponent:`mokger`,createdAt:new Date().toISOString()}}function ae(t,n){let r=u(),i=s(),a=r.maps,o=r.dropped+i.dropped,c=t.editorTab??`maps`;t.editorTab=void 0;let l=a[0]??null,p=t.testMap??(l?structuredClone(l):ie());t.testMap&&(l=a.find(e=>e.id===t.testMap.id)??null),t.testMap=void 0;let _=d.map(e=>({file:e.name,data:e})),v=document.createElement(`div`);v.className=`editor-shell`,n.appendChild(v);let y=Y({shell:v,maps:()=>a,updateMaps:e=>{a=e},newId:Z,redraw:D,errors:j,readJson:re,download:ne},i.campaigns,t.editorCampaign);t.editorCampaign=void 0;let S=e=>P.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${b(m(t.nameKey))}</option>`).join(``);function T(){let e=v.querySelector(`#ed-map-name`)?.value;e!==void 0&&(p.name=(e||`Neue Karte`).slice(0,60));let t=v.querySelector(`#ed-map-briefing`),n=v.querySelector(`#ed-map-voice`);t&&(p.briefing=t.value.trim()||void 0),n&&(p.voice=n.value.trim()||void 0);let r=v.querySelector(`#ed-blank`);r&&(p.blank=r.checked);let i=v.querySelector(`#ed-seed`)?.value;i!==void 0&&(p.seed=Number(i));let a=v.querySelector(`#ed-size`)?.value;a&&(p.size=a);let o=v.querySelector(`#ed-climate`)?.value;o&&(p.climate=o);let s=v.querySelector(`#ed-town`);s&&(p.town=s.value||void 0);let c=v.querySelector(`#ed-archetype`)?.value;c&&(p.archetype=c);let l=v.querySelector(`#ed-players`)?.value;l&&(p.players=Number(l));let u=v.querySelector(`#ed-faction`)?.value;u&&(p.faction=u);let d=v.querySelector(`#ed-opponent`)?.value;return d&&(p.opponent=d),p}let E;function D(){E?.dispose(),v.innerHTML=`
      <header class="editor-header">
        <div class="row" style="gap:14px;align-items:center">
          <button class="back-btn" id="ed-back">${g(`back`,16)} ${m(`common.back`)}</button>
          <div>
            <p class="eyebrow">Battle for Eranthir</p>
            <h1>${m($?`maps.studio`:`menu.editor`)}</h1>
            <p class="small muted" style="margin:0">${m(`storyEditor.subtitle`)}</p>
          </div>
        </div>
        <div class="editor-tabs">
          <button class="editor-tab ${c===`maps`?`is-active`:``}" data-tab="maps">${g(`map`,15)} ${m(`storyEditor.maps`)}</button>
          <button class="editor-tab ${c===`campaigns`?`is-active`:``}" data-tab="campaigns">${g(`campaign`,15)} ${m(`storyEditor.campaigns`)}</button>
        </div>
      </header>
      <main class="editor-body">
        ${o?`<div class="editor-library-warning" role="status">${g(`info`,15)} ${b(m(`editor.droppedRecords`,{count:o}))}</div>`:``}
        ${c===`maps`?O():y.panel()}
      </main>`,F(),c===`campaigns`&&y.bind(),E=c===`maps`?L(v,T):void 0}function O(){let e=p;return`
    <section class="editor-panel map-desk">
      <div class="editor-form">
        ${_.length?`<label class="editor-wide">${$?`Campaign Editor / maps`:X(`load`)}<select id="ed-library"><option value="">— ${X(`load`)} —</option>${_.map((e,t)=>`<option value="${t}">${b(e.file)}</option>`).join(``)}</select></label>`:``}
        <label>${X(`name`)}<input id="ed-map-name" value="${b(e.name)}" maxlength="60"></label>
        <label>${X(`seed`)}<input id="ed-seed" type="number" value="${Number.isFinite(e.seed)?e.seed:``}" min="1" max="99999999"></label>
        <label>${X(`size`)}<select id="ed-size">${[`small`,`medium`,`large`,`huge`].map(t=>`<option value="${t}" ${t===e.size?`selected`:``}>${X(t)}</option>`).join(``)}</select></label>
        <label>${X(`climate`)}<select id="ed-climate">${x.map(({id:t,nameKey:n})=>`<option value="${t}" ${t===e.climate?`selected`:``}>${m(n)}</option>`).join(``)}</select></label>
        <label>${m(`maps.town`)}<select id="ed-town"><option value="">${m(`maps.noTown`)}</option>${S(e.town??``)}</select></label>
        <label>${X(`archetype`)}<select id="ed-archetype">${C.map(({id:t})=>`<option value="${t}" ${t===e.archetype?`selected`:``}>${X(t)}</option>`).join(``)}</select></label>
        <label>${X(`players`)}<select id="ed-players">${[2,3,4,5,6,7,8].map(t=>`<option value="${t}" ${t===e.players?`selected`:``}>${t}</option>`).join(``)}</select></label>
        <label>${X(`faction`)}<select id="ed-faction">${S(e.faction)}</select></label>
        <label>${X(`opponent`)}<select id="ed-opponent">${S(e.opponent)}</select></label>
        <label class="atlas-blank"><input type="checkbox" id="ed-blank" ${e.blank?`checked`:``}>${m(`maps.blank`)}</label>
        ${U(e)}
        <details class="scenario-narration editor-wide">
          <summary>${m(`storyEditor.briefing`)} · ${m(`storyEditor.audio`)}</summary>
          <p>${m(`scenarioEditor.narration`)}</p>
          <label>${m(`storyEditor.briefing`)}
            <textarea class="textarea" id="ed-map-briefing" rows="5" maxlength="4000">${b(e.briefing??``)}</textarea>
          </label>
          <label>${m(`storyEditor.audio`)}
            <input id="ed-map-voice" value="${b(e.voice??``)}" maxlength="200" placeholder="chapter-1/intro.mp3">
          </label>
          <p>${m(`storyEditor.audioHint`)}</p>
        </details>
        ${I()}
        <div class="editor-actions">
          <button class="btn" id="ed-generate">${g(`refresh`,14)} ${X(`generate`)}</button>
          <button class="btn btn-ghost" id="ed-new-map">${g(`plus`,14)} ${m(`editor.newMap`)}</button>
          <button class="btn btn-primary" id="ed-save">${g(`check`,14)} ${X(`save`)}</button>
          <button class="btn" id="ed-test">${g(`skirmish`,14)} ${X(`test`)}</button>
          <button class="btn btn-ghost" id="ed-export">${g(`arrow`,14)} ${$?m(`maps.saveFile`):X(`export`)}</button>
          <label class="btn btn-ghost" style="cursor:pointer">${g(`arrow`,14)} ${X(`import`)}<input id="ed-import" type="file" accept="application/json,.json" hidden></label>
        </div>
        <div class="editor-import-error hidden" id="ed-import-error" role="alert" aria-live="polite"></div>
      </div>
      <div class="editor-preview-wrap">
        <button type="button" class="btn btn-primary" id="ed-3d">${g(`map`,16)} ${te()===`de`?`3D-Ansicht · Objekte bearbeiten`:`3D view · Edit objects`}</button>
        <canvas id="ed-preview" width="960" height="960"></canvas>
        <p id="ed-caption"></p>
      </div>
    </section>
    <section class="editor-panel">
      <h2>${X(`mapsTitle`)}</h2>
      <div class="editor-list">${a.length?a.map(k).join(``):`<p class="small muted">${X(`empty`)}</p>`}</div>
    </section>`}function k(e){let t=b(e.id);return`<article class="editor-card ${l?.id===e.id?`is-active`:``}" data-map="${t}">
      <div><strong>${b(e.name)}</strong><small>${b(e.size)} · ${m(`maps.climates.${e.climate}.name`)} · #${e.seed}</small></div>
      <div class="row" style="gap:4px">
        <button class="btn btn-sm" data-act="load" data-id="${t}">${X(`load`)}</button>
        <button class="btn btn-sm" data-act="test" data-id="${t}">${X(`test`)}</button>
        <button class="btn btn-sm" data-act="export" data-id="${t}">${X(`export`)}</button>
        <button class="btn btn-sm btn-ghost" data-act="delete" data-id="${t}">${X(`remove`)}</button>
      </div>
    </article>`}async function A(n){if(!await y.mayDiscard())return;let r=f(n);r.value?(t.testMap=r.value,t.startMatch(e(r.value),`skirmish`),w(X(`title`),X(`testStarted`),`success`,`check`,1600)):j(r.errors)}function j(e){let t=v.querySelector(`#ed-import-error`);if(!t)return;t.classList.remove(`hidden`);let n=e.map(e=>{let t=e.detail?` <span class="muted">(${b(e.detail)})</span>`:``;return`<li><code>${b(e.path)}</code> ${b(m(`editor.validation.${e.code}`))}${t}</li>`}).join(``);t.innerHTML=`<strong>${b(m(`editor.validationRejected`,{count:e.length}))}</strong><ul>${n}</ul>`}function M(){let e=v.querySelector(`#ed-import-error`);e&&(e.classList.add(`hidden`),e.innerHTML=``)}function N(){M();let e=T(),t=f(e);if(!t.ok||!t.value){j(t.errors),w(X(`title`),X(`invalid`),`danger`,`skull`,2200);return}let n=[...a.filter(e=>e.id!==t.value.id),t.value];Q(`bfe.customMaps.v1`,n)&&(a=n,l=t.value,p=structuredClone(t.value),D(),w(X(`title`),X(`saved`),`success`,`check`,1500))}function F(){v.querySelector(`#ed-library`)?.addEventListener(`change`,e=>{let t=e.target.value;if(t===``)return;let n=f(_[Number(t)].data);n.value?(l=null,p=structuredClone(n.value),d.some(e=>e.id===p.id)&&(p.id=Z(`map`)),D()):j(n.errors)}),v.querySelector(`#ed-back`)?.addEventListener(`click`,async()=>{await y.mayDiscard()&&(h.click(),t.navigate(`menu`))}),v.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{c===`maps`?T():y.capture(),c=e.dataset.tab,D()})),v.querySelector(`#ed-generate`)?.addEventListener(`click`,()=>{let e=T();e.seed=Math.floor(Math.random()*99999999)+1;let t=v.querySelector(`#ed-seed`);t&&(t.value=String(e.seed)),E?.()}),c===`maps`&&v.querySelector(`#ed-scenario`)?.addEventListener(`click`,()=>K(v,T())),v.querySelector(`#ed-save`)?.addEventListener(`click`,N),v.querySelector(`#ed-test`)?.addEventListener(`click`,()=>A(T())),v.querySelector(`#ed-export`)?.addEventListener(`click`,()=>{let e=T(),t=f(e);t.value?ne(`${e.name}.bfe-map.json`,t.value):j(t.errors)}),v.querySelector(`#ed-import`)?.addEventListener(`change`,async e=>{let t=e.target,n=t.files?.[0];if(n){M();try{let e=f(await re(n));if(!e.ok||!e.value){j(e.errors),w(X(`title`),X(`invalid`),`danger`,`skull`,2200);return}let t=e.value;t.id=Z(`map`),t.name=`${t.name.slice(0,100)} (Import)`;let r=[...a,t];if(!Q(`bfe.customMaps.v1`,r))return;a=r,l=t,p=structuredClone(t),D(),w(X(`title`),X(`imported`),`success`,`check`,1600)}catch{j([{path:`root`,code:`root`}]),w(X(`title`),X(`invalid`),`danger`,`skull`,2200)}finally{t.value=``}}}),v.querySelectorAll(`[data-act]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.id??``,n=e.dataset.act;if(n===`load`||n===`test`||n===`export`){let e=a.find(e=>e.id===t);if(!e)return;n===`test`?A(e):n===`export`?ne(`${e.name}.bfe-map.json`,e):(l=e,p=structuredClone(e),D())}else if(n===`delete`){if(y.usesMap(t)){w(m(`menu.editor`),m(`storyEditor.mapInUse`),`info`,`campaign`,3500);return}let e=a.filter(e=>e.id!==t);if(!Q(`bfe.customMaps.v1`,e))return;a=e,l?.id===t&&(l=a[0]??null,p=l?structuredClone(l):ie()),D()}})),v.querySelector(`#ed-new-map`)?.addEventListener(`click`,()=>{l=null,p=ie(),D()})}return D(),()=>{E?.dispose(),v.remove()}}export{ae as mountEditor};
const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./worldEditor-58e-usZC.js","./three.core-pPyCTTZr.js","./mapgen-D0MXCFco.js","./index-H7LShPMR.js","./types-Cpkhql5d.js","./formation-TTxE8fP6.js","./buildingGrade-D7jAiPDS.js","./factions-DjhXzT2N.js","./index-CMXLyHGg.css","./worldEditor-DIMCOUXx.css"])))=>i.map(i=>d[i]);
import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,p as c,r as l,s as u,t as d,u as f}from"./atlasMaps-B6MuolJO.js";import{G as p,K as m,b as h,g,i as _,y as v,z as y}from"./mapgen-D0MXCFco.js";import{Cr as b,E as x,U as S,V as C,a as w,d as T,f as E,gt as D,m as O,n as k,o as A,t as j,vt as M,wr as N,x as P,yt as F}from"./index-H7LShPMR.js";import{i as I,r as L,u as R}from"./factions-DjhXzT2N.js";import{t as ee}from"./pathfinding-Cwx7rVaX.js";import{n as te}from"./minimap-BgCeNU5v.js";var z={road:`#d9b685`,ford:`#84dbd4`,water:`#4eaccc`,land:`#b3be74`,raise:`#dbc9ac`,lower:`#978c88`,pirate:`#c73746`,mob:`#ee903e`,civilian:`#67d8bf`,forest:`#669253`,house:`#d67849`,camp:`#c24131`,start:`#ffdc68`,clear:`#97826a`};function B(){return`<div class="atlas-tools">
    <div class="atlas-brushes">${v.filter(e=>e!==`pirate`).map(e=>`<button type="button" data-brush="${e}" style="--ink:${z[e]}">${N(`maps.`+e)}</button>`).join(``)}</div>
    <div class="atlas-people">
      <select id="ed-mob" aria-label="${N(`maps.mob`)}">${D.map(e=>`<option value="${e}">${N(`units.`+e+`.name`)}</option>`).join(``)}</select>
      <select id="ed-civilian" aria-label="${N(`maps.civilian`)}">${F.map(e=>`<option value="${e.id}">${N(I.get(e.faction).nameKey)}</option>`).join(``)}</select>
    </div>
    <label class="atlas-outfit">${N(`maps.outfit`)}<select id="ed-outfit">
      <option value="">${N(`maps.mixed`)}</option>
      ${M.map(e=>`<option value="_${e}">${N(`maps.`+e)}</option>`).join(``)}
    </select></label>
    <div class="atlas-brushes atlas-pirates"><button type="button" data-brush="pirate" style="--ink:${z.pirate}">${N(`maps.pirate`)}</button></div>
    <div class="atlas-people">
      <select id="ed-pirate" aria-label="${N(`maps.pirate`)}">${p.map(e=>`<option value="${e}">${N(`maps.`+e)}</option>`).join(``)}</select>
      <select id="ed-crew" aria-label="${N(`maps.crew`)}"></select>
    </div>
    <div class="atlas-strip">
      <label>${N(`maps.brush`)} <output>2</output><input type="range" min="0" max="10" value="2" id="ed-radius"></label>
      <label>${N(`maps.start`)} <select id="ed-slot"></select></label>
      <button id="ed-undo">↶ ${N(`maps.undo`)}</button><button id="ed-redo">↷ ${N(`maps.redo`)}</button>
    </div>
    <div class="atlas-info"><span id="ed-hint" role="status">${N(`maps.paint`)}</span><span id="ed-coord"></span></div>
  </div>`}function V(e,t){let n=t=>e.querySelector(t),r=n(`#ed-preview`),i=r.getContext(`2d`),a=n(`#ed-radius`),o=n(`#ed-slot`),s=n(`#ed-hint`),c=n(`#ed-undo`),l=n(`#ed-redo`),u=n(`#ed-outfit`);u.onchange=()=>{C=`civilian`,G()};let d=n(`#ed-crew`);d.onchange=()=>{C=`pirate`,G()};let f=[`start`,`camp`,`house`,`mob`,`civilian`,`pirate`];for(let e of[`mob`,`civilian`,`pirate`])n(`#ed-`+e).onchange=()=>{C=e,G()};let p=n(`#ed-town`),v=[],x=[],S=b().startsWith(`de`),C=`road`,E,D=-1,O=t(),k=w(O.size).tiles,j=()=>_({...O,strokes:void 0,scenery:void 0,size:k,factions:[O.faction,O.opponent]}),P=j();function F(e){let t=structuredClone(P);return h(t,e),t}let I=F(O.strokes??[]),L={...I,terrain:I.terrain.slice()},R=y(L,O.scenery),B=()=>({strokes:O.strokes??=[],pieces:O.scenery??=[]});function V(e){e.strokes!==O.strokes&&(I=F(e.strokes)),O.strokes=e.strokes,O.scenery=e.pieces,H()}function H(){L={...I,terrain:I.terrain.slice()},R=y(L,O.scenery),K()}function U(e){v.push(B()),v.length>120&&v.shift(),x.length=0,V(e)}function W(e){let t=B(),n=e?v.pop():x.pop();n?((e?x:v).push(t),V(n)):e&&t.strokes.length&&t.strokes.at(-1)?.kind!==`coast`&&(x.push(t),V({...t,strokes:t.strokes.slice(0,-1)}))}function G(){c.disabled=!v.length&&(!O.strokes?.length||O.strokes.at(-1)?.kind===`coast`),l.disabled=!x.length,a.disabled=f.includes(C),p.disabled=g(O.climate);let t=O.strokes?.[0]?.kind===`coast`;if(n(`#ed-blank`).disabled=t,p.disabled&&(p.value=``,delete O.town),d.options.length!==O.players+1){let e=Number(d.value);d.replaceChildren(...Array.from({length:O.players},(e,t)=>new Option(N(`maps.crew`)+` `+(t+1),String(t))),new Option(N(`maps.independent`),`-1`)),e<O.players&&(d.value=String(e))}o.options.length!==O.players&&(o.innerHTML=Array.from({length:O.players},(e,t)=>`<option value="${t}">${t+1}</option>`).join(``)),e.querySelectorAll(`[data-brush]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.brush===C))),s.textContent=N(`maps.`+(C===`ford`?`fordHint`:C===`house`&&!L.town&&!O.climate.endsWith(`_city`)?`chooseTown`:`paint`)),(C===`mob`||C===`civilian`)&&(s.textContent=N(`maps.`+C+`Hint`)),C===`pirate`&&(s.textContent=N(`maps.`+n(`#ed-pirate`).value+`Desc`)),R.size&&(s.textContent=R.size+(S?` Objekte in 3D prüfen`:` objects need attention in 3D`)),n(`#ed-caption`).textContent=k+` × `+k+`   ·   `+N(`maps.climates.`+O.climate+`.name`)+`   ·   #`+O.seed}function K(){let t=r.width/k,a=L.spawns[0],o=new ee(L).reachableLand([[a.tx,a.tz]]),s=L.spawns.map((e,t)=>o[e.tz*k+e.tx]?0:t+1).filter(Boolean),c=e.querySelector(`.atlas-route`);c||(c=document.createElement(`span`),c.className=`atlas-route`,n(`#ed-caption`).after(c)),c.textContent=s.length?N(`maps.isolated`)+` `+s.join(`, `):`✓ `+N(`maps.connected`),c.classList.toggle(`isolated`,s.length>0),i.drawImage(te(L,!1),0,0,r.width,r.height),i.fillStyle=`#f05645`;for(let e of R.keys()){let n=O.scenery[e];i.fillRect(n.x*t/2-4,n.z*t/2-4,8,8)}for(let e of L.creepCamps){let n=(e.tx+.5)*t,r=(e.tz+.5)*t;i.fillStyle=`#b33524`,i.strokeStyle=`#ffe0a2`,i.lineWidth=2,i.beginPath(),i.moveTo(n,r-10),i.lineTo(n-9,r+7),i.lineTo(n+9,r+7),i.closePath(),i.fill(),i.stroke()}for(let{tile:e,kind:n,unitId:r,slot:a}of L.inhabitants??[]){let o=(e%k+.5)*t,s=(Math.floor(e/k)+.5)*t;if(i.fillStyle=z[n],i.strokeStyle=`#291a12`,i.lineWidth=2,i.beginPath(),n===`pirate`){let e=m(r);if(i.strokeStyle=a!==void 0&&a>=0?A[a].dark:`#201715`,e){let n=Math.max(15,(2*e+1)*t);i.rect(o-n/2,s-n/2,n,n)}else i.arc(o,s,8,0,Math.PI*2);i.fill(),i.stroke(),i.fillStyle=`#fff0cb`,i.font=`bold 13px Georgia`,i.textAlign=`center`,i.fillText(a===void 0||a<0?`×`:String(a+1),o,s+4)}else n===`civilian`?i.arc(o,s,7,0,Math.PI*2):(i.moveTo(o,s-9),i.lineTo(o+8,s),i.lineTo(o,s+9),i.lineTo(o-8,s),i.closePath()),i.fill(),i.stroke()}L.spawns.forEach(({tx:e,tz:n},r)=>{let a=(e+.5)*t,o=(n+.5)*t;i.beginPath(),i.arc(a,o,17,0,2*Math.PI),i.fillStyle=A[r].dark,i.fill(),i.strokeStyle=`#ffe6aa`,i.lineWidth=3,i.stroke(),i.font=`bold 22px Georgia`,i.textAlign=`center`,i.fillStyle=`white`,i.fillText(String(r+1),a,o+7)}),G()}for(let t of e.querySelectorAll(`[data-brush]`))t.onclick=()=>{C=t.dataset.brush,G()};o.onchange=()=>{C=`start`,G()},a.oninput=()=>{n(`output`).textContent=a.value},c.onclick=()=>W(!0),l.onclick=()=>W(!1);let q=n(`#ed-3d`),J,Y=!1;q.onclick=async()=>{if(!q.disabled){q.disabled=!0,q.setAttribute(`aria-busy`,`true`),t();try{let{openWorldEditor:e}=await T(async()=>{let{openWorldEditor:e}=await import(`./worldEditor-58e-usZC.js`);return{openWorldEditor:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9]),import.meta.url);if(Y)return;J=e({title:O.name,de:S,canvas:r,frame:B,terrain:F,edit:U,step:W,ground:()=>I,rejected:()=>R,history:()=>[!c.disabled,!l.disabled],save:()=>n(`#ed-save`).click()})}catch(e){console.warn(`3D editor`,e),s.textContent=S?`3D-Ansicht konnte nicht geladen werden. WebGL prüfen.`:`Cannot open the 3D view. Check WebGL.`}finally{q.disabled=!1,q.removeAttribute(`aria-busy`)}}};function X(){O=t();let e=w(O.size).tiles;(e!==k||O.strokes?.some(e=>e.slot!==void 0&&e.slot>=O.players))&&(O.strokes=(O.strokes??[]).filter(e=>e.slot===void 0||e.slot<O.players).map(t=>({...t,points:t.points.map(t=>Math.floor((Math.floor(t/k)+.5)*e/k)*e+Math.floor((t%k+.5)*e/k))}))),k!==e&&O.scenery&&(O.scenery=O.scenery.map(t=>({...t,x:t.x*e/k,z:t.z*e/k}))),k=e,v.length=x.length=0,P=j(),I=F(O.strokes??[]),H()}for(let e of[`size`,`climate`,`town`,`seed`,`archetype`,`players`,`blank`])n(`#ed-`+e).onchange=X;let Z=e=>{let t=r.getBoundingClientRect(),i=(e,t)=>Math.max(0,Math.min(k-1,Math.floor(e*k/t))),a=i(e.clientX-t.left,t.width),o=i(e.clientY-t.top,t.height),s=L.inhabitants?.find(e=>e.tile===o*k+a),c=s?.kind===`civilian`&&M.find(e=>s.unitId.endsWith(`_`+e)),l=c?s.unitId.slice(0,-c.length-1):s?.unitId,u=s?n(`#ed-`+s.kind).querySelector(`option[value="`+l+`"]`)?.text:``;return n(`#ed-coord`).textContent=(u?u+(c?` · `+N(`maps.`+c):``)+` · `:``)+a+` / `+o,o*k+a};function Q(e){let t=Z(e);if(!E||D===t||D!==-1&&f.includes(E.kind))return;D<0&&(D=t);let n=t%k-D%k,a=Math.floor(t/k)-Math.floor(D/k),o=Math.max(1,Math.abs(n),Math.abs(a)),s=r.width/k;i.fillStyle=z[E.kind];for(let e=1;e<=o;e++){let t=Math.round(D%k+n*e/o),r=Math.round(Math.floor(D/k)+a*e/o);E.points.push(r*k+t),i.beginPath(),i.arc((t+.5)*s,(r+.5)*s,(E.radius+.5)*s,0,Math.PI*2),i.fill()}D=t}r.oncontextmenu=e=>e.preventDefault(),r.onpointerdown=e=>{if(!e.isPrimary||E||e.button===1)return;let t=e.button===2?`clear`:C;(t!==`house`||L.town||O.climate.endsWith(`_city`))&&(r.ownerDocument.defaultView&&e.isTrusted&&r.setPointerCapture(e.pointerId),E={kind:t,radius:f.includes(t)?0:Number(a.value),points:[]},t===`pirate`&&(E.slot=Number(d.value)),(t===`pirate`||t===`mob`||t===`civilian`)&&(E.unitId=n(`#ed-`+t).value+(t===`civilian`?u.value:``)),t===`start`&&(E.slot=Number(o.value)),D=-1,Q(e))},r.onpointermove=e=>{e.isPrimary&&Q(e)},r.onpointercancel=()=>{E=void 0,K()};function ne(e,t){let n=m(t);for(let t=-n;t<=n;t++)for(let r=-n;r<=n;r++)if(L.terrain[e+t*k+r]>=5)return!0;return!1}return r.onpointerup=e=>{if(!E||!e.isPrimary)return;Q(e);let t=E;E=void 0;let n=I,r=F([...O.strokes??[],t]),i=t.points[0];if(t.unitId&&((n.inhabitants?.length??0)===(r.inhabitants?.length??0)||ne(i,t.unitId))||t.kind===`camp`&&n.creepCamps.length===r.creepCamps.length||t.kind===`start`&&r.spawns[t.slot].tz*k+r.spawns[t.slot].tx!==i||t.kind===`house`&&n.terrain[i]===r.terrain[i]){K(),s.textContent=N(`maps.space`);return}let a=B(),o=a.pieces;if(t.kind===`clear`){let e=new Set;for(let n of t.points)for(let r=-t.radius;r<=t.radius;r++)for(let i=-t.radius;i<=t.radius;i++)n%k+r>=0&&n%k+r<k&&r*r+i*i<=t.radius**2&&e.add(n+r+k*i);o=o.filter(t=>!e.has(Math.floor(t.x/2)+k*Math.floor(t.z/2)))}U({strokes:[...a.strokes,t],pieces:o})},K(),Object.assign(X,{dispose(){Y=!0,J?.()}})}var H=e=>N(`scenarioEditor.`+e),U=[`castleLimit`,`opening`,`openingTarget`,`location`,`images`],W=e=>Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4,G=(e,t)=>[e,t].map(e=>(e*100).toFixed(1)+`%`).join(`  ·  `);function K(e,t){let n=(e.images??t?.images)?.length??0;return[H(`castle`+(e.castleLimit??t?.castleLimit??3)),H(e.opening??t?.opening??`none`),e.location??t?.location?H(`marked`):``,n?N(`scenarioEditor.count`,{count:n}):``].filter(Boolean).join(`  ·  `)}function q(e,t){return`<button type="button" class="scenario-link" id="ed-scenario" aria-haspopup="dialog">
    ${S(`map`,22)}<span><strong>${H(`title`)}</strong><small>${K(e,t)}</small></span>${S(`arrow`,16)}
  </button>`}function J(e,t,n){function r(e,t){n({x:W(e),y:W(t)})}e.onclick=n=>{if(!n.detail&&!n.clientX&&!n.clientY){let e=t();r(e?.x??.5,e?.y??.5);return}let i=e.getBoundingClientRect();r((n.clientX-i.left)/i.width,(n.clientY-i.top)/i.height)},e.onkeydown=n=>{let i=Number(n.key===`ArrowRight`)-Number(n.key===`ArrowLeft`),a=Number(n.key===`ArrowDown`)-Number(n.key===`ArrowUp`);if(i||a){n.preventDefault();let o=t()??{x:.5,y:.5},s=n.shiftKey?.02:.002;r(o.x+i*s,o.y+a*s),e.querySelector(`.scenario-pin`)?.scrollIntoView({block:`nearest`,inline:`nearest`})}}}function Y(e,t){let n=e.querySelector(`.scenario-pin`);n.hidden=!t,t&&(n.style.left=t.x*100+`%`,n.style.top=t.y*100+`%`)}function X(e,t,n,i){let a=n??t,o=n?t:{},s={castleLimit:a.castleLimit,opening:a.opening,images:a.images?.slice(),location:a.location,openingTarget:a.openingTarget},l=e=>n?`<option value="">${H(`inherit`)} · ${H(e)}</option>`:``,u=e=>`<button type="button" class="btn btn-sm btn-ghost" data-reset="${e}">${H(n?`inherit`:`clear`)}</button>`,d=document.createElement(`dialog`);d.className=`scenario-dialog`,d.setAttribute(`aria-labelledby`,`scenario-title`),d.innerHTML=`
    <header class="panel-head">
      ${S(`campaign`,20)} <h2 id="scenario-title">${H(`title`)}</h2>
      <span>${O(n?.title||t.name)}</span>
      <button class="icon-btn" id="ed-scenario-close" aria-label="${N(`common.close`)}">${S(`close`,16)}</button>
    </header>
    <div class="scenario-body">
      <section class="scenario-world">
        <div class="scenario-line">
          <h3>${H(`atlas`)}</h3>
          <div class="scenario-zoom">
            <button type="button" class="icon-btn" data-zoom="-1" aria-label="${H(`out`)}">${S(`minus`,14)}</button>
            <output id="ed-atlas-scale">1×</output>
            <button type="button" class="icon-btn" data-zoom="1" aria-label="${H(`in`)}">${S(`plus`,14)}</button>
          </div>
        </div>
        <div class="scenario-window">
          <button type="button" class="scenario-picker" id="ed-atlas" aria-label="${H(`place`)}">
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
          <label>${H(`build`)}
            <select class="select" id="ed-castle-limit">
              ${l(`castle`+(t.castleLimit??3))}
              ${[3,1,0].map(e=>`<option value="${e}">${H(`castle`+e)}</option>`).join(``)}
            </select>
          </label>
          <label>${H(`opening`)}
            <select class="select" id="ed-opening">
              ${l(t.opening??`none`)}
              ${[`none`,`arrival`,`march`].map(e=>`<option value="${e}">${H(e)}</option>`).join(``)}
            </select>
          </label>
        </div>
        <p id="ed-rule-hint"></p>
        <h3>${H(`destination`)}</h3>
        <div class="scenario-destination">
          <button type="button" class="scenario-picker" id="ed-destination" aria-label="${H(`target`)}">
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
          <h3>${H(`images`)}</h3>
          <span id="ed-image-summary"></span>
          ${n?`<button type="button" class="btn btn-sm btn-ghost" id="ed-clear-gallery">${H(`clear`)}</button>`:``}
          ${u(`images`)}
        </div>
        <div class="scenario-choices">
          ${c.map(({id:e,src:t,labelKey:n})=>`<button type="button" data-illustration="${e}" aria-pressed="false">
              <img src="${t}" alt="" draggable="false">
              <span>${N(n)}</span>
              <b></b>
            </button>`).join(``)}
        </div>
      </section>
    </div>
    <footer>
      <p>${H(n?`chapterHint`:`mapHint`)}</p>
      <button class="btn btn-ghost" id="ed-scenario-cancel">${N(`common.cancel`)}</button>
      <button class="btn btn-primary" id="ed-scenario-apply">${N(`common.apply`)}</button>
    </footer>`,e.append(d);let f=e=>d.querySelector(e),p=f(`#ed-atlas`),m=f(`#ed-destination`),h=f(`#ed-castle-limit`),g=f(`#ed-opening`),v=Array.from(d.querySelectorAll(`[data-illustration]`)),y=()=>s.location??o.location,b=()=>{let e=s.openingTarget??o.openingTarget;if(e)return{x:e.x,y:e.z}},x=()=>s.images??o.images??[];h.value=String(s.castleLimit??(n?``:3)),g.value=s.opening??(n?``:`none`);function C(e,t,n){return e?(t?H(`inherit`)+` · `:``)+G(e.x,e.y):H(n)}function T(){let e=s.castleLimit??o.castleLimit??3,t=s.opening??o.opening??`none`,r=y(),i=b();Y(p,r),Y(m,t===`none`?void 0:i),f(`#ed-atlas-coord`).textContent=C(r,!s.location,`place`),f(`[data-reset='location']`).toggleAttribute(`disabled`,!s.location),f(`#ed-rule-hint`).textContent=H(`rule`+e),f(`#ed-action-hint`).textContent=H(t+`Hint`)+(t===`none`?``:` `+H(`target`)),m.disabled=t===`none`,f(`#ed-target-coord`).textContent=m.disabled?``:C(i,!s.openingTarget,`spawn`),f(`[data-reset='target']`).toggleAttribute(`disabled`,!s.openingTarget||m.disabled);let a=x();f(`[data-reset='images']`).toggleAttribute(`disabled`,n?s.images===void 0:a.length===0),n&&f(`#ed-clear-gallery`).toggleAttribute(`disabled`,s.images?.length===0);for(let e of v){let t=a.indexOf(e.dataset.illustration);e.setAttribute(`aria-pressed`,String(t>=0)),e.querySelector(`b`).textContent=t>=0?String(t+1):``}f(`#ed-image-summary`).textContent=(n&&s.images===void 0?H(`inherit`)+` · `:``)+H(`order`)}J(p,y,e=>{s.location=e,T()}),J(m,b,e=>{s.openingTarget={x:e.x,z:e.y},T()});let E=f(`.scenario-window`),D=1;for(let e of d.querySelectorAll(`[data-zoom]`))e.disabled=e.dataset.zoom===`-1`,e.onclick=()=>{let t=y()??{x:(E.scrollLeft+E.clientWidth/2)/p.clientWidth,y:(E.scrollTop+E.clientHeight/2)/p.clientHeight};D=Math.min(4,Math.max(1,D+Number(e.dataset.zoom))),p.style.width=D*100+`%`,f(`#ed-atlas-scale`).textContent=D+`×`,f(`[data-zoom='-1']`).toggleAttribute(`disabled`,D===1),f(`[data-zoom='1']`).toggleAttribute(`disabled`,D===4),E.scrollLeft=t.x*p.clientWidth-E.clientWidth/2,E.scrollTop=t.y*p.clientHeight-E.clientHeight/2};let k,A=!1;p.onpointerdown=e=>{A=!1,D!==1&&e.pointerType===`mouse`&&e.button===0&&(p.setPointerCapture(e.pointerId),k={x:e.clientX,y:e.clientY,left:E.scrollLeft,top:E.scrollTop})},p.onpointermove=e=>{if(!k)return;let t=k.x-e.clientX,n=k.y-e.clientY;!A&&Math.abs(t)+Math.abs(n)<5||(A=!0,E.scrollLeft=k.left+t,E.scrollTop=k.top+n)},p.onlostpointercapture=()=>{k=void 0},p.addEventListener(`click`,e=>{A&&e.detail&&e.stopImmediatePropagation(),A=!1},!0),h.onchange=()=>{s.castleLimit=h.value===``?void 0:Number(h.value),T()},g.onchange=()=>{s.opening=g.value||void 0,T()};for(let e of v)e.onclick=()=>{let t=e.dataset.illustration,n=x();s.images=n.includes(t)?n.filter(e=>e!==t):[...n,t],T()};f(`[data-reset='location']`).onclick=()=>{delete s.location,T()},f(`[data-reset='target']`).onclick=()=>{delete s.openingTarget,T()},f(`[data-reset='images']`).onclick=()=>{n?delete s.images:s.images=[],T()},n&&(f(`#ed-clear-gallery`).onclick=()=>{s.images=[],T()}),f(`#ed-scenario-apply`).onclick=()=>{for(let e of U)delete a[e];for(let e of U)s[e]===void 0&&delete s[e];Object.assign(a,s),e.querySelector(`#ed-scenario small`).textContent=K(a,o),d.close(),i?.()},f(`#ed-scenario-close`).onclick=f(`#ed-scenario-cancel`).onclick=()=>d.close(),d.onclose=()=>d.remove(),T(),d.showModal();let j=f(`canvas`).getContext(`2d`),M=e.querySelector(`#ed-preview`);M?j.drawImage(M,0,0,512,512):requestAnimationFrame(()=>{if(!d.open)return;let e=_({...t,size:w(t.size).tiles,factions:[t.faction,n?.opponent??t.opponent]});j.drawImage(te(e,!1),0,0,512,512),e.spawns.forEach(({tx:t,tz:n},r)=>{let i=(t+.5)*512/e.size,a=(n+.5)*512/e.size;j.beginPath(),j.arc(i,a,15,0,Math.PI*2),j.fillStyle=r?`#8c3323`:`#1d4e79`,j.fill(),j.strokeStyle=`#ffe49a`,j.lineWidth=2,j.stroke(),j.font=`bold 20px Georgia`,j.textAlign=`center`,j.fillStyle=`white`,j.fillText(String(r+1),i,a+7)})})}var Z=e=>N(`storyEditor.`+e),Q=(e,t,n)=>`<option value="${O(e)}" ${e===n?`selected`:``}>${O(t)}</option>`;function ne(e,r,s){let{shell:c,newId:u,redraw:f}=e;function p(){return{schema:1,id:u(`camp`),name:``,description:``,missions:[],createdAt:new Date().toISOString()}}let m=structuredClone(s?.campaign??r[0]??p()),h=s?.maps??[],g=!!s,_=()=>{let t=e.maps();return[...t,...h,...d.filter(e=>!t.some(t=>t.id===e.id))]};function v(){let e=_()[0];return{id:u(`mission`),title:``,description:``,mapId:e?.id??``,opponent:e?.opponent??`mokger`,difficulty:`medium`}}let y=m.missions[0]??v(),b=()=>m.missions.indexOf(y),x=e=>c.querySelector(`#ed-`+e),w=(e,t=!1)=>P(N(`menu.editor`),Z(e),t?`danger`:`success`,t?`info`:`check`,t?3500:1600),T=async()=>!g||E(Z(`unsaved`),Z(`discardHint`),Z(`discard`));function D(e){m=structuredClone(e),h=[],y=m.missions[0]??v(),g=!1,f()}function k(){!g&&!m.missions.length&&(y=v());let e=_(),t=y,n=e.find(e=>e.id===t.mapId),i=b(),a=r.some(e=>e.id===m.id);return`<section class="story-desk">
      <div class="story-tools editor-panel">
        <select id="ed-camp-selector" aria-label="${Z(`campaigns`)}">
          ${a?``:Q(m.id,m.name||N(`editor.newCampaign`),m.id)}
          ${r.map(e=>Q(e.id,e.name,m.id)).join(``)}
        </select>
        <button class="btn btn-ghost" id="ed-new-camp">${S(`plus`,14)} ${N(`editor.newCampaign`)}</button>
        <label class="btn btn-ghost" tabindex="0">${Z(`import`)}<input id="ed-import-camp" type="file" accept=".json,application/json" hidden></label>
        <button class="btn btn-ghost" id="ed-export-camp">${Z(`export`)}</button>
        <button class="icon-btn" id="ed-delete-camp" aria-label="${Z(`deleteCampaign`)}" title="${Z(`deleteCampaign`)}" ${a?``:`disabled`}>${S(`trash`,16)}</button>
        <button class="btn btn-primary" id="ed-save-camp">${S(`check`,15)} ${Z(`save`)}</button>
      </div>
      <div id="ed-import-error" class="editor-import-error hidden" role="alert"></div>
      <aside class="editor-panel story-rail">
        <h2>${S(`campaign`,20)} ${Z(`campaign`)}</h2>
        <div class="editor-form">
          <label>${Z(`title`)}<input id="ed-camp-name" value="${O(m.name)}" maxlength="120" placeholder="${Z(`untitled`)}"></label>
          <label>${Z(`synopsis`)}<textarea id="ed-camp-desc" rows="3" maxlength="240">${O(m.description)}</textarea></label>
        </div>
        <div class="story-order"><b>${Z(`chapters`)} · ${m.missions.length}</b><span id="ed-unsaved" role="status">${g?Z(`unsaved`):a?Z(`saved`):``}</span></div>
        <ol>${m.missions.map((t,n)=>{let r=e.find(e=>e.id===t.mapId),a=(e,n,r=!1)=>`<button data-order="${e}" aria-label="${O(Z(e)+` · `+t.title)}" title="${Z(e)}" ${r?`disabled`:``}>${n}</button>`;return`<li class="story-row ${n===i?`is-current`:``}" data-index="${n}">
        <button data-order="edit" aria-current="${n===i?`step`:`false`}">
          <span>${String(n+1).padStart(2,`0`)}</span>
          <span><strong>${O(t.title)}</strong><small>${O(r?.name??N(`campaignHub.mapMissing`))}</small></span>
        </button>
        ${a(`up`,`↑`,n===0)}${a(`down`,`↓`,n===m.missions.length-1)}${a(`remove`,S(`trash`,15))}
      </li>`}).join(``)}</ol>
        ${m.missions.length?``:`<p class="small muted">${Z(`first`)}</p>`}
        ${i<0?``:`<button class="btn btn-ghost" id="ed-new-mission">${S(`plus`,14)} ${Z(`add`)}</button>`}
      </aside>
      <div class="editor-panel story-chapter">
        <div class="story-heading">${n?C(n.faction,36):``}
          <div><p class="eyebrow">${(e=>N(`storyEditor.chapter`,{number:e}))(i<0?m.missions.length+1:i+1)}</p>
          <h2>${N(n?`factions.`+n.faction+`.name`:`campaignHub.mapMissing`)}</h2></div>
          <button class="btn" id="ed-add-mission">${i<0?S(`plus`,14)+Z(`add`):S(`check`,14)+Z(`update`)}</button>
        </div>
        <div class="editor-form">
          <label class="story-span">${Z(`missionTitle`)}<input id="ed-mission-title" maxlength="120" value="${O(t.title)}"></label>
          <label>${N(`common.map`)}<select id="ed-mission-map">${n?``:Q(``,N(`campaignHub.mapMissing`),``)}${e.map(e=>Q(e.id,e.name,t.mapId)).join(``)}</select></label>
          <label>${Z(`opponent`)}<select id="ed-mission-opponent">${L.map(e=>Q(e.id,N(e.nameKey),t.opponent)).join(``)}</select></label>
          <label>${N(`common.difficulty`)}<select id="ed-mission-diff">${l.map(e=>Q(e,N(`difficulty.`+e),t.difficulty)).join(``)}</select></label>
          <label>${Z(`hero`)}<select id="ed-hero"><option value="">${Z(`none`)}</option>
            ${n?R(n.faction).filter(e=>e.isHero).map(e=>Q(e.id,N(e.nameKey),t.hero?.unitId??``)).join(``):``}</select></label>
          <label>${Z(`heroName`)}<input id="ed-hero-name" value="${O(t.hero?.name??``)}" maxlength="60" ${t.hero?``:`disabled`}></label>
          <label>${Z(`level`)}<input id="ed-hero-level" type="number" required min="1" max="10" value="${t.hero?.level??1}" ${t.hero?``:`disabled`}></label>
          ${n?q(t,n):``}
          <div class="story-texts story-span">
            <label>${Z(`briefing`)}<textarea rows="5" id="ed-mission-desc" maxlength="4000" placeholder="${O(n?.briefing??``)}">${O(t.description)}</textarea></label>
            <label>${Z(`outro`)}<textarea rows="5" id="ed-mission-outro" maxlength="4000">${O(t.outro??``)}</textarea></label>
          </div>
          ${n?.briefing||n?.voice?`<p class="story-span small muted">${N(`scenarioEditor.narration`)}</p>`:``}
          <details class="story-span" ${t.voice||t.outroVoice?`open`:``}>
            <summary>${S(`sound`,16)} ${Z(`audio`)}</summary>
            <p class="small muted">${Z(`audioHint`)}</p>
            <div class="story-texts">
              <label>${Z(`briefing`)}<input id="ed-voice" value="${O(t.voice??``)}" maxlength="200" placeholder="chapter-1/intro.mp3"></label>
              <label>${Z(`outro`)}<input id="ed-outro-voice" value="${O(t.outroVoice??``)}" maxlength="200" placeholder="chapter-1/victory.ogg"></label>
            </div>
          </details>
        </div>
      </div>
    </section>`}function A(){if(!x(`camp-name`))return;let e=e=>x(e).value;m.name=e(`camp-name`),m.description=e(`camp-desc`),y.title=e(`mission-title`),y.description=e(`mission-desc`),y.mapId=e(`mission-map`)||y.mapId,y.opponent=e(`mission-opponent`),y.difficulty=e(`mission-diff`),y.outro=e(`mission-outro`)||void 0,y.voice=e(`voice`).trim()||void 0,y.outroVoice=e(`outro-voice`).trim()||void 0,y.hero=e(`hero`)?{unitId:e(`hero`),name:e(`hero-name`).trim(),level:Number(e(`hero-level`))}:void 0}function j(t){e.errors(t),c.querySelector(`#ed-import-error`)?.scrollIntoView({block:`nearest`})}function M(t,n=[]){let a=[...e.maps(),...n];try{let e=localStorage.getItem(i);n.length&&localStorage.setItem(i,JSON.stringify(a));try{localStorage.setItem(o,JSON.stringify(t))}catch(t){throw n.length&&(e===null?localStorage.removeItem(i):localStorage.setItem(i,e)),t}}catch{return w(`storage`,!0),!1}return e.updateMaps(a),r=t,!0}let F=()=>y.title.trim()||y.description||y.outro||y.hero||y.voice||y.outroVoice||y.location||y.castleLimit!==void 0||y.opening||y.openingTarget||y.images;function I(e=!1,i=y.id){A();let a=b()<0&&(e||F());if((a||b()>=0)&&!y.title.trim())return w(`missingTitle`,!0),x(`mission-title`).focus(),!1;if(y.hero&&!y.hero.name)return w(`missingName`,!0),x(`hero-name`).focus(),!1;if(y.hero&&!x(`hero-level`).reportValidity())return!1;for(let[e,n]of[[y.voice,`voice`],[y.outroVoice,`outro-voice`]])if(e&&!t(e))return w(`invalidFile`,!0),x(n).closest(`details`).open=!0,x(n).focus(),!1;let o=n({...m,name:m.name.trim()||Z(`untitled`),missions:a?[...m.missions,y]:m.missions},_());if(!o.value)return j(o.errors),!1;let s=o.value;return M([s,...r.filter(e=>e.id!==s.id)],h)?(h=[],m=structuredClone(s),y=m.missions.find(e=>e.id===i)??v(),g=!1,f(),!0):!1}async function ee(t){let n=[...e.maps(),...d],i=a(t,n);if(!i.value){if(j(i.errors),i.errors.every(e=>e.code===`collision`)){let e=c.querySelector(`#ed-import-error`),r=document.createElement(`button`);r.className=`btn btn-sm`,r.id=`ed-import-copy`,r.textContent=Z(`copy`),r.onclick=()=>{let e=structuredClone(t);for(let t of e.maps){if(!n.some(e=>e.id===t.id))continue;let r=t.id;t.id=u(`map`);for(let n of e.missions)n.mapId===r&&(n.mapId=t.id)}ee(e)},e.appendChild(r)}return}if(!await T())return;let{campaign:o,maps:s}=i.value;o.id=u(`camp`),M([o,...r],s)&&(D(o),w(`imported`))}function te(){let t=(e,t)=>x(e)?.addEventListener(`click`,t),n=c.querySelector(`.story-desk`);n.addEventListener(`input`,e=>{e.target.closest(`.editor-form`)&&(g=!0,x(`unsaved`).textContent=Z(`unsaved`),A())}),t(`scenario`,()=>{A();let e=_().find(e=>e.id===y.mapId);e&&X(c,e,y,()=>{g=!0,x(`unsaved`).textContent=Z(`unsaved`)})}),x(`mission-map`).onchange=()=>{g=!0,A();let e=_().find(e=>e.id===y.mapId);e&&(b()<0&&(y.opponent=e.opponent),y.hero&&!R(e.faction).some(e=>e.id===y.hero?.unitId)&&(y.hero=void 0),f())},x(`hero`).onchange=()=>{let e=!!x(`hero`).value;x(`hero-name`).disabled=x(`hero-level`).disabled=!e,e&&!x(`hero-name`).value&&x(`hero-name`).focus(),A()},t(`new-camp`,async()=>{await T()&&D(p())}),t(`save-camp`,()=>{I()}),t(`add-mission`,()=>{I(!0,b()<0?``:y.id)}),t(`new-mission`,()=>{(!g||I())&&(y=v(),f(),x(`mission-title`).focus())}),x(`camp-selector`).onchange=async()=>{let e=r.find(e=>e.id===x(`camp-selector`).value);e&&await T()?D(e):x(`camp-selector`).value=m.id},t(`delete-camp`,async()=>{await E(Z(`deleteCampaign`),N(`storyEditor.deleteHint`,{name:m.name}),Z(`remove`))&&M(r.filter(e=>e.id!==m.id))&&D(r[0]??p())}),n.querySelectorAll(`[data-order]`).forEach(e=>e.onclick=async()=>{let t=Number(e.closest(`[data-index]`).dataset.index),n=e.dataset.order,r=m.missions[t];if(n===`edit`){if(A(),b()<0&&F()&&!I())return;y=m.missions[t],f(),x(`mission-title`).focus()}else if(n!==`remove`||await E(Z(`remove`),N(`storyEditor.removeHint`,{name:r.title}),Z(`remove`))){if(A(),n===`remove`)m.missions.splice(t,1),y===r&&(y=m.missions[t]??m.missions[t-1]??v());else{let e=t+(n===`up`?-1:1);if(!m.missions[e])return;[m.missions[t],m.missions[e]]=[m.missions[e],m.missions[t]]}g=!0,f(),I()}}),t(`export-camp`,()=>{if(!I())return;let t=structuredClone(m),n=_().filter(e=>m.missions.some(t=>t.mapId===e.id)).map(e=>{if(!d.some(t=>t.id===e.id))return e;let n=u(`map`);for(let r of t.missions)r.mapId===e.id&&(r.mapId=n);return{...e,id:n}});e.download(t.name+`.bfe-campaign.json`,{...t,maps:n})});let i=c.querySelector(`#ed-import-camp`);i.parentElement.onkeydown=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),i.click())},i.onchange=async()=>{let t=i.files?.[0];if(t)try{await ee(await e.readJson(t))}catch{j([{path:`root`,code:`root`}])}finally{i.value=``}}}function z(e){return g&&y.mapId===e||[m,...r].some(t=>t.missions.some(t=>t.mapId===e))}return{panel:k,bind:te,capture:A,mayDiscard:T,usesMap:z}}var re={de:{title:`Werkstatt`,name:`Name`,seed:`Seed`,size:`Größe`,climate:`Klima`,archetype:`Gelände`,players:`Spieler`,faction:`Fraktion`,opponent:`Gegner`,preview:`Vorschau`,generate:`Neu generieren`,save:`Karte speichern`,test:`Karte testen`,export:`Exportieren`,import:`Importieren`,load:`Laden`,remove:`Löschen`,empty:`Noch keine gespeicherten Einträge.`,mapsTitle:`Eigene Karten`,saved:`Gespeichert`,imported:`Importiert`,invalid:`Ungültige Datei`,testStarted:`Testkarte gestartet`,small:`Klein`,medium:`Mittel`,large:`Groß`,huge:`Riesig`,temperate:`Gemäßigt`,arid:`Trocken`,desert:`Wüste`,tundra:`Tundra`,deepforest:`Tiefwald`,riverlands:`Flusslande`,archipelago:`Archipel`,inland_sea:`Binnenmeer`,highland:`Hochland`,river:`Flusstal`,lakes:`Kleine Seen`,dryland:`Festland`},en:{title:`Workshop`,name:`Name`,seed:`Seed`,size:`Size`,climate:`Climate`,archetype:`Terrain`,players:`Players`,faction:`Faction`,opponent:`Opponent`,preview:`Preview`,generate:`Regenerate`,save:`Save map`,test:`Test map`,export:`Export`,import:`Import`,load:`Load`,remove:`Delete`,empty:`No saved entries yet.`,mapsTitle:`Custom maps`,saved:`Saved`,imported:`Imported`,invalid:`Invalid file`,testStarted:`Test map started`,small:`Small`,medium:`Medium`,large:`Large`,huge:`Huge`,temperate:`Temperate`,arid:`Arid`,desert:`Desert`,tundra:`Tundra`,deepforest:`Deep forest`,riverlands:`Riverlands`,archipelago:`Archipelago`,inland_sea:`Inland sea`,highland:`Highland`,river:`River valley`,lakes:`Small lakes`,dryland:`Dry land`}};function ie(){return b().startsWith(`de`)?`de`:`en`}function $(e){return re[ie()][e]??re.en[e]??e}function ae(e){return`${e}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`}function oe(e,t){try{return localStorage.setItem(e,JSON.stringify(t)),!0}catch{return P($(`title`),$(`invalid`),`danger`,`skull`,3200),!1}}var se=new URLSearchParams(location.search).has(`studio`);async function ce(e,t){let n=new Blob([JSON.stringify(t,null,2)],{type:`application/json`}),r=window.showSaveFilePicker;if(se&&r)try{let t=await(await r.call(window,{suggestedName:e.replace(/[<>:"/\\|?*]/g,`-`)})).createWritable();await t.write(n),await t.close(),P(N(`maps.studio`),$(`saved`),`success`,`check`,1800);return}catch(e){if(e instanceof DOMException&&e.name===`AbortError`)return}let i=URL.createObjectURL(n),a=document.createElement(`a`);a.href=i,a.download=e.endsWith(`.json`)?e:`${e}.json`,a.click(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function le(e){return new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{try{t(JSON.parse(String(r.result)))}catch(e){n(e)}},r.onerror=()=>n(r.error),r.readAsText(e)})}function ue(){return{schema:1,id:ae(`map`),name:`Neue Karte`,seed:4711,size:`medium`,climate:`temperate`,archetype:`riverlands`,players:2,faction:`lichtleut`,opponent:`mokger`,createdAt:new Date().toISOString()}}function de(t,n){let r=u(),i=s(),a=r.maps,o=r.dropped+i.dropped,c=t.editorTab??`maps`;t.editorTab=void 0;let l=a[0]??null,p=t.testMap??(l?structuredClone(l):ue());t.testMap&&(l=a.find(e=>e.id===t.testMap.id)??null),t.testMap=void 0;let m=d.map(e=>({file:e.name,data:e})),h=document.createElement(`div`);h.className=`editor-shell`,n.appendChild(h);let g=ne({shell:h,maps:()=>a,updateMaps:e=>{a=e},newId:ae,redraw:b,errors:E,readJson:le,download:ce},i.campaigns,t.editorCampaign);t.editorCampaign=void 0;let _=e=>L.map(t=>`<option value="${t.id}" ${t.id===e?`selected`:``}>${O(N(t.nameKey))}</option>`).join(``);function v(){let e=h.querySelector(`#ed-map-name`)?.value;e!==void 0&&(p.name=(e||`Neue Karte`).slice(0,60));let t=h.querySelector(`#ed-map-briefing`),n=h.querySelector(`#ed-map-voice`);t&&(p.briefing=t.value.trim()||void 0),n&&(p.voice=n.value.trim()||void 0);let r=h.querySelector(`#ed-blank`);r&&(p.blank=r.checked);let i=h.querySelector(`#ed-seed`)?.value;i!==void 0&&(p.seed=Number(i));let a=h.querySelector(`#ed-size`)?.value;a&&(p.size=a);let o=h.querySelector(`#ed-climate`)?.value;o&&(p.climate=o);let s=h.querySelector(`#ed-town`);s&&(p.town=s.value||void 0);let c=h.querySelector(`#ed-archetype`)?.value;c&&(p.archetype=c);let l=h.querySelector(`#ed-players`)?.value;l&&(p.players=Number(l));let u=h.querySelector(`#ed-faction`)?.value;u&&(p.faction=u);let d=h.querySelector(`#ed-opponent`)?.value;return d&&(p.opponent=d),p}let y;function b(){y?.dispose(),h.innerHTML=`
      <header class="editor-header">
        <div class="row" style="gap:14px;align-items:center">
          <button class="back-btn" id="ed-back">${S(`back`,16)} ${N(`common.back`)}</button>
          <div>
            <p class="eyebrow">Battle for Eranthir</p>
            <h1>${N(se?`maps.studio`:`menu.editor`)}</h1>
            <p class="small muted" style="margin:0">${N(`storyEditor.subtitle`)}</p>
          </div>
        </div>
        <div class="editor-tabs">
          <button class="editor-tab ${c===`maps`?`is-active`:``}" data-tab="maps">${S(`map`,15)} ${N(`storyEditor.maps`)}</button>
          <button class="editor-tab ${c===`campaigns`?`is-active`:``}" data-tab="campaigns">${S(`campaign`,15)} ${N(`storyEditor.campaigns`)}</button>
        </div>
      </header>
      <main class="editor-body">
        ${o?`<div class="editor-library-warning" role="status">${S(`info`,15)} ${O(N(`editor.droppedRecords`,{count:o}))}</div>`:``}
        ${c===`maps`?C():g.panel()}
      </main>`,M(),c===`campaigns`&&g.bind(),y=c===`maps`?V(h,v):void 0}function C(){let e=p;return`
    <section class="editor-panel map-desk">
      <div class="editor-form">
        ${m.length?`<label class="editor-wide">${se?`Campaign Editor / maps`:$(`load`)}<select id="ed-library"><option value="">— ${$(`load`)} —</option>${m.map((e,t)=>`<option value="${t}">${O(e.file)}</option>`).join(``)}</select></label>`:``}
        <label>${$(`name`)}<input id="ed-map-name" value="${O(e.name)}" maxlength="60"></label>
        <label>${$(`seed`)}<input id="ed-seed" type="number" value="${Number.isFinite(e.seed)?e.seed:``}" min="1" max="99999999"></label>
        <label>${$(`size`)}<select id="ed-size">${[`small`,`medium`,`large`,`huge`].map(t=>`<option value="${t}" ${t===e.size?`selected`:``}>${$(t)}</option>`).join(``)}</select></label>
        <label>${$(`climate`)}<select id="ed-climate">${k.map(({id:t,nameKey:n})=>`<option value="${t}" ${t===e.climate?`selected`:``}>${N(n)}</option>`).join(``)}</select></label>
        <label>${N(`maps.town`)}<select id="ed-town"><option value="">${N(`maps.noTown`)}</option>${_(e.town??``)}</select></label>
        <label>${$(`archetype`)}<select id="ed-archetype">${j.map(({id:t})=>`<option value="${t}" ${t===e.archetype?`selected`:``}>${$(t)}</option>`).join(``)}</select></label>
        <label>${$(`players`)}<select id="ed-players">${[2,3,4,5,6,7,8].map(t=>`<option value="${t}" ${t===e.players?`selected`:``}>${t}</option>`).join(``)}</select></label>
        <label>${$(`faction`)}<select id="ed-faction">${_(e.faction)}</select></label>
        <label>${$(`opponent`)}<select id="ed-opponent">${_(e.opponent)}</select></label>
        <label class="atlas-blank"><input type="checkbox" id="ed-blank" ${e.blank?`checked`:``}>${N(`maps.blank`)}</label>
        ${q(e)}
        <details class="scenario-narration editor-wide">
          <summary>${N(`storyEditor.briefing`)} · ${N(`storyEditor.audio`)}</summary>
          <p>${N(`scenarioEditor.narration`)}</p>
          <label>${N(`storyEditor.briefing`)}
            <textarea class="textarea" id="ed-map-briefing" rows="5" maxlength="4000">${O(e.briefing??``)}</textarea>
          </label>
          <label>${N(`storyEditor.audio`)}
            <input id="ed-map-voice" value="${O(e.voice??``)}" maxlength="200" placeholder="chapter-1/intro.mp3">
          </label>
          <p>${N(`storyEditor.audioHint`)}</p>
        </details>
        ${B()}
        <div class="editor-actions">
          <button class="btn" id="ed-generate">${S(`refresh`,14)} ${$(`generate`)}</button>
          <button class="btn btn-ghost" id="ed-new-map">${S(`plus`,14)} ${N(`editor.newMap`)}</button>
          <button class="btn btn-primary" id="ed-save">${S(`check`,14)} ${$(`save`)}</button>
          <button class="btn" id="ed-test">${S(`skirmish`,14)} ${$(`test`)}</button>
          <button class="btn btn-ghost" id="ed-export">${S(`arrow`,14)} ${se?N(`maps.saveFile`):$(`export`)}</button>
          <label class="btn btn-ghost" style="cursor:pointer">${S(`arrow`,14)} ${$(`import`)}<input id="ed-import" type="file" accept="application/json,.json" hidden></label>
        </div>
        <div class="editor-import-error hidden" id="ed-import-error" role="alert" aria-live="polite"></div>
      </div>
      <div class="editor-preview-wrap">
        <button type="button" class="btn btn-primary" id="ed-3d">${S(`map`,16)} ${ie()===`de`?`3D-Ansicht · Objekte bearbeiten`:`3D view · Edit objects`}</button>
        <canvas id="ed-preview" width="960" height="960"></canvas>
        <p id="ed-caption"></p>
      </div>
    </section>
    <section class="editor-panel">
      <h2>${$(`mapsTitle`)}</h2>
      <div class="editor-list">${a.length?a.map(w).join(``):`<p class="small muted">${$(`empty`)}</p>`}</div>
    </section>`}function w(e){let t=O(e.id);return`<article class="editor-card ${l?.id===e.id?`is-active`:``}" data-map="${t}">
      <div><strong>${O(e.name)}</strong><small>${O(e.size)} · ${N(`maps.climates.${e.climate}.name`)} · #${e.seed}</small></div>
      <div class="row" style="gap:4px">
        <button class="btn btn-sm" data-act="load" data-id="${t}">${$(`load`)}</button>
        <button class="btn btn-sm" data-act="test" data-id="${t}">${$(`test`)}</button>
        <button class="btn btn-sm" data-act="export" data-id="${t}">${$(`export`)}</button>
        <button class="btn btn-sm btn-ghost" data-act="delete" data-id="${t}">${$(`remove`)}</button>
      </div>
    </article>`}async function T(n){if(!await g.mayDiscard())return;let r=f(n);r.value?(t.testMap=r.value,t.startMatch(e(r.value),`skirmish`),P($(`title`),$(`testStarted`),`success`,`check`,1600)):E(r.errors)}function E(e){let t=h.querySelector(`#ed-import-error`);if(!t)return;t.classList.remove(`hidden`);let n=e.map(e=>{let t=e.detail?` <span class="muted">(${O(e.detail)})</span>`:``;return`<li><code>${O(e.path)}</code> ${O(N(`editor.validation.${e.code}`))}${t}</li>`}).join(``);t.innerHTML=`<strong>${O(N(`editor.validationRejected`,{count:e.length}))}</strong><ul>${n}</ul>`}function D(){let e=h.querySelector(`#ed-import-error`);e&&(e.classList.add(`hidden`),e.innerHTML=``)}function A(){D();let e=v(),t=f(e);if(!t.ok||!t.value){E(t.errors),P($(`title`),$(`invalid`),`danger`,`skull`,2200);return}let n=[...a.filter(e=>e.id!==t.value.id),t.value];oe(`bfe.customMaps.v1`,n)&&(a=n,l=t.value,p=structuredClone(t.value),b(),P($(`title`),$(`saved`),`success`,`check`,1500))}function M(){h.querySelector(`#ed-library`)?.addEventListener(`change`,e=>{let t=e.target.value;if(t===``)return;let n=f(m[Number(t)].data);n.value?(l=null,p=structuredClone(n.value),d.some(e=>e.id===p.id)&&(p.id=ae(`map`)),b()):E(n.errors)}),h.querySelector(`#ed-back`)?.addEventListener(`click`,async()=>{await g.mayDiscard()&&(x.click(),t.navigate(`menu`))}),h.querySelectorAll(`[data-tab]`).forEach(e=>e.addEventListener(`click`,()=>{c===`maps`?v():g.capture(),c=e.dataset.tab,b()})),h.querySelector(`#ed-generate`)?.addEventListener(`click`,()=>{let e=v();e.seed=Math.floor(Math.random()*99999999)+1;let t=h.querySelector(`#ed-seed`);t&&(t.value=String(e.seed)),y?.()}),c===`maps`&&h.querySelector(`#ed-scenario`)?.addEventListener(`click`,()=>X(h,v())),h.querySelector(`#ed-save`)?.addEventListener(`click`,A),h.querySelector(`#ed-test`)?.addEventListener(`click`,()=>T(v())),h.querySelector(`#ed-export`)?.addEventListener(`click`,()=>{let e=v(),t=f(e);t.value?ce(`${e.name}.bfe-map.json`,t.value):E(t.errors)}),h.querySelector(`#ed-import`)?.addEventListener(`change`,async e=>{let t=e.target,n=t.files?.[0];if(n){D();try{let e=f(await le(n));if(!e.ok||!e.value){E(e.errors),P($(`title`),$(`invalid`),`danger`,`skull`,2200);return}let t=e.value;t.id=ae(`map`),t.name=`${t.name.slice(0,100)} (Import)`;let r=[...a,t];if(!oe(`bfe.customMaps.v1`,r))return;a=r,l=t,p=structuredClone(t),b(),P($(`title`),$(`imported`),`success`,`check`,1600)}catch{E([{path:`root`,code:`root`}]),P($(`title`),$(`invalid`),`danger`,`skull`,2200)}finally{t.value=``}}}),h.querySelectorAll(`[data-act]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.id??``,n=e.dataset.act;if(n===`load`||n===`test`||n===`export`){let e=a.find(e=>e.id===t);if(!e)return;n===`test`?T(e):n===`export`?ce(`${e.name}.bfe-map.json`,e):(l=e,p=structuredClone(e),b())}else if(n===`delete`){if(g.usesMap(t)){P(N(`menu.editor`),N(`storyEditor.mapInUse`),`info`,`campaign`,3500);return}let e=a.filter(e=>e.id!==t);if(!oe(`bfe.customMaps.v1`,e))return;a=e,l?.id===t&&(l=a[0]??null,p=l?structuredClone(l):ue()),b()}})),h.querySelector(`#ed-new-map`)?.addEventListener(`click`,()=>{l=null,p=ue(),b()})}return b(),()=>{y?.dispose(),h.remove()}}export{de as mountEditor};
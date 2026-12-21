/* empty css              */import{Pr as e,V as t,_ as n,m as r,v as i,z as a}from"./index-CJW_1sRb.js";import{f as o,p as s}from"./atlasMaps-jjMPo1Se.js";import{a as c,i as l,n as u,r as d,t as f}from"./story-Cgm7b51F.js";function p(n,r,a){n.innerHTML=`<div class="atlas-plane"><img src="${o}" draggable="false" alt="${e(`story.atlas`)}"></div>
    <div class="atlas-controls">
      ${[`plus`,`minus`,`map`].map((n,r)=>`<button class="icon-btn" data-zoom="${r}" aria-label="${e(`story.mapControl.`+r)}" title="${e(`story.mapControl.`+r)}">${t(n,16)}</button>`).join(``)}
    </div>`;let s=i(`.atlas-plane`,n),c=i(`img`,s),l=(e,t,n)=>Math.max(t,Math.min(n,e)),u=e=>{let t=r.map(t=>t.location[e]),n=t.length?Math.min(...t):.5,i=t.length?Math.max(...t):.5;return{center:(n+i)*.5,span:i-n}},d=u(`x`),f=u(`y`),p=d.center,m=f.center,h=0,g=1,_=1,v=0,y=0,b=r.map(e=>{let n=document.createElement(`button`);return n.className=`atlas-pin`+(e.won?` won`:``),n.dataset.pin=e.id,n.setAttribute(`aria-label`,e.name),n.title=e.name,n.style.left=e.location.x*100+`%`,n.style.top=e.location.y*100+`%`,n.innerHTML=`<span>${e.won?t(`check`,16):e.ordinal}</span>`,n.onclick=()=>a(e.id),s.append(n),n});function x(){let e=n.clientWidth,t=n.clientHeight;if(!e||!t)return;let i=c.naturalWidth?c.naturalWidth/c.naturalHeight:140/99,a=Math.min(e,t*i);h||=r.length?l(Math.min(e/(.33+d.span),t*i/(.32+f.span))/a,1,3.8):1,g=a*h,_=g/i,v=g<=e?(e-g)/2:l(e/2-p*g,e-g,0),y=_<=t?(t-_)/2:l(t/2-m*_,t-_,0),p=(e/2-v)/g,m=(t/2-y)/_,s.style.width=g+`px`,s.style.height=_+`px`,s.style.transform=`translate3d(${v}px,${y}px,0)`;let o=[];b.forEach((e,t)=>{let n=r[t].location,i=n.x*g,a=n.y*_,s=l(i,23,g-23),c=l(a-22,23,_-23);for(let e=1;e<80&&o.some(e=>Math.hypot(e.x-s,e.y-c)<42);e++)s=l(i+Math.cos(e*2.4)*34*Math.sqrt(e),23,g-23),c=l(a-22+Math.sin(e*2.4)*34*Math.sqrt(e),23,_-23);o.push({x:s,y:c}),e.style.transform=`translate(calc(-50% + ${s-i}px),calc(-50% + ${c-a}px))`})}function S(e,t=0,n=0){let r=l(h*e,1,9);p+=t/g*(1-h/r),m+=n/_*(1-h/r),h=r,x()}let C=e=>{e.preventDefault();let t=n.getBoundingClientRect();S(e.deltaY<0?1.18:1/1.18,e.clientX-t.x-t.width/2,e.clientY-t.y-t.height/2)};n.addEventListener(`wheel`,C,{passive:!1}),i(`[data-zoom="0"]`,n).onclick=()=>S(1.38),i(`[data-zoom="1"]`,n).onclick=()=>S(1/1.38),i(`[data-zoom="2"]`,n).onclick=()=>{h>1?h=1:(h=0,p=d.center,m=f.center),x()};let w;n.onpointerdown=e=>{e.target.closest(`button`)||e.button!==0||w||(n.setPointerCapture(e.pointerId),w={id:e.pointerId,x:e.clientX,y:e.clientY})},n.onpointermove=e=>{w?.id===e.pointerId&&(p-=(e.clientX-w.x)/g,m-=(e.clientY-w.y)/_,w.x=e.clientX,w.y=e.clientY,x())},n.onlostpointercapture=()=>{w=void 0},c.onload=x;let T=new ResizeObserver(x);return T.observe(n),x(),()=>{T.disconnect(),n.removeEventListener(`wheel`,C),c.onload=null}}var m=new Set;function h(e){try{return m.has(e)||localStorage.getItem(`bfe.reveal.`+e)===`yes`}catch{return m.has(e)}}function g(e,t){t?m.add(e):m.delete(e);try{t?localStorage.setItem(`bfe.reveal.`+e,`yes`):localStorage.removeItem(`bfe.reveal.`+e)}catch{}}function _(t){let r=n(e(`story.reveal`),`
    <label class="war-password">${e(`story.warning`)}
      <input id="spoiler-word" class="input" autocomplete="off" autocapitalize="off" spellcheck="false">
    </label><p class="small" role="alert" id="spoiler-error"></p>`,[{label:e(`common.cancel`),kind:`ghost`},{label:e(`story.reveal`),kind:`primary`,close:!1,onClick:o}],{iconName:`eye`}),a=i(`#spoiler-word`);function o(){a.value.trim()===`spoiler`?(r(),t()):(i(`#spoiler-error`).textContent=e(`story.wrong`),a.select())}a.onkeydown=e=>{e.key===`Enter`&&!e.isComposing&&o()},a.focus()}function v(t,n){let r=n.flatMap(e=>s.filter(t=>t.id===e));if(!r.length)return;t.innerHTML=`<figure class="brief-art"><img alt=""><figcaption></figcaption></figure>
    ${r.length>1?`<div class="brief-strip">${r.map((t,n)=>`<button data-illustration="${n}" aria-label="${e(t.labelKey)}">
      <img src="${t.src}" alt=""></button>`).join(``)}</div>`:``}`;let a=i(`.brief-art img`,t),o=t.querySelectorAll(`[data-illustration]`);function c(n){a.src=r[n].src,a.alt=e(r[n].labelKey),i(`figcaption`,t).textContent=a.alt,o.forEach((e,t)=>e.setAttribute(`aria-pressed`,String(n===t)))}o.forEach((e,t)=>e.onclick=()=>c(t)),c(0)}function y(n,o){let{books:m,dropped:y}=d(e),b=n.campaignDraft;n.campaignDraft=void 0;let x=()=>{},S=()=>void n.navigate(`menu`);function C(e){n.editorTab=`campaigns`,n.editorCampaign=e?f(e):void 0,n.navigate(`editor`)}function w(n,a,s=``){return x(),x=()=>{},S=a,o.innerHTML=`<section class="screen war-screen">
      <header class="screen-header">
        <button class="back-btn" id="campaign-back">${t(`back`,15)} ${e(`common.back`)}</button>
        <div class="header-title"><p class="eyebrow">${e(`story.war`)}</p><h1>${r(n)}</h1></div>
        ${s}
      </header><main class="war-library"></main></section>`,i(`#campaign-back`,o).onclick=S,i(`.war-library`,o)}function T(){let a=w(e(`menu.campaign`),()=>void n.navigate(`menu`),`<button class="btn btn-ghost" id="story-editor">${t(`hammer`,16)} ${e(`story.edit`)}</button>`);i(`#story-editor`,o).onclick=()=>C(),a.innerHTML=`<h2 class="eyebrow">${e(`story.collection`)}</h2>
      ${y?`<p class="small" role="alert">${e(`story.invalid`,{count:y})}</p>`:``}
      <div class="story-books"></div>`;for(let n of m){let{campaign:o}=n,c=l(n),u=o.missions[0],d=n.maps.find(e=>e.id===u?.mapId),f=(u?.images??d?.images)?.[0],p=s.find(e=>e.id===f)??s[0],m=document.createElement(`article`);m.className=`panel story-cover`,m.innerHTML=`<button data-book="${r(n.key)}">
        <img src="${p.src}" alt="">
        <span class="cover-text">
          <span class="eyebrow">${n.placeholder?e(`story.placeholder`):e(`campaignHub.custom`)}</span>
          <strong>${r(o.name)}</strong>
          <span>${r(o.description)}</span>
          <span class="cover-action">${t(`campaign`,20)} ${e(`story.open`)}</span>
        </span></button>
        <footer>${e(`story.cleared`,{n:c.wins.size})}
          ${n.placeholder?`<button class="btn btn-sm btn-ghost" id="copy-story">${t(`plus`,14)} ${e(`story.copy`)}</button>`:``}
        </footer>`,i(`[data-book]`,m).onclick=()=>E(n),n.placeholder&&(i(`#copy-story`,m).onclick=()=>C(n)),i(`.story-books`,a).append(m)}m.length||(i(`.story-books`,a).textContent=e(`campaignHub.noCustom`))}function E(n){let o=w(n.campaign.name,T);o.classList.add(`story-atlas-page`);let{first:s,wins:c}=l(n),u=h(n.key),d=[];o.innerHTML=`<div class="atlas-window" aria-label="${e(`story.atlas`)}"></div>
      <aside class="panel atlas-list">
        <div class="panel-head">${t(`flag`,16)}<h2>${e(`story.chapters`)}</h2></div>
        <nav class="war-chapters" aria-label="${e(`story.chapters`)}"></nav>
        <footer><button class="btn btn-ghost" id="reveal-campaign">${t(`eye`,15)} ${e(u?`story.hide`:`story.reveal`)}</button></footer>
      </aside>`;let f=i(`.war-chapters`,o);n.campaign.missions.forEach((i,o)=>{let l=c.has(i.id);if(!u&&!l&&o!==s)return;let p=n.maps.find(e=>e.id===i.mapId),m=i.location??p?.location,h=document.createElement(`button`);h.className=`war-chapter`,h.dataset.mission=i.id,o===s&&h.setAttribute(`aria-current`,`step`),m&&d.push({location:m,name:i.title,id:i.id,ordinal:o+1,won:l}),h.innerHTML=`${p?a(p.faction,32):t(`map`,22)}
        <span><small>${o+1} · ${e(p?`factions.`+p.faction+`.name`:`campaignHub.mapMissing`)}</small>
          <strong>${r(i.title)}</strong>
          ${m?``:`<small>${e(`story.unplaced`)}</small>`}
        </span>${t(l?`check`:`chevron`,17)}`,h.onclick=()=>D(n,i,o),f.append(h)}),f.children.length||(f.textContent=e(`campaignHub.noMissions`)),x=p(i(`.atlas-window`,o),d,e=>{let t=n.campaign.missions.findIndex(t=>t.id===e);D(n,n.campaign.missions[t],t)});let m=Array.from(f.querySelectorAll(`[data-mission]`));for(let e of o.querySelectorAll(`[data-pin]`)){let t=m.find(t=>t.dataset.mission===e.dataset.pin);if(t)for(let[n,r]of[[e,t],[t,e]])n.onmouseenter=n.onfocus=()=>r.classList.add(`paired`),n.onmouseleave=n.onblur=()=>r.classList.remove(`paired`)}i(`#reveal-campaign`,o).onclick=()=>{let e=()=>{g(n.key,!u),E(n)};u?e():_(e)}}function D(o,s,d){let f=w(o.campaign.name,()=>E(o)),p=u(o,s,n.getSettings().playerName||e(`common.you`)),m=o.maps.find(e=>e.id===s.mapId);if(!p||!m){f.textContent=e(m?`story.heroError`:`campaignHub.mapMissing`);return}let h=s.hero,g=l(o).wins.has(s.id),_=p.images??[],y=s.description||m.briefing||``,b=s.voice||(s.description?void 0:m.voice);f.innerHTML=`<article class="panel war-page ${_.length?``:`text-only`}">
      <div class="brief-pictures"></div>
      <div class="war-text">
        <div class="eyebrow">${e(`story.chapter`,{n:d+1})} · ${e(`factions.`+m.faction+`.name`)}</div>
        <h2>${r(s.title)}</h2>
        ${h?`<div class="war-hero">${t(`hero`,20)} <strong>${r(h.name)}</strong> · ${e(`story.level`,{level:h.level})}</div>`:``}
        <p class="war-prose">${r(y)}</p>
        <div class="war-voice"></div>
        <p class="brief-rules">${t(`tower`,16)} ${e(`story.rules.`+p.castleLimit)}</p>
        <div class="war-orders">
          <div>${a(s.opponent,27)} <span><small>${e(`difficulty.`+s.difficulty)}</small>
            ${e(`factions.`+s.opponent+`.name`)}</span></div>
          <button class="btn btn-primary btn-lg" id="start-mission">${t(`play`,15)}
            ${e(g?`story.replay`:`story.begin`)}</button>
        </div>
      </div>
    </article>`,v(i(`.brief-pictures`,f),_),x=c(i(`.war-voice`,f),y,b);let S=i(`#start-mission`,f);S.onclick=()=>{S.disabled=!0,x(),n.startMatch(p,`campaign`)}}let O=e=>{e.key!==`Escape`||e.repeat||e.defaultPrevented||document.querySelector(`.modal-overlay`)||S()};window.addEventListener(`keydown`,O);let k=m.find(e=>e.key===b?.campaignId);return k?E(k):T(),()=>{window.removeEventListener(`keydown`,O),x()}}export{y as mountCampaign};
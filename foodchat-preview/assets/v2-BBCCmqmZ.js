import{a as e,c as t,d as n,f as r,l as i,m as a,n as o,o as s,p as c,r as l,s as u,t as d,u as f}from"./validate-oCVHOv_N.js";function p(e){return e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}function m(){return`<svg class="icon icon-arrow" viewBox="0 0 28 16" aria-hidden="true">
    <path d="M1 8H25M18 1L26 8L18 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"/>
  </svg>`}function h(){return`<svg class="icon icon-close" viewBox="0 0 18 18" aria-hidden="true">
    <path d="M2 2L16 16M16 2L2 16" fill="none" stroke="currentColor" stroke-width="2"/>
  </svg>`}function g(){return`<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M8 26Q17 3 32 3Q47 3 56 26Q48 48 32 48Q16 48 8 26Z" fill="currentColor"/>
    <circle cx="20" cy="24" r="8" fill="var(--brand-eye, #e7dbc2)"/>
    <circle cx="44" cy="24" r="8" fill="var(--brand-eye, #e7dbc2)"/>
    <circle cx="21" cy="25" r="3.5" fill="currentColor"/>
    <circle cx="45" cy="25" r="3.5" fill="currentColor"/>
    <path d="M22 53Q32 46 42 53Q41 62 32 62Q23 62 22 53Z" fill="currentColor"/>
  </svg>`}function _(e,t){var n,r;return(n=(r=e.characters.find(e=>e.characterId===t))==null?void 0:r.name)==null?t:n}function v(e,t){let n=e.characters.findIndex(e=>e.characterId===t);return n<0?0:n%3}function y(e,t,n){let r=p(_(e,t.speakerId)),i=p(t.text),a=v(e,t.speakerId);return t.kind===`photo`?`<article class="chat-message chat-message--photo" data-tone="${a}">
      <header class="message-head">
        <span class="message-speaker">${r}</span>
        <span class="message-kind">${p(n.chat.photoLabel)}</span>
      </header>
      <p class="photo-caption"><span class="photo-glyph" aria-hidden="true">▣</span>${i}</p>
    </article>`:`<article class="chat-message" data-tone="${a}">
    <header class="message-head">
      <span class="message-speaker">${r}</span>
      <span class="message-id">${p(t.messageId)}</span>
    </header>
    <p class="message-text">${i}</p>
  </article>`}function b(e){let t=c.ui.channel,n=c.catalog.channels,r=c.groups.length,i=n.map(n=>{var r,i;if(n.status===`ready`){var a,o,s;let r=c.groups.find(e=>e.groupId===n.groupId),i=(r==null?void 0:r.groupId)===e.group.groupId;return`<li class="channel-row ${i?`is-active`:``}" ${i?`aria-current="true"`:``}>
        <span class="channel-glyph" aria-hidden="true">${(a=r==null?void 0:r.groupId.slice(-2))==null?`··`:a}</span>
        <span class="channel-copy">
          <span class="channel-name">${p((o=r==null?void 0:r.title)==null?n.groupId:o)}</span>
          <span class="channel-meta">${p((s=r==null?void 0:r.channelLabel)==null?``:s)}</span>
        </span>
        <span class="channel-state">${p(t.activeLabel)}</span>
      </li>`}return`<li class="channel-row channel-row--planned" aria-disabled="true">
      <span class="channel-glyph" aria-hidden="true">${p(n.groupId.slice(-2))}</span>
      <span class="channel-copy">
        <span class="channel-name">${p((r=n.title)==null?n.groupId:r)}</span>
        <span class="channel-meta">${p((i=n.note)==null?``:i)}</span>
      </span>
      <span class="channel-state">${p(t.plannedLabel)}</span>
    </li>`}).join(``);return`<nav class="channel-list" aria-label="${p(t.eyebrow)}">
    <div class="channel-head">
      <h2>${p(t.eyebrow)}</h2>
      <span>${String(r).padStart(2,`0`)} 接入</span>
    </div>
    <ul>${i}</ul>
  </nav>`}function x(e){let{group:t,progress:n,justUnlockedDay:r}=e,i=c.ui.chat,a=t.days.slice(0,n.unlockedDays).map((e,n)=>{let a=e.messages.map(e=>y(t,e,c.ui)).join(``);return`<section class="chat-day ${r===n?`is-new`:``}">
      <header class="day-rule">
        <span>${p(e.label)}</span>
        <span>${p(i.dayLabel)} ${String(n+1).padStart(2,`0`)}</span>
      </header>
      <div class="day-messages">${a}</div>
    </section>`}).join(``),o=n.unlockedDays>=t.days.length;return`<section class="comms-panel" aria-label="群聊与聊天记录">
    ${b(e)}
    <div class="chat-panel">
      <header class="chat-head">
        <div>
          <p class="eyebrow">${p(i.eyebrow)}</p>
          <h2>${p(t.title)}</h2>
          <p class="chat-summary">${p(t.summary)}</p>
        </div>
        <span class="chat-people">${String(t.characters.length).padStart(2,`0`)} 位成员</span>
      </header>
      <div class="chat-feed" id="chat-feed" role="log" aria-label="聊天记录" tabindex="0">
        ${a}
      </div>
      <footer class="chat-footer">
        <div class="chat-progress">
          <span class="progress-label">${p(i.readLabel)}</span>
          <span class="progress-track" aria-hidden="true"><i style="width:${n.unlockedDays/t.days.length*100}%"></i></span>
          <span class="progress-value">${n.unlockedDays} / ${t.days.length}</span>
        </div>
        <button class="next-day ${o?`is-done`:``}" type="button" data-action="next-day" data-focus-key="next-day" ${o?`disabled`:``}>
          <span>${p(o?i.lastDayLabel:i.nextDayLabel)}</span>
          ${o?``:m()}
        </button>
      </footer>
    </div>
  </section>`}function S(e,n,r){let{group:a,progress:o}=e,s=a.characters.find(e=>e.characterId===n.characterId);if(!s)return``;let c=t(a,o.unlockedDays,o.investigatedItems,o.flags),l=n.items.some(e=>i(e,c)&&!o.investigatedItems.includes(e.itemId)),u=o.activeCharacterId===s.characterId,d=a.characters.findIndex(e=>e.characterId===s.characterId)+1;return`<button
    class="scene-tab ${u?`is-active`:``} ${l?`has-new`:``}"
    type="button"
    role="tab"
    id="scene-tab-${p(s.characterId)}"
    aria-selected="${u}"
    aria-controls="scene-panel"
    tabindex="${u?`0`:`-1`}"
    data-action="scene"
    data-character-id="${p(s.characterId)}"
    data-focus-key="scene-tab-${p(s.characterId)}"
  >
    <span class="tab-index">${String(d).padStart(2,`0`)}</span>
    <span class="tab-copy">
      <span class="tab-name">${p(s.name)}</span>
      <span class="tab-role">${p(s.role)}</span>
    </span>
    ${l?`<span class="new-dot" aria-hidden="true"></span><span class="sr-only">有新物件</span>`:``}
  </button>`}function C(e,t){return(e.hitAreas&&e.hitAreas.length?e.hitAreas:[{xPct:0,yPct:0,wPct:100,hPct:100}]).map((n,r)=>{let i=`${t.scene.investigateLabel}：${e.label}`;return`<button
      class="scene-hit"
      type="button"
      data-action="inspect"
      data-item-id="${p(e.itemId)}"
      data-focus-key="item-${p(e.itemId)}-${r}"
      ${r>0?`tabindex="-1"`:``}
      aria-label="${p(i)}"
      style="left:${n.xPct}%;top:${n.yPct}%;width:${n.wPct}%;height:${n.hPct}%"
    ></button>`}).join(``)}function w(e,t,n,a){if(!i(t,n))return``;let o=f(t,n),s=c.assets.assets[o.assetId],l=e.progress.investigatedItems.includes(t.itemId),u=e.justRevealed.has(t.itemId);return`<div class="scene-item ${l?`is-investigated`:``} ${u?`is-new`:``}" data-item-id="${p(t.itemId)}" style="left:${t.xPct}%;top:${t.yPct}%;width:${t.wPct}%;aspect-ratio:${s.width} / ${s.height};z-index:${t.z}">
    <img src="${p(r(o.assetId))}" alt="" draggable="false">
    <span class="item-tag">${p(a.scene.investigateLabel)}${l?` ✓`:``} · ${p(t.label)}</span>
    ${C(t,a)}
  </div>`}function T(e,t,n){let r=e.group.investigations[t.investigationId];return r?`<aside class="scene-note" aria-label="${p(r.title)}" data-focus-region="scene-note">
    <header class="note-head">
      <div>
        <p class="note-kicker">${p(n.investigation.eyebrow)} · ${p(r.kicker)}</p>
        <h3>${p(r.title)}</h3>
      </div>
      <button class="icon-button note-close" type="button" data-action="close-note" data-focus-key="close-note" aria-label="${p(n.investigation.closeLabel)}">${h()}</button>
    </header>
    <ul class="note-facts">
      ${r.facts.map(e=>`<li>${p(e)}</li>`).join(``)}
    </ul>
    <div class="note-boundary">
      <span>${p(n.investigation.boundaryLabel)}</span>
      <p>${p(r.boundary)}</p>
    </div>
  </aside>`:``}function E(e){var n;let{group:o,progress:s}=e,l=c.ui,u=(n=o.characters.find(e=>e.characterId===s.activeCharacterId))==null?o.characters[0]:n,d=o.characters.length?c.scenes.find(e=>e.sceneId===u.sceneId):void 0;if(!d)return`<p>找不到人物场景</p>`;let f=t(o,s.unlockedDays,s.investigatedItems,s.flags),m=e.selectedItemId?d.items.find(t=>t.itemId===e.selectedItemId):void 0,h=o.characters.map(t=>{let n=c.scenes.find(e=>e.sceneId===t.sceneId);return n?S(e,n,l):``}).join(``),g=d.layers.slice().sort((e,t)=>e.z-t.z).map(e=>{let t=c.assets.assets[e.assetId];if(!t)return``;let n=e.kind===`character`,i=o.characters.find(t=>t.characterId===e.layerId),a=n&&i?`${i.name}人物`:``;return`<div class="scene-layer" style="left:${e.xPct}%;top:${e.yPct}%;width:${e.wPct}%;aspect-ratio:${t.width} / ${t.height};z-index:${e.z}">
        <img src="${p(r(e.assetId))}" alt="${p(a)}" draggable="false">
      </div>`}).join(``),_=d.items.slice().sort((e,t)=>e.z-t.z).map(t=>w(e,t,f,l)).join(``),v=m&&i(m,f)?m:void 0;return`<div class="scene-heading">
      <div class="scene-heading-copy">
        <p class="eyebrow">${p(l.scene.eyebrow)}</p>
        <h2>${p(d.title)}</h2>
        <p class="scene-kicker-line">${p(d.kicker)}</p>
      </div>
      <span class="scene-persona-signature">“${p(u.signature)}”</span>
    </div>
    <div class="scene-tabs" role="tablist" aria-label="${p(l.scene.eyebrow)}">
      ${h}
    </div>
    <div class="scene-frame">
      <div class="scene-stage" id="scene-panel" role="tabpanel" aria-labelledby="scene-tab-${p(u.characterId)}">
        <img class="scene-background" src="${p(r(d.background))}" alt="${p(`${u.name}的生活场景：${d.title}`)}" draggable="false">
        ${g}
        ${_}
        ${d.placeholder?`<span class="placeholder-flag">${p(l.scene.placeholderLabel)}</span>`:``}
        ${v?T(e,v,l):``}
      </div>
    </div>
    <div class="robot-dock">
      <div class="robot-bubble-wrap">
        <div class="robot-bubble" aria-live="polite">
          <span class="robot-label">${p(l.robot.label)} ${p(l.terminal.unit)}</span>
          <p>${p(e.bubbleText)}</p>
        </div>
      </div>
      <div class="robot-figure">
        <span class="robot-footnote">本机 · 仅记录</span>
        <img src="${p(a())}" alt="鸟类智械" draggable="false">
      </div>
    </div>`}function D(e){let{group:t,progress:n}=e,r=c.ui;return t.characters.find(e=>e.characterId===n.activeCharacterId)!=null||t.characters[0],`<div class="v2-shell">
    <header class="terminal-bar">
      <div class="terminal-brand">
        ${g()}
        <div class="terminal-title">
          <p class="terminal-network">${p(r.terminal.network)}</p>
          <h1>${p(r.terminal.name)}</h1>
        </div>
      </div>
      <div class="terminal-meta">
        <span class="meta-item"><span class="meta-label">片区</span>${p(r.terminal.zone)}</span>
        <span class="meta-item"><span class="meta-label">值班单元</span><strong>${p(r.terminal.unit)}</strong></span>
        <span class="meta-item"><span class="meta-label">${p(r.terminal.activityLabel)}</span><span class="signal"><i></i><i></i><i></i></span>${p(r.terminal.activityValue)}</span>
        <span class="build-stamp">${p(r.terminal.buildLabel)}</span>
      </div>
    </header>
    ${x(e)}
    <main class="scene-column" aria-label="人物生活场景">
      ${E(e)}
    </main>
    ${e.notice?`<div class="system-notice" role="status">${p(e.notice)}</div>`:``}
  </div>`}var O=document.querySelector(`#app-v2`);if(!O)throw Error(`缺少 V2 页面容器`);var k=O;function A(e){return`<div class="fatal-screen" role="alert">
    <p class="fatal-kicker">FOODCHAT V2 · LOAD STOP</p>
    <h1>这份观察记录暂时打不开</h1>
    <pre>${(e instanceof Error?e.message:String(e)).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`)}</pre>
    <p>请检查 <code>data/v2</code> 与 <code>assets/v2</code> 的配置和文件。</p>
  </div>`}function j(){let e=d(c,{});if(e.length)throw Error(`数据校验失败：
`+e.map((e,t)=>`${t+1}. ${e}`).join(`
`))}function M(){let e=new Map;return{getItem:t=>{var n;return(n=e.get(t))==null?null:n},setItem:(t,n)=>{e.set(t,n)}}}function N(){try{return window.localStorage}catch(e){return M()}}async function P(){var r;j(),document.documentElement.dataset.v2=`true`;let i=N(),a=e(i,c.groups),d=a.save,f=(r=c.groups.find(e=>e.groupId===d.lastGroupId))==null?c.groups[0]:r;if(!f)throw Error(`没有已接入的 V2 群聊`);let p=d.groups[f.groupId];p||(p={unlockedDays:1,investigatedItems:[],flags:[],activeCharacterId:f.initialCharacterId},d={...d,groups:{...d.groups,[f.groupId]:p}});let m,h=a.repaired?`本地日志有部分内容无法识别，已保留仍可读取的观察进度。`:void 0,g,_=new Set,v=``,y=0;function b(e){let t=f.characters.find(t=>t.characterId===e);return c.scenes.find(e=>e.sceneId===(t==null?void 0:t.sceneId))}function x(){var e;return(e=b(p.activeCharacterId))==null?c.scenes.find(e=>e.groupId===f.groupId):e}function S(){return t(f,p.unlockedDays,p.investigatedItems,p.flags)}function C(){var e,t;return(e=(t=x())==null?void 0:t.idleRobotText)==null?``:e}v||(v=C());function w(e){p=e,d={...d,groups:{...d.groups,[f.groupId]:p}},u(i,d)||(h=`本地日志写入失败。当前页面仍可继续观察，但刷新后可能丢失这次进度。`)}function T(e){return Array.from(k.querySelectorAll(`[data-focus-key]`)).find(t=>t.dataset.focusKey===e)}function E(e){if(e){let t=T(e);if(t&&!t.matches(`:disabled`)){t.focus({preventScroll:!0});return}if(e===`next-day`){let e=k.querySelector(`.chat-feed`);e==null||e.focus({preventScroll:!1});return}}}function O(e={}){var t;let n=k.querySelector(`.chat-feed`),r=e.scroll===`preserve`&&n?n.scrollTop:y,i=document.activeElement instanceof HTMLElement?document.activeElement:void 0,a=i==null?void 0:i.dataset.focusKey;k.innerHTML=D({group:f,progress:p,selectedItemId:m,bubbleText:v,justRevealed:_,justUnlockedDay:g,notice:h});let o=k.querySelector(`.chat-feed`);o&&(e.scroll===`bottom`?o.scrollTop=o.scrollHeight:o.scrollTop=r,y=o.scrollTop),E((t=e.focus)==null?a:t),_=new Set,g=void 0}function A(e){let t=S(),r=x();if(!r)return;let i=new Set;for(let a of n(r,t))e.has(a.itemId)||i.add(a.itemId);_=i}function M(){let e=x();return new Set(e?n(e,S()).map(e=>e.itemId):[])}function P(e,t){let n=l(f,p,e);n!==p&&(w(n),m=void 0,v=C(),O({scroll:`preserve`,focus:t==null?`scene-tab-${e}`:t}))}function F(e,t){if(e===`next-day`){let e=M(),t=o(f,p);if(t===p)return;g=t.unlockedDays-1,m=void 0,w(t),A(e),v=C(),O({scroll:`bottom`,focus:`next-day`});return}if(e===`scene`){let e=t.dataset.characterId;e&&P(e);return}if(e===`inspect`){var r;let e=t.dataset.itemId,i=x(),a=i==null?void 0:i.items.find(t=>t.itemId===e);if(!a||!n(i,S()).some(t=>t.itemId===e))return;let o=s(p,a.itemId);o!==p&&w(o),m=a.itemId;let c=f.investigations[a.investigationId];v=(r=c==null?void 0:c.robotText)==null?C():r,O({scroll:`preserve`,focus:`close-note`});return}if(e===`close-note`){let e=m;m=void 0,v=C(),O({scroll:`preserve`,focus:e?`item-${e}-0`:void 0})}}k.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`[data-action]`):null;if(!t)return;let n=t.dataset.action;n&&F(n,t)}),k.addEventListener(`keydown`,e=>{var t;if(e.key===`Escape`&&m){e.preventDefault(),F(`close-note`,e.target instanceof HTMLElement?e.target:k);return}if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`&&e.key!==`Home`&&e.key!==`End`)return;let n=e.target instanceof Element?e.target.closest(`.scene-tab`):null;if(!n)return;e.preventDefault();let r=Array.from(k.querySelectorAll(`.scene-tab`)),i=r.indexOf(n);if(i<0)return;let a=i;e.key===`ArrowLeft`&&(a=(i-1+r.length)%r.length),e.key===`ArrowRight`&&(a=(i+1)%r.length),e.key===`Home`&&(a=0),e.key===`End`&&(a=r.length-1);let o=(t=r[a])==null?void 0:t.dataset.characterId;o&&P(o)}),O({scroll:p.unlockedDays>1?`bottom`:`preserve`})}P().catch(e=>{console.error(e),k&&(k.innerHTML=A(e))});
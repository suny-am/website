(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=new Date().getFullYear(),t={concept:0,illustration:5},n={template:`
  <div id="footer">
    <p>&copy; ${e} Calle Sandberg. All rights reserved.</p>
  </div>`},r={PREV:`prev`,NEXT:`next`},i=`transform 0.3s ease-in-out`,a=`none`,o=`translateX(0)`,s=`.png`,c=`grabbing`,l=`grab`,u=e=>`translateX(${e}px)`,d=e=>`translateX(${e*100}%)`,f=e=>`illustrations/${e}${s}`,p=e=>e.target!==e.currentTarget||e.propertyName!==`transform`,m=class{element;isDragging;isAnimating=!1;imageSequence=[];startX;currentX;constructor({target:e,imageCount:t}){this.element=e,this.imageSequence=Array.from({length:t},(e,t)=>t),this.isDragging=!1,this.startX=0,this.currentX=0,this.element.addEventListener(`pointerdown`,e=>this.start(e)),this.element.addEventListener(`pointermove`,e=>this.move(e)),this.element.addEventListener(`pointerup`,e=>this.end(e))}start(e){this.isAnimating||(e.preventDefault(),this.isDragging=!0,this.startX=e.clientX,this.element.setPointerCapture(e.pointerId),this.element.style.cursor=c)}move(e){if(!this.isDragging)return;e.preventDefault();let t=e.clientX-this.startX;this.currentX=t,this.element.style.transform=u(this.currentX)}end(e){if(this.isDragging){if(e.preventDefault(),this.isDragging=!1,this.currentX=e.clientX-this.startX,this.element.style.cursor=l,this.element.releasePointerCapture(e.pointerId),this.currentX>50)this.handleNavigation(e,r.PREV);else if(this.currentX<-50)this.handleNavigation(e,r.NEXT);else if(this.currentX!==0){this.isAnimating=!0;let e=t=>{p(t)||(this.element.removeEventListener(`transitionend`,e),this.element.removeEventListener(`transitioncancel`,e),this.element.style.transition=a,this.currentX=0,this.isAnimating=!1)};this.element.addEventListener(`transitionend`,e),this.element.addEventListener(`transitioncancel`,e),this.element.style.transition=i,this.element.style.transform=o}else this.element.style.transition=a,this.element.style.transform=o}}render(e){let t=e===r.NEXT?-1:1;this.element.style.transition=i,this.element.style.transform=d(t);let n=async t=>{if(p(t))return;this.element.removeEventListener(`transitionend`,n);let i=this.element.querySelectorAll(`img`),s=e===r.NEXT?this.imageSequence[2]:this.imageSequence[0];s===0&&(s=this.imageSequence.length);let c=i[e===r.NEXT?0:i.length-1];if(c){c.src=f(s),e===r.NEXT?this.element.appendChild(c):this.element.insertBefore(c,this.element.firstChild);try{this.element.style.transition=a,this.element.style.transform=o,await c.decode()}catch{}finally{this.isAnimating=!1}}else this.element.style.transition=a,this.element.style.transform=o,this.isAnimating=!1};this.element.addEventListener(`transitionend`,n),this.element.addEventListener(`transitioncancel`,n)}handleNavigation(e,t){e.preventDefault(),!this.isAnimating&&(this.isAnimating=!0,t===r.PREV?this.imageSequence.unshift(this.imageSequence.pop()):this.imageSequence.push(this.imageSequence.shift()),this.render(t))}},h=(e,t,n)=>{let r=`<img class="gallery-image" src="${e}/${t}.${n}" alt="${e}">`;for(let t=0;t<2;t++){let i=`${e}/${t+1}.${n}`;r+=`<img class="gallery-image" src="${i}" alt="${e}">`}return r},g={illustration:h(`illustrations`,t.illustration,`png`),concept:h(`illustrations`,t.illustration,`png`),about:`
    <div id="about">
      <h2>A short intro</h2>
      <p>Welcome. Many things are happening behind the scenes... <br>I'm slowly making my way to you all. I hope it will be worth the wait.</p>
      <p> Thank you </p>
      <p> - Calle Sandberg</p>
    </div>
`},_=e=>g[e]?`
    <div id="gallery-box">
      <div id="gallery-image-slider">
        ${g[e]??g.about}
      </div>
    </div>
    <div id="gallery-nav">
      <button id="gallery-prev-button"><</button>
      <button id="gallery-next-button">></button>
    </div>
`:g.about,v={template:`
  <div id="content">
    ${_(`illustration`)}
  </div>`,init:()=>{y=document.querySelector(`#content`),w()}},y,b,x,S,C=()=>{let e=new m({target:S,imageCount:t.illustration});[b,x].forEach(t=>{t?.removeEventListener(`click`,n=>e.handleNavigation(n,t.id===`gallery-next-button`?`next`:`prev`)),t?.addEventListener(`click`,n=>e.handleNavigation(n,t.id===`gallery-next-button`?`next`:`prev`))}),document.addEventListener(`keydown`,t=>{t.preventDefault(),[`ArrowLeft`,`a`,`A`].includes(t.key)?e.handleNavigation(t,`prev`):[`ArrowRight`,`d`,`D`].includes(t.key)&&e.handleNavigation(t,`next`)})},w=()=>{let e=document.location.href.split(`#`).pop();if(y)switch(e){case`concept`:y.innerHTML=_(`concept`);break;case`illustration`:y.innerHTML=_(`illustration`);break;case`about`:y.innerHTML=_(`about`),document.querySelector(`#gallery-nav`).classList.add(`hidden`);break;default:y.innerHTML=_(`illustration`)}S=document.querySelector(`#gallery-image-slider`),x=document.querySelector(`#gallery-next-button`),b=document.querySelector(`#gallery-prev-button`),C()},T={template:`
  <div id="nav">
    <picture>
      <source srcset="logo_white.png" type="image/png" media="(prefers-color-scheme: dark)">
      <source srcset="logo.png" type="image/png" media="(prefers-color-scheme: light)">
      <img src="logo.png" alt="Logo" id="logo">
    </picture>
    <div id="mobile-nav-button">
      <span class="material-symbols-outlined">menu</span>  
    </div>
    <ul id="nav-links">
      <li><a href="#about">About</a></li>
      <li><a href="#concept">Concept</a></li>
      <li><a href="#illustration">Illustration</a></li>
    </ul>
  </div>
  
    <ul id="mobile-nav-links" class="hidden">
      <li><a href="#about">About</a></li>
      <li><a href="#concept">Concept</a></li>
      <li><a href="#illustration">Illustration</a></li>
    </ul>
`,init:()=>{let e=document.querySelector(`.material-symbols-outlined`),t=document.querySelector(`#mobile-nav-links`);e?.addEventListener(`click`,()=>{t?.classList.toggle(`hidden`)}),t?.childNodes.forEach(e=>{if(e instanceof HTMLLIElement){let n=e.querySelector(`a`);n&&n.addEventListener(`click`,()=>{t?.classList.add(`hidden`)})}}),window.removeEventListener(`hashchange`,w),window.addEventListener(`hashchange`,w)}};document.querySelector(`#app`).innerHTML=`
  ${T.template}
  ${v.template}
  ${n.template}
`,T.init(),v.init();
//# sourceMappingURL=index-oBsSxCoZ.js.map
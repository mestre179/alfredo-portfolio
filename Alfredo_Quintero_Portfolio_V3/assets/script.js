(function(){
  const btn=document.querySelector('.mobile-menu');const nav=document.querySelector('.nav');
  if(btn&&nav){btn.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');btn.setAttribute('aria-expanded','false');}));}
  document.querySelectorAll('[data-lang-choice]').forEach(a=>a.addEventListener('click',()=>{try{localStorage.setItem('aq_portfolio_lang',a.dataset.langChoice);}catch(e){} }));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){nav.classList.remove('open');btn?.setAttribute('aria-expanded','false');btn?.focus();}});
  const obs=window.IntersectionObserver ? new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');obs.unobserve(entry.target);}}),{threshold:.08}):null;
  if(obs){document.querySelectorAll('.expert-card,.feature-case,.secondary-card,.a-step,.timeline article').forEach(e=>obs.observe(e));}
})();


// Preview gallery: reconstructed UI assets are static, fully local files.
(function(){
 for(const gal of document.querySelectorAll('.source-gallery')){
  const main=gal.querySelector('[data-gallery-main]');const img=main?.querySelector('img');const title=gal.querySelector('[data-gallery-current]');
  gal.querySelectorAll('[data-gallery-src]').forEach(button=>button.addEventListener('click',()=>{
   const source=button.dataset.gallerySrc;
   if(img)img.src=source;
   if(main){main.href=source;main.dataset.lightboxImage=source;main.dataset.lightboxTitle=button.dataset.galleryLabel;}
   if(title)title.textContent=button.dataset.galleryLabel;
   gal.querySelectorAll('[data-gallery-src]').forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
  }));
 }
 const overlay=document.querySelector('#image-lightbox');const close=overlay?.querySelector('.image-lightbox-close');const view=overlay?.querySelector('img');const heading=overlay?.querySelector('.image-lightbox-title');let previousFocus=null;
 const dismiss=()=>{if(!overlay)return;overlay.hidden=true;document.body.classList.remove('lightbox-open');if(previousFocus?.focus)previousFocus.focus();};
 document.querySelectorAll('[data-lightbox-image]').forEach(el=>el.addEventListener('click',(event)=>{event.preventDefault();if(!overlay||!view)return;previousFocus=el;view.src=el.dataset.lightboxImage;heading.textContent=el.dataset.lightboxTitle||'';overlay.hidden=false;document.body.classList.add('lightbox-open');close?.focus();}));
 close?.addEventListener('click',dismiss);overlay?.addEventListener('click',e=>{if(e.target===overlay)dismiss();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay&&!overlay.hidden)dismiss();});
})();

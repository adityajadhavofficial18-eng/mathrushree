'use strict';

function setupNavigation() {
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.getElementById('mobile-navigation');
  const smallScreen = window.matchMedia('(max-width: 800px)');

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    navigation.dataset.open = String(open);
  }

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navigation.dataset.open === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (!event.target.closest('.site-header')) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.site-header')) setOpen(false);
  });
  smallScreen.addEventListener('change', () => setOpen(false));
  window.addEventListener('pageshow', () => setOpen(false));
  document.documentElement.classList.add('nav-ready');
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = n => Math.max(0, Math.min(1,n));
const smooth = n => n*n*(3-2*n);

function setupChapters() {
  const root = document.documentElement;
  const cover = document.querySelector('.portrait-sequence');
  const frame = cover?.querySelector('.cover-frame');
  const deck = document.querySelector('[data-print-deck]');
  const compact = document.querySelector('[data-compact]');
  const rail = document.querySelector('.chapter-rail');
  const links = [...rail.querySelectorAll('a[href^="#"]')];
  const stops = links.map(link => document.getElementById(link.hash.slice(1)));
  const media = [...document.querySelectorAll('.media-link,.print-wrap')];
  const unpin = matchMedia('(max-height: 480px)');
  const phone = matchMedia('(max-width: 700px)');
  let paintFrame = 0;
  let current = -1;
  rail.hidden = false;

  if (compact) {
    const toggle = compact.querySelector('.compact-toggle');
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      const open = compact.dataset.open !== 'true';
      compact.dataset.open = String(open);
      compact.dataset.manual = 'true';
      compact.style.setProperty('--lid-drift','0deg');
      toggle.querySelector('span').textContent = open ? 'Close mirror' : 'Open mirror';
    });
  }
  function applyCover(progress) {
    const eased = smooth(progress);
    const mobile = phone.matches;
    cover.style.setProperty('--cover-scale', (1 + eased * (mobile ? .61 : .86)).toFixed(4));
    cover.style.setProperty('--push-x', (eased * (mobile ? -2.6 : -10.5)).toFixed(2)+'vw');
    cover.style.setProperty('--push-y', (eased * (mobile ? 4.0 : 1.2)).toFixed(2)+'%');
    cover.style.setProperty('--cover-fade',(1 - smooth(clamp((progress-.18)/.54))).toFixed(3));
    cover.style.setProperty('--type-travel',(-32*eased).toFixed(1)+'px');
    cover.style.setProperty('--wash-opacity',(1-.66*eased).toFixed(3));
    cover.toggleAttribute('data-tight',progress>.65);
  }
  function paint() {
    paintFrame=0;
    const height=window.innerHeight, y=Math.max(0,window.scrollY);
    const scrollRange=Math.max(1,root.scrollHeight-root.clientHeight);
    const starts=stops.map(el => Math.max(0, Math.min(scrollRange,el.getBoundingClientRect().top+y-82)));
    let index=0;
    while(index+1<starts.length && starts[index+1]<=y+1) index++;
    const next=starts[index+1];
    const between=next==null ? 0 : clamp((y-starts[index])/Math.max(1,next-starts[index]));
    const ratio=clamp((index+between)/(starts.length-1));
    root.style.setProperty('--reading',clamp(y/scrollRange).toFixed(4));
    rail.style.setProperty('--rail-position',(100*ratio).toFixed(2)+'%');
    if(index!==current) {
      links.forEach((link,i) => i===index ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'));
      current=index;
    }
    const motion=!reduced.matches;
    if(cover) {
      const bounds=cover.getBoundingClientRect();
      const stage=bounds.height-frame.offsetHeight;
      applyCover(motion && stage>0 ? clamp(-bounds.top/stage) : 0);
      document.body.classList.toggle('cover-passed',bounds.bottom<=80);
      document.body.classList.toggle('nav-in-cover',bounds.bottom>80 && y>24);
    }
    if(!motion) return;
    rail.style.setProperty('--foil-turn',(ratio*170).toFixed(1)+'deg');
    if(deck) {
      const bounds=deck.getBoundingClientRect();
      const progress=smooth(clamp((height-bounds.top)/(height*.72)));
      deck.style.setProperty('--fan-angle',(11-progress*7.8).toFixed(2)+'deg');
      deck.style.setProperty('--fan-gap',(-55+progress*55).toFixed(2)+'px');
      deck.style.setProperty('--fan-drop',(34-progress*17).toFixed(2)+'px');
      deck.style.setProperty('--fan-yaw',(-11+progress*10).toFixed(2)+'deg');
      deck.style.setProperty('--fan-pitch',((1-progress)*9).toFixed(2)+'deg');
    }
    for(const node of media) {
      const box=node.getBoundingClientRect();
      if(box.bottom<0 || box.top>height+80) continue;
      const enter=1-smooth(clamp((height-box.top)/Math.max(1,height*.57)));
      node.style.setProperty('--plane-lift',(16*enter).toFixed(2)+'px');
      node.style.setProperty('--plane-pitch',(-5*enter).toFixed(2)+'deg');
    }
    if(compact) {
      const box=compact.getBoundingClientRect();
      const phase=clamp((height-box.top)/(height+box.height));
      compact.style.setProperty('--travel-turn',(-10+phase*20).toFixed(2)+'deg');
      if(!compact.dataset.manual) compact.style.setProperty('--lid-drift',(-15+phase*23).toFixed(2)+'deg');
    }
  }
  function queue() { if(!paintFrame) paintFrame=requestAnimationFrame(paint); }
  function preferences() {
    root.classList.toggle('motion-ready',!reduced.matches && !unpin.matches);
    if(reduced.matches) {
      deck?.removeAttribute('style');
      compact?.style.removeProperty('--travel-turn');
      compact?.style.removeProperty('--lid-drift');
    }
    queue();
  }
  reduced.addEventListener('change',preferences);
  unpin.addEventListener('change',preferences);
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  window.addEventListener('pageshow',queue);
  document.fonts?.ready.then(queue);
  preferences();
  paint();
}

function setupPointerDepth() {
  const pointer=matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const root=document.documentElement;
  let card=null, nextCard=null, x=0, y=0, frame=0;

  function clearCard() {
    if(!card) return;
    for(const key of ['--tilt-x','--tilt-y','--yaw','--pitch']) card.style.removeProperty(key);
    card=null;
  }
  function reset() {
    cancelAnimationFrame(frame); frame=0; nextCard=null; clearCard();
    for(const key of ['--foil-y','--foil-x','--gaze-x','--gaze-y']) root.style.removeProperty(key);
  }
  function draw() {
    frame=0;
    if(card!==nextCard) clearCard();
    card=nextCard;
    const nx=x/window.innerWidth-.5, ny=y/window.innerHeight-.5;
    root.style.setProperty('--foil-y',(nx*35).toFixed(1)+'deg');
    root.style.setProperty('--foil-x',(-ny*25).toFixed(1)+'deg');
    root.style.setProperty('--gaze-x',(nx*5).toFixed(1)+'px');
    root.style.setProperty('--gaze-y',(ny*3).toFixed(1)+'px');
    if(!card) return;
    const box=card.getBoundingClientRect();
    const dx=clamp((x-box.left)/box.width)-.5, dy=clamp((y-box.top)/box.height)-.5;
    card.style.setProperty('--tilt-x',(-dy*8).toFixed(2)+'deg');
    card.style.setProperty('--tilt-y',(dx*9).toFixed(2)+'deg');
    if(card.hasAttribute('data-compact')) {
      card.style.setProperty('--yaw',(dx*18).toFixed(2)+'deg');
      card.style.setProperty('--pitch',(-dy*10).toFixed(2)+'deg');
    }
  }
  function move(event) {
    if(event.pointerType==='touch' || root.classList.contains('view-open')) return;
    x=event.clientX; y=event.clientY;
    nextCard=event.target.closest('.edit-card,.media-link,[data-compact]');
    if(!frame) frame=requestAnimationFrame(draw);
  }
  function preferences() {
    document.removeEventListener('pointermove',move);
    if(pointer.matches) document.addEventListener('pointermove',move,{passive:true});
    reset();
  }
  document.addEventListener('pointerout',event=>{if(!event.relatedTarget) reset();});
  window.addEventListener('blur',reset);
  pointer.addEventListener('change',preferences);
  preferences();
}

function setupPhotoViewer() {
  const dialog=document.getElementById('editorial-view');
  if(typeof dialog.showModal!=='function') return;
  const {photos,views}=JSON.parse(document.getElementById('editorial-data').textContent);
  const order=['portrait','makeup','hair','skin','story','ritual','visit'];
  const sheet=dialog.querySelector('.look-sheet'), image=dialog.querySelector('#view-image');
  const category=dialog.querySelector('#view-category'), title=dialog.querySelector('#view-title'), copy=dialog.querySelector('#view-copy');
  const primary=dialog.querySelector('#view-primary'), secondary=dialog.querySelector('#view-secondary');
  const credit=dialog.querySelector('#view-credit'), counter=dialog.querySelector('[data-gallery-status]');
  const closeButton=dialog.querySelector('.view-close');
  let origin=null, current=0, down=null, closing=0;

  function setAction(anchor,action) {
    anchor.href=action.href;
    anchor.querySelector('span').textContent=action.label;
    if(new URL(anchor.href).origin !== location.origin) {
      anchor.target='_blank'; anchor.rel='noopener noreferrer';
    } else {
      anchor.removeAttribute('target'); anchor.removeAttribute('rel');
    }
  }
  function display(key) {
    const item=views[key], photo=photos[item.image];
    current=order.findIndex(id=>views[id].image===item.image);
    image.alt=photo.alt;
    image.width=photo.width; image.height=photo.height;
    image.sizes='(max-width: 700px) 92vw, 490px';
    image.srcset='/assets/photography/'+item.image+'-640.webp 640w, /assets/photography/'+item.image+'-1280.webp 1280w';
    image.src='/assets/photography/'+item.image+'-1280.webp';
    category.textContent=item.category; title.textContent=item.title; copy.textContent=item.copy;
    credit.textContent=photo.author; credit.href=photo.source;
    setAction(primary,item.primary); setAction(secondary,item.secondary);
    counter.textContent='Photograph '+(current+1)+' of '+order.length;
  }
  function change(delta) {
    display(order[(current+delta+order.length)%order.length]);
    if(!reduced.matches) image.animate([{opacity:.45,transform:'scale(.98)'},{opacity:1,transform:'none'}],{duration:190,easing:'ease-out'});
  }
  function open(key,opener,event) {
    if(dialog.open || !views[key]) return;
    origin=opener;
    display(key);
    sheet.style.setProperty('--opening-x',event.clientX ? clamp(event.clientX/window.innerWidth)*100+'%' : '50%');
    sheet.style.setProperty('--opening-y',event.clientY ? clamp(event.clientY/window.innerHeight)*100+'%' : '50%');
    document.documentElement.classList.add('view-open');
    dialog.showModal(); dialog.scrollTop=0;
    closeButton.focus({preventScroll:true});
  }
  function dismiss(instant=false,restore=true) {
    if(!dialog.open) return;
    if(closing && !instant) return;
    function finish() {
      clearTimeout(closing); closing=0;
      if(dialog.open) dialog.close();
      dialog.classList.remove('closing');
      document.documentElement.classList.remove('view-open');
      if(restore && origin?.isConnected) origin.focus({preventScroll:true});
      origin=null;
    }
    if(instant || reduced.matches) finish();
    else { dialog.classList.add('closing'); closing=setTimeout(finish,150); }
  }

  // A section click and its keyboard equivalent share a destination. Existing
  // navigation, form controls, map controls, text selection and drags keep their actions.
  const keyboardOpeners=new Map();
  for(const area of document.querySelectorAll('[data-view-area]')) {
    const key=area.dataset.viewArea;
    let trigger=[...area.querySelectorAll('[data-open-view]')].find(el=>el.dataset.openView===key && el.closest('[data-view-area]')===area);
    if(!trigger) {
      trigger=document.createElement('button'); trigger.type='button';
      trigger.className='area-key'; trigger.dataset.openView=key;
      trigger.setAttribute('aria-haspopup','dialog'); trigger.textContent='View '+views[key].category.toLowerCase()+' details';
      area.prepend(trigger);
    }
    keyboardOpeners.set(area,trigger);
  }
  document.addEventListener('pointerdown',event=>{down={x:event.clientX,y:event.clientY};},{passive:true});
  document.addEventListener('click',event=>{
    if(event.defaultPrevented || event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target=event.target;
    if(dialog.open || target.closest('dialog,[data-no-overlay]')) return;
    const explicit=target.closest('[data-open-view]'), area=target.closest('[data-view-area]');
    if(!explicit && (!area || event.detail===0 || target.closest('a,button,input,select,textarea,label,summary,details,[contenteditable="true"]'))) return;
    if(event.detail!==0 && down && Math.hypot(event.clientX-down.x,event.clientY-down.y)>9) return;
    if(!explicit && !window.getSelection()?.isCollapsed) return;
    event.preventDefault();
    open(explicit?.dataset.openView || area.dataset.viewArea,explicit || keyboardOpeners.get(area),event);
  });
  closeButton.addEventListener('click',()=>dismiss());
  dialog.addEventListener('cancel',event=>{event.preventDefault();dismiss();});
  dialog.addEventListener('click',event=>{
    if(event.target===dialog) {dismiss();return;}
    const anchor=event.target.closest('a[href]');
    if(anchor && !anchor.target && !event.metaKey && !event.ctrlKey) dismiss(true,false);
  });
  dialog.querySelector('[data-view-prev]').addEventListener('click',()=>change(-1));
  dialog.querySelector('[data-view-next]').addEventListener('click',()=>change(1));
  dialog.addEventListener('keydown',event=>{
    if(event.key==='ArrowLeft' || event.key==='ArrowRight') {
      event.preventDefault(); change(event.key==='ArrowLeft' ? -1 : 1);
    }
  });
  window.addEventListener('pagehide',()=>dismiss(true,false));
}

function setupPageArrival() {
  if ('onpagereveal' in window && 'onpageswap' in window) return;
  // Browsers without cross-document view transitions keep ordinary link
  // navigation and animate the incoming page after a same-site link.
  const key='mathrushree-next-page';
  try {
    const next=sessionStorage.getItem(key);
    sessionStorage.removeItem(key);
    if(next===location.pathname && !reduced.matches) document.documentElement.classList.add('page-arrival');
    document.addEventListener('click',event=>{
      const anchor=event.target.closest('a[href]');
      if(!anchor || event.defaultPrevented || event.button>0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || anchor.target || anchor.hasAttribute('download')) return;
      const url=new URL(anchor.href);
      if(url.origin===location.origin && url.pathname!==location.pathname) sessionStorage.setItem(key,url.pathname);
    });
  } catch { /* Navigation also works with browser storage disabled. */ }
  window.addEventListener('pageshow',event=>{if(event.persisted) document.documentElement.classList.remove('page-arrival');});
}

function setupEnquiry() {
  const anchor = document.getElementById('enquiry-link');
  if (!anchor) return;
  const fields = document.querySelector('[data-enquiry-fields]');
  const topic = document.getElementById('topic');
  const day = document.getElementById('day');
  const error = document.getElementById('day-error');
  const dateFormat = new Intl.DateTimeFormat('en-IN', {day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  const localFormat = new Intl.DateTimeFormat('en-CA', {year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Asia/Kolkata'});

  function update() {
    const today = localFormat.formatToParts(new Date());
    const part = type => today.find(value => value.type === type).value;
    day.min = [part('year'),part('month'),part('day')].join('-');
    const invalid = !day.validity.valid;
    error.hidden = !invalid;
    day.setAttribute('aria-invalid', String(invalid));
    if (invalid) day.setAttribute('aria-describedby', 'day-error');
    else day.removeAttribute('aria-describedby');
    let message = topic.value || anchor.dataset.general;
    if (day.value && !invalid) message += ' My preferred day is ' + dateFormat.format(new Date(day.value + 'T12:00:00Z')) + '.';
    anchor.href = 'https://wa.me/' + anchor.dataset.phone + '?text=' + encodeURIComponent(message);
    return !invalid;
  }
  topic.addEventListener('change', update);
  day.addEventListener('input', update);
  day.addEventListener('change', update);
  anchor.addEventListener('click', event => {
    if (!update()) {
      event.preventDefault();
      day.focus();
    }
  });
  window.addEventListener('pageshow', update);
  update();
  fields.hidden = false;
}

function setupMap() {
  const load = document.querySelector('[data-load-map]');
  if (!load) return;
  load.hidden = false;
  load.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    const url = new URL('https://maps.google.com/maps');
    url.searchParams.set('q', 'Nirmal, Telangana 504106, India');
    url.searchParams.set('z', '12');
    url.searchParams.set('output', 'embed');
    frame.src = url.href;
    frame.title = 'Map of the Nirmal area, Telangana 504106';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    frame.allowFullscreen = true;
    document.querySelector('[data-map-shell]').replaceChildren(frame);
    frame.focus();
  });
}

setupNavigation();
setupEnquiry();
setupMap();
setupChapters();
setupPointerDepth();
setupPhotoViewer();
setupPageArrival();

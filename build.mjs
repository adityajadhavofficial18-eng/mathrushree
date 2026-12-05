import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { photographs } from './photographs.mjs';

// The site is static. Rebuild the four documents with "node build.mjs".
const output = fileURLToPath(new URL('./dist/', import.meta.url));
const business = {
  name: 'Mathrushree Beauty Parlour',
  phone: '919908962572',
  prettyPhone: '+91 99089 62572',
  area: 'Nirmal, Telangana 504106, India',
};
const generalMessage = 'Hello Mathrushree Beauty Parlour! I would like to enquire about an appointment in Nirmal. Could you share the available services and timings?';
const locationMessage = 'Hello Mathrushree Beauty Parlour! Could you please share your exact location pin and a nearby landmark in Nirmal?';
const wa = (message) => 'https://wa.me/' + business.phone + '?text=' + encodeURIComponent(message);
const mapURL = 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(business.area);
const nav = [
  ['Home', '/'], ['Services', '/services/'], ['Our story', '/about/'], ['Visit us', '/visit/'],
];
const interests = [
  {
    id: 'makeup', name: 'Makeup',
    short: 'Everyday and occasion looks.',
    title: 'A look for the occasion.',
    detail: 'A soft rose lip, a defined eye, or a look to go with your outfit. Tell us about the occasion and the finish you like. Ask which makeup options are available for your date.',
    message: 'Hello Mathrushree Beauty Parlour! Do you offer makeup for my occasion? I would like to ask about looks, pricing and available times.',
  },
  {
    id: 'hair', name: 'Hair styling',
    short: 'Texture, braids and occasion styles.',
    title: 'A style that feels like you.',
    detail: 'Share your hair length, how you usually wear it, and any reference you love. Ask about a soft braid, a jasmine bun, or the hairstyle you have in mind.',
    message: 'Hello Mathrushree Beauty Parlour! I would like to ask which hair styling options you offer, the price and when I could visit.',
  },
  {
    id: 'skin', name: 'Skin care',
    short: 'Facial and skin-care enquiries.',
    title: 'Time for skin care.',
    detail: 'If you are considering a facial or a beauty-care visit, ask which options the parlour offers, what each one includes, and how much time to set aside.',
    message: 'Hello Mathrushree Beauty Parlour! Could you tell me which facial or skin-care services are available, the prices and appointment timings?',
  },
];

const paths = {
  arrow: '<path d="M6 18 18 6M7 6h11v11"/>',
  right: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
  left: '<path d="M21 12H4m6 6-6-6 6-6"/>',
  expand: '<path d="M14.5 3.5h6v6m0-6-6.7 6.7M9.5 20.5h-6v-6m0 6 6.7-6.7"/>',
  down: '<path d="M12 4v16m-6-6 6 6 6-6"/>',
  menu: '<path d="M3 7h18M7 12h14M3 17h18"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  pin: '<path d="M19.2 9.7c0 5.1-7.2 11.1-7.2 11.1S4.8 14.8 4.8 9.7a7.2 7.2 0 1 1 14.4 0Z"/><circle cx="12" cy="9.6" r="2.3"/>',
  phone: '<path d="m6 3 3.1 4.9-2 2.2c1.6 3 3.1 4.5 6.2 6.1l2.2-1.9 4.8 3.1-.7 3c-.3.9-3.2 1.2-6.1-.1A20.9 20.9 0 0 1 3.7 10.4c-1.3-2.9-1-5.7-.1-6Z"/>',
  whatsapp: '<path d="M20.7 11.6a8.6 8.6 0 0 1-12.8 7.5L3 20.5l1.4-4.8A8.6 8.6 0 1 1 20.7 11.6Z"/><path d="M8.4 7.4c-.6.1-1 .8-1 1.5 0 2.4 3.2 5.8 5.9 6.4.9.2 2 0 2.4-.8l.3-.8-2.4-1.1-.8 1c-1.3-.5-2.4-1.4-3.1-2.8l.7-.9-1.1-2.4Z" stroke-width="1.2"/>',
  turn: '<path d="M4.1 9a8 8 0 1 1-.1 6M4 4v5.2h5.2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  compass: '<circle cx="12" cy="12" r="8.5"/><path d="m15.4 8.6-2.2 4.6-4.6 2.2 2.2-4.6Z"/>',
};
const icon = (name) => `<svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
// A jasmine blossom drawn for this wordmark.
const flower = '<svg class="blossom" aria-hidden="true" focusable="false" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="1.45"><path d="M30 29C19 21 22 11 30 4c8 7 11 17 0 25Z"/>' +
  [60,120,180,240,300].map(deg => `<path transform="rotate(${deg} 30 30)" d="M30 29C19 21 22 11 30 4c8 7 11 17 0 25Z"/>`).join('') +
  '<circle cx="30" cy="30" r="3.4" fill="currentColor" stroke="none"/></svg>';
const escaped = (value) => value.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const link = (href, content, classes, extra = '') => `<a href="${href}" class="${classes}" ${extra}>${content}</a>`;
const ext = 'target="_blank" rel="noopener noreferrer"';
const chat = (label = 'Book on WhatsApp', message = generalMessage, style = 'button primary') =>
  link(wa(message), icon('whatsapp') + '<span>' + label + '</span>' + icon('arrow'), style, ext);
const textLink = (label, href, name = 'right') => link(href, '<span>' + label + '</span>' + icon(name), 'text-link');
const brand = () => link('/', flower + '<span class="wordmark"><span>Mathrushree</span><small>Beauty Parlour</small></span>', 'brand', 'aria-label="Mathrushree Beauty Parlour, home"');
const navLinks = (url) => nav.map(([label, href]) => `<a href="${href}"${url===href ? ' aria-current="page"' : ''}>${label}</a>`).join('');
const photoPath = (id, width=1280) => `/assets/photography/${id}-${width}.webp`;
function picture(id, sizes = '(max-width: 650px) 88vw, 32vw', eager = false) {
  const {alt,width,height} = photographs[id];
  return `<img src="${photoPath(id)}" srcset="${photoPath(id,640)} 640w, ${photoPath(id)} 1280w" sizes="${sizes}" width="${width}" height="${height}" alt="${escaped(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async">`;
}
const photoLink = (id,view,classes,label,sizes,eager=false) => link(photoPath(id),
  picture(id,sizes,eager)+'<span class="enlarge-image">'+icon('expand')+'</span>',
  'media-link '+classes,`data-open-view="${view}" aria-haspopup="dialog" aria-label="${escaped(label)}"`);
const sectionButton = (key,label,href) => link(href,icon('plus')+'<span>'+label+'</span>','section-detail',`data-open-view="${key}" aria-haspopup="dialog"`);
const header = (url) => `<a class="skip" href="#main">Skip to content</a><header class="site-header">
  <div class="container nav-shell">${brand()}<nav class="desktop-nav" aria-label="Main navigation">${navLinks(url)}</nav>
  <div class="header-actions">${link(wa(generalMessage), icon('whatsapp')+'<span>Book a visit</span>', 'header-book', ext + ' aria-label="Book a visit on WhatsApp"')}
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-navigation" aria-label="Open navigation">${icon('menu')}${icon('close')}</button>
  </div></div><nav id="mobile-navigation" class="mobile-nav" aria-label="Mobile navigation">${navLinks(url)}</nav><div class="reading-progress" aria-hidden="true"></div></header>`;
const footer = () => `<footer class="site-footer" data-view-area="visit"><div class="container footer-top"><div>${brand()}<p>A beauty parlour for women and girls.</p></div>
  <div class="footer-column"><h2>Explore</h2>${nav.map(([label,href]) => link(href,label,'')).join('')}</div>
  <div class="footer-column"><h2>Contact</h2>${link('tel:+'+business.phone,business.prettyPhone,'')}${link(wa(generalMessage),'WhatsApp '+icon('arrow'),'',ext)}${link(mapURL,'Nirmal, Telangana 504106 '+icon('arrow'),'',ext)}</div>
  </div><div class="container footer-base"><span>© Mathrushree Beauty Parlour</span><a href="#top">Back to top <span aria-hidden="true">↑</span></a></div></footer>`;
const eyebrow = (text) => `<p class="eyebrow"><span aria-hidden="true"></span>${text}</p>`;
const pageIntro = (label,title,body) => `<div class="page-intro">${eyebrow(label)}<h1>${title}</h1><p class="intro-text">${body}</p></div>`;
const hero = () => `<section id="portrait" class="portrait-sequence" data-view-area="portrait" aria-labelledby="home-title"><div class="cover-frame">
  <div class="cover-camera" aria-hidden="true"><div class="cover-plate"><picture>
    <source media="(max-width: 700px)" srcset="/assets/photography/cover-phone.webp">
    <img src="/assets/photography/cover-2000.webp" srcset="/assets/photography/cover-1100.webp 1100w, /assets/photography/cover-2000.webp 2000w" sizes="(max-width: 700px) 100vw, 74vw" width="2000" height="2031" alt="" fetchpriority="high" decoding="async">
  </picture></div></div><div class="cover-wash"></div>
  <div class="container cover-layout"><div class="cover-copy"><div class="cover-type">
    ${eyebrow('Nirmal, Telangana')}
    <h1 id="home-title">Beauty in<br>your own <em>light.</em></h1>
    <p>A beauty parlour exclusively for women and girls. Come with a look in mind, or ask us where to start.</p>
  </div><div class="cover-actions">${chat('Book on WhatsApp')}${textLink('Explore services','#services','down')}</div></div>
  <div class="cover-foot"><span class="tenure">${flower} 10 years of experience</span>
    ${link(photoPath('profile'),icon('expand')+'<span>View portrait</span>','photo-hotspot','data-open-view="portrait" aria-haspopup="dialog"')}</div></div>
</div></section>`;
const editCard = (item,index) => `<div class="print-wrap" style="--side:${index-1}"><a class="edit-card" href="/services/#${item.id}" data-open-view="${item.id}" aria-haspopup="dialog" aria-label="View ${item.name.toLowerCase()} details">
  <div class="card-image">${picture(item.id,'(max-width: 650px) 85vw, 29vw')}</div>
  <div class="print-caption"><div><h3>${item.name}</h3><p>${item.short}</p></div><span class="circle-arrow">${icon('plus')}</span></div></a></div>`;
const edits = () => `<section id="services" class="section collection" data-view-area="collection"><div class="container">
  <div class="section-heading"><div>${eyebrow('Service enquiries')}<h2>The beauty <em>edit.</em></h2></div>${textLink('View all services','/services/','arrow')}</div>
  <div class="edit-grid" data-print-deck>${interests.map(editCard).join('')}</div>
  ${sectionButton('collection','Explore the edit','/services/')}
</div></section>`;
const compact = () => {
  const rim = (count) => Array.from({length:count}, (_,i) => `<i class="rim-layer" style="--z:${i}px"></i>`).join('');
  return `<figure class="compact-stage" data-compact data-view-area="ritual" data-open="true" aria-label="Interactive three-dimensional powder compact">
    <div class="compact-shadow" aria-hidden="true"></div>
    <div class="compact-viewport" aria-hidden="true"><div class="compact-body">
      <div class="compact-tray">${rim(12)}<div class="tray-face"><div class="powder">${flower}</div></div><div class="compact-catch"></div></div>
      <div class="compact-hinge"><div class="compact-lid">${rim(7)}
        <div class="lid-back"><div class="enamel-ring"><span>M</span>${flower}</div></div>
        <div class="lid-inside"><div class="mirror-glass"><div class="mirror-reflection"></div><div class="mirror-shine"></div></div></div></div></div>
    </div></div><figcaption class="compact-controls">${sectionButton('ritual','The vanity mirror','/about/#your-appointment')}<button type="button" class="compact-toggle" hidden>${icon('turn')}<span>Close mirror</span></button></figcaption>
  </figure>`;
};
const homeStory = () => `<section id="our-story" class="home-story section" data-view-area="story"><div class="container story-split">${compact()}<div class="story-copy">
  ${eyebrow('About Mathrushree')}<h2>A decade<br>in <em>beauty.</em></h2>
  <p>Mathrushree brings ten years of beauty experience to Nirmal. Whether you have a reference photo or just a colour in mind, there’s room to start with a conversation.</p>
  ${textLink('Our story','/about/','arrow')}</div></div></section>`;
const visitStrip = () => `<section id="visit-nirmal" class="visit-strip" data-view-area="visit"><div class="container visit-strip-inner"><div>${eyebrow('Visit the parlour')}<h2>Find us in <em>Nirmal.</em></h2><p>Telangana · PIN 504106</p>${link('/visit/','<span>Plan your visit</span>'+icon('arrow'),'button primary')}</div>
  ${photoLink('brushes','visit','visit-photo','View the visit details and photograph','(max-width: 700px) 94vw, 42vw')}</div></section>`;
const home = () => hero() + edits() + homeStory() + visitStrip();
const services = () => `<section id="service-guide" class="service-intro" data-view-area="collection"><div class="container">
  ${pageIntro('Services', 'The beauty <em>edit.</em>', 'Explore a look, then ask the parlour about availability, pricing, and time for your visit.')}
  <nav class="topic-nav" aria-label="Service enquiry topics">${interests.map(s => link('#'+s.id,s.name+' '+icon('down'),'topic-link')).join('')}</nav>
  ${sectionButton('collection','View the editorial','/services/#makeup')}</div></section><div class="container service-list">${interests.map((s,i)=>`<article class="service-row" id="${s.id}" data-view-area="${s.id}">
    ${photoLink(s.id,s.id,'service-photo','View '+s.name.toLowerCase()+' photograph and details','(max-width: 720px) 92vw, 44vw',i===0)}
    <div class="service-description">${eyebrow(s.name)}<h2>${s.title}</h2><p>${s.detail}</p>${chat('Ask about '+s.name.toLowerCase(),s.message)}</div>
  </article>`).join('')}</div>${visitStrip()}`;
const about = () => `<section id="story" class="about-lead" data-view-area="story"><div class="container about-lead-grid">
  ${pageIntro('Our story', 'Ten years<br>in <em>beauty.</em>', 'Mathrushree Beauty Parlour is a space for women and girls in Nirmal, Telangana. We bring a decade of experience in beauty care to each conversation.')}
  ${photoLink('second-portrait','story','about-photo','View the second studio portrait','(max-width: 720px) 96vw, 48vw',true)}
  </div></section><section id="your-appointment" class="section about-details" data-view-area="ritual"><div class="container story-split">${compact()}<div class="story-copy">${eyebrow('Your appointment')}<h2>It starts with<br><em>your idea.</em></h2>
  <ol class="steps"><li><strong>Share your look.</strong><span>Tell us about the occasion, your usual style, or a photo you like.</span></li><li><strong>Ask for the details.</strong><span>Check which options are available and what they cost.</span></li><li><strong>Plan your visit.</strong><span>Agree on a time and ask for the parlour’s exact location pin.</span></li></ol>
  ${chat('Chat with the parlour')}</div></div></section>${visitStrip()}`;
const faq = [
  ['Who can book a visit?', 'Mathrushree Beauty Parlour is exclusively for women and girls.'],
  ['How do I check the price and timings?', 'Message the parlour with the service or look you have in mind. Ask for the price and agree on a time directly in the chat.'],
  ['How do I find the entrance?', 'Ask for the exact location pin and a nearby landmark on WhatsApp before travelling. The area map covers Nirmal, PIN 504106.'],
];
const visit = () => `<section id="appointment" class="visit-lead section" data-view-area="booking"><div class="container visit-grid">
  <div>${pageIntro('Visit us', 'Plan your <em>visit.</em>', 'Tell us what you have in mind. The parlour will confirm the service, price, and appointment time with you on WhatsApp.')}
  <a class="phone-contact" href="tel:+${business.phone}">${icon('phone')}<span>${business.prettyPhone}</span></a>
  ${photoLink('powders','booking','booking-photo','View the beauty still life and appointment details','(max-width: 700px) 92vw, 42vw',true)}</div>
  <div class="enquiry-panel" id="enquiry" data-no-overlay><h2>Your enquiry</h2><div data-enquiry-fields hidden>
    <label for="topic">What would you like to ask about?</label><select id="topic"><option value="">General appointment</option>${interests.map(s=>`<option value="${escaped(s.message)}">${s.name}</option>`).join('')}<option value="${escaped(locationMessage)}">Exact location</option></select>
    <label for="day">Preferred day <span>(optional)</span></label><input id="day" type="date"><p class="field-error" id="day-error" hidden>Choose today or a future date, or leave the day empty.</p>
    </div><a class="button primary" id="enquiry-link" data-phone="${business.phone}" data-general="${escaped(generalMessage)}" href="${wa(generalMessage)}" ${ext}>${icon('whatsapp')}<span>Continue to WhatsApp</span>${icon('arrow')}</a>
    <p class="fine-print">You can edit the message before sending it.</p></div>
  </div></section><section class="location-section" id="location" data-view-area="location"><div class="container location-grid">
  <div class="location-copy">${eyebrow('Location')}<h2>Nirmal,<br><em>Telangana.</em></h2><p class="location-address">Nirmal, Telangana 504106, India</p><p>The map shows the Nirmal area. Message us for the parlour’s exact pin and a nearby landmark.</p>
  ${chat('Ask for the exact pin',locationMessage,'button light')}</div>
  <div class="map-card" data-no-overlay><div class="map-shell" data-map-shell><div class="map-placeholder">
    <div class="map-symbol" aria-hidden="true">${icon('compass')}</div><h3>Nirmal area map</h3><p>Telangana · 504106</p>
    <button type="button" class="small-button" data-load-map hidden>Load area map ${icon('right')}</button></div></div>
    ${link(mapURL,'<span>Open Nirmal in Google Maps</span>'+icon('arrow'),'map-external',ext)}</div></div>
  </section><section id="visit-questions" class="faq-section section" data-view-area="visit"><div class="container faq-layout"><div><h2>Before your <em>visit.</em></h2>${sectionButton('visit','Visit details','/visit/#location')}</div>
  <div class="questions">${faq.map(([q,a])=>`<details><summary>${q}${icon('plus')}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;

const pages = [
  {dir:'',url:'/',title:'Mathrushree Beauty Parlour | Nirmal',description:'A beauty parlour exclusively for women and girls in Nirmal, Telangana, with ten years of experience. Enquire on WhatsApp and plan your visit.',body:home},
  {dir:'services',url:'/services/',title:'Beauty Service Enquiries | Mathrushree Beauty Parlour, Nirmal',description:'Ask Mathrushree Beauty Parlour in Nirmal about makeup, hair styling and skin care. Enquire about available options, prices and appointments on WhatsApp.',body:services},
  {dir:'about',url:'/about/',title:'Our Story | Mathrushree Beauty Parlour, Nirmal',description:'Meet Mathrushree Beauty Parlour in Nirmal. Ten years of beauty experience, exclusively for women and girls.',body:about},
  {dir:'visit',url:'/visit/',title:'Visit & WhatsApp Booking | Mathrushree Beauty Parlour, Nirmal',description:'Contact Mathrushree Beauty Parlour on +91 99089 62572. View the Nirmal 504106 area map and request the exact parlour location on WhatsApp.',body:visit},
];
const chapters = {
  '/': [['portrait','The portrait'],['services','The beauty edit'],['our-story','Our story'],['visit-nirmal','Visit the parlour']],
  '/services/': [['service-guide','Service guide'],...interests.map(s=>[s.id,s.name]),['visit-nirmal','Visit the parlour']],
  '/about/': [['story','Our story'],['your-appointment','Your appointment'],['visit-nirmal','Visit the parlour']],
  '/visit/': [['appointment','Your enquiry'],['location','Location'],['visit-questions','Visit questions']],
};
function chapterNavigation(url) {
  const sections = chapters[url];
  return `<nav class="chapter-rail" aria-label="On this page" hidden><div class="rail-track" aria-hidden="true"><span class="foil-marker">${flower}</span></div>
    ${sections.map(([id,label])=>`<a href="#${id}" aria-label="${label}"><i aria-hidden="true"></i><span aria-hidden="true">${label}</span></a>`).join('')}</nav>`;
}
const visitAction = {label:'Plan your visit',href:'/visit/#enquiry'};
const generalAction = {label:'Enquire on WhatsApp',href:wa(generalMessage)};
const pinAction = {label:'Ask for the exact pin',href:wa(locationMessage)};
const galleryViews = {
  portrait: {image:'profile',category:'The portrait',title:'In profile.',copy:'A slick bun, a plum lip and a gold earring. Save the details you like, or share a reference when you enquire.',primary:generalAction,secondary:{label:'Explore services',href:'/services/'}},
  collection: {image:'powders',category:'Service enquiries',title:'The beauty edit.',copy:'Explore makeup, hair styling and skin care. Choose a look to ask about the options, the time it takes and the price for your visit.',primary:{label:'View all services',href:'/services/#makeup'},secondary:generalAction},
  ...Object.fromEntries(interests.map(s=>[s.id,{image:s.id,category:'Beauty enquiries',title:s.name,copy:s.detail,primary:{label:'Ask about '+s.name.toLowerCase(),href:wa(s.message)},secondary:{label:'View the service guide',href:'/services/#'+s.id}}])),
  story: {image:'second-portrait',category:'About Mathrushree',title:'Ten years in beauty.',copy:'Mathrushree is a beauty parlour for women and girls in Nirmal. Bring a reference photo, a favourite colour or a question about the look you want.',primary:{label:'Read our story',href:'/about/'},secondary:generalAction},
  ritual: {image:'powders',category:'At the vanity',title:'The finishing touch.',copy:'A shade on the worktable can look different on skin. If you have a favourite lip or cheek colour, take a photograph of it to your beauty appointment.',primary:{label:'Ask about makeup',href:wa(interests[0].message)},secondary:{label:'Plan your first visit',href:'/about/#your-appointment'}},
  visit: {image:'brushes',category:'Visit the parlour',title:'A visit to Nirmal.',copy:'Mathrushree welcomes women and girls in Nirmal, Telangana 504106. Message the parlour to agree on a time and ask for its exact entrance pin.',primary:visitAction,secondary:pinAction},
  booking: {image:'powders',category:'Your appointment',title:'Plan your visit.',copy:'Choose the service you want to ask about and, if you have one in mind, your preferred day. The parlour confirms the details in your WhatsApp conversation.',primary:visitAction,secondary:generalAction},
  location: {image:'brushes',category:'Location',title:'Nirmal, Telangana.',copy:'The area map covers PIN 504106. Before travelling, ask the parlour for the exact location pin and a nearby landmark.',primary:pinAction,secondary:{label:'Open Nirmal in Maps',href:mapURL.replaceAll('&amp;','&')}},
};
const dialogData = JSON.stringify({views:galleryViews,photos:photographs}).replaceAll('<','\\u003c');
const viewer = () => `<dialog id="editorial-view" class="look-dialog" aria-labelledby="view-title" aria-describedby="view-copy">
  <div class="look-sheet"><button class="view-close" type="button" aria-label="Close details" autofocus>${icon('close')}</button>
    <figure class="view-photo"><div class="view-photo-mount"><img id="view-image" alt=""></div><figcaption>Editorial photograph by <a id="view-credit" ${ext}></a></figcaption></figure>
    <div class="view-info"><p class="eyebrow" id="view-category"></p><h2 id="view-title"></h2><p id="view-copy"></p>
      <div class="view-actions"><a class="button primary" id="view-primary"><span></span>${icon('arrow')}</a><a class="text-link" id="view-secondary"><span></span>${icon('right')}</a></div>
      <div class="view-pager"><button type="button" data-view-prev aria-label="Previous photograph">${icon('left')}</button><span data-gallery-status aria-live="polite"></span><button type="button" data-view-next aria-label="Next photograph">${icon('right')}</button></div>
    </div>
  </div></dialog><script type="application/json" id="editorial-data">${dialogData}</script>`;
const schema = JSON.stringify({'@context':'https://schema.org','@type':'BeautySalon',name:business.name,telephone:'+'+business.phone,areaServed:'Nirmal',address:{'@type':'PostalAddress',addressLocality:'Nirmal',addressRegion:'Telangana',postalCode:'504106',addressCountry:'IN'}});
for (const page of pages) {
  const dir = join(output,page.dir);
  mkdirSync(dir,{recursive:true});
  writeFileSync(join(dir,'index.html'),`<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#5b0c29">
<title>${escaped(page.title)}</title><meta name="description" content="${escaped(page.description)}"><meta property="og:type" content="website"><meta property="og:title" content="${escaped(page.title)}"><meta property="og:description" content="${escaped(page.description)}">
<link rel="icon" href="/assets/blossom.svg" type="image/svg+xml"><link rel="preload" as="font" type="font/woff2" href="/assets/fonts/instrument-sans-normal-500.woff2" crossorigin><link rel="stylesheet" href="/assets/site.css"><script src="/assets/site.js" defer></script>${page.url==='/' ? '<script type="application/ld+json">'+schema+'</script>' : ''}</head>
<body id="top" class="page-${page.dir||'home'}">${header(page.url)}<main id="main">${page.body()}</main>${footer()}${chapterNavigation(page.url)}${viewer()}</body></html>\n`);
}
writeFileSync(join(output,'assets/blossom.svg'), flower.replace('<svg class="blossom" aria-hidden="true" focusable="false"', '<svg xmlns="http://www.w3.org/2000/svg"').replaceAll('currentColor','#5b0c29'));

import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight,ArrowUp,Menu,X,Scale,Landmark,Clock3,CheckCircle2,Check,BriefcaseBusiness,Globe,Feather,Cpu,FileCheck2,Stethoscope} from 'lucide-react';
import edits from './edits.json';
import {translations} from './i18n';
import {contact,prices,paymentMethods,brandLogo} from './data';
import '@fontsource-variable/manrope';
import './style.css';
import {HeroFlow, FlagRibbon} from './HeroFlow';
import WorldGlobe from './WorldGlobe';
import './premium.css';
import './iteration2.css';
import './final-overrides.css';
import LegalArt from './LegalArt';

// ============================================================
// 1. LANGUAGE & PAGE SETTINGS
// Three real URLs: / (Russian), /en/ (English), /az/ (Azerbaijani).
// ============================================================
const path=window.location.pathname;
const lang=path.startsWith('/en')?'en':path.startsWith('/az')?'az':'ru';
const t={...translations[lang], ...edits[lang]};
const city={ru:'Баку, Азербайджан',en:'Baku, Azerbaijan',az:'Bakı, Azərbaycan'}[lang];
const ownerName={ru:'Заур Байрамов',en:'Zaur Bayramov',az:'Zaur Bayramov'}[lang];
const siteEmail='office@azeperevod.com';
const labels=['AZ','EN','RU'];
const languageLinks=['/az/','/en/','/'];
const ids=['top','services','about','prices','why','contact'];
const serviceIcons=[Scale,Globe,Landmark,Feather,Cpu,FileCheck2,Stethoscope,BriefcaseBusiness];
const startYear=2016;
const currentYear=Math.max(2027,new Date().getFullYear());
const year=currentYear>startYear?`${startYear}–${currentYear}`:`${startYear}`;

const pricesByLang = {
  ru: [
    ['Азербайджанский', '350 руб./стр.', '400 руб./стр.'],
    ['Азербайджанский — художественный, IT, технический и медицинский перевод', '550 руб./стр.', '600 руб./стр.'],
    ['Английский, испанский, итальянский, немецкий, украинский, французский', '350 руб./стр.', '400 руб./стр.'],
    ['Болгарский, грузинский, казахский, киргизский, латышский, литовский, польский, таджикский, турецкий, туркменский, узбекский, чешский, эстонский', '450 руб./стр.', '500 руб./стр.'],
    ['Боснийский, венгерский, голландский, греческий, датский, македонский, норвежский, португальский, румынский, сербский, словацкий, словенский, финский, хорватский, шведский', '500 руб./стр.', '550 руб./стр.'],
    ['Албанский, арабский, вьетнамский, иврит, индонезийский, каталанский, китайский, корейский, лезгинский, малайский, монгольский, непальский, тайский, татарский, фарси, хинди, японский', '800 руб./стр.', '900 руб./стр.'],
  ],
  en: [
    ['Azerbaijani', 'From €18 / $20', 'From €18 / $20'],
    ['Azerbaijani — literary, IT, technical, and medical translation', 'From €22 / $24', 'From €24 / $26'],
    ['French, German, Italian, Russian, Spanish, Ukrainian', 'From €15 / $16', 'From €16 / $18'],
    ['Bulgarian, Czech, Estonian, Georgian, Kazakh, Kyrgyz, Latvian, Lithuanian, Polish, Tajik, Turkish, Turkmen, Uzbek', 'From €18 / $20', 'From €18 / $20'],
    ['Bosnian, Croatian, Danish, Dutch, Finnish, Greek, Hungarian, Macedonian, Norwegian, Portuguese, Romanian, Serbian, Slovak, Slovenian, Swedish', 'From €20 / $22', 'From €22 / $24'],
    ['Albanian, Arabic, Catalan, Chinese, Farsi, Hebrew, Hindi, Indonesian, Japanese, Korean, Lezgian, Malay, Mongolian, Nepali, Tatar, Thai, Vietnamese', 'From €24 / $26', 'From €26 / $28'],
  ],
  az: [
    ['Rus dili', '8 AZN-dən', '9 AZN-dən'],
    ['Rus dili — bədii, IT, texniki və tibbi tərcümə', '12 AZN-dən', '13 AZN-dən'],
    ['Alman, fransız, ingilis, ispan, italyan, ukrayna', '8 AZN-dən', '9 AZN-dən'],
    ['Bolqar, çex, eston, gürcü, latış, litva, özbək, polyak, qazax, qırğız, tacik, türk, türkmən', '10 AZN-dən', '11 AZN-dən'],
    ['Bosniya, danimarka, fin, holland, isveç, macar, makedon, norveç, portuqal, rumın, serb, slovak, sloven, xorvat, yunan', '11 AZN-dən', '12 AZN-dən'],
    ['Alban, çin, ərəb, fars, hind, indoneziya, ivrit, katalan, koreya, ləzgi, malay, monqol, nepal, tay, tatar, vyetnam, yapon', '17 AZN-dən', '19 AZN-dən'],
  ],
};

function LinkedInIcon(){
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
    </svg>
  );
}

function VKIcon(){
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm.4 5.3c.12 5.32 2.78 8.52 7.44 8.52h.27v-3.04c1.71.17 3 1.42 3.52 3.04h2.52c-.66-2.39-2.38-3.71-3.45-4.23 1.07-.62 2.59-2.14 2.95-4.29h-2.29c-.5 1.76-1.97 3.36-3.25 3.5V8.3h-2.29v6.1c-1.31-.33-2.95-1.91-3.02-6.1H5.4z"/>
    </svg>
  );
}

function FacebookIcon(){
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3.6v-6.96h2.33l.35-2.71h-2.68V9.6c0-.78.22-1.32 1.35-1.32h1.44V5.85c-.25-.03-1.1-.11-2.09-.11-2.07 0-3.48 1.26-3.48 3.58v2h-2.34v2.71h2.34V21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14z"/>
    </svg>
  );
}

function Mark(){
 const [failed,setFailed]=useState(false);
 return <a href="#top" className="brand" aria-label={`Azeperevod.com — ${t.toTop}`}>
  {failed ? <span>Azeperevod.com</span> : <img className="brand-wordmark" src="/assets/logo-azeperevod.png" alt="Azeperevod.com" width="800" height="307" onError={()=>setFailed(true)}/>}
 </a>
}
function Title({eyebrow,children,light=false}){return <div className={`section-heading ${light?'light':''}`}>{eyebrow&&<span className="overline">{eyebrow}</span>}<h2>{children}</h2></div>}
function Language(){return <div className="lang-switch" aria-label="Language / Язык / Dil">{labels.map((label,i)=><a key={label} onClick={()=>{document.cookie=`aze_lang_v2=${label.toLowerCase()}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`}} href={languageLinks[i]} lang={label.toLowerCase()} className={(label.toLowerCase()===lang)?'selected':''} aria-current={label.toLowerCase()===lang?'page':undefined}><img src={`/assets/flags/${["az","gb","ru"][i]}.svg`} alt="" width="20" height="15"/><span>{label}</span></a>)}</div>}
function Header(){const [mobile,setMobile]=useState(false);
useEffect(()=>{if(!mobile)return;const close=e=>{if(e.key==='Escape')setMobile(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[mobile]);
return <header id="top" className="header"><div className="container header-in"><Mark/><nav id="primary-navigation" className={mobile?'nav nav-open':'nav'} aria-label="Main navigation">{t.nav.map((item,i)=><a onClick={()=>setMobile(false)} key={item} href={'#'+ids[i]}>{item}</a>)}</nav><div className="header-right"><Language/><button className="menu-toggle" aria-expanded={mobile} aria-controls="primary-navigation" aria-label={mobile?t.close:t.menu} onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button></div></div></header>}
function Hero(){return <section className="hero"><div className="container hero-inner"><div className="hero-copy"><h1><span>{t.heroA}</span><strong>{t.heroB}</strong></h1></div></div><FlagRibbon lang={lang}/></section>}
function Services(){return <section id="services" className="services-section section-pad"><div className="container">
 <div className="heading-flex"><Title>{t.servicesTitle}</Title></div>
 <div className="services-layout"><div className="services-grid">{t.services.map((service,i)=>{const Icon=serviceIcons[i];return <article key={service} className="service-card"><div className="service-icon"><Icon size={26} strokeWidth={1.6}/></div><h3>{service}</h3><p>{t.serviceDesc[i]}</p></article>})}</div>
 <a className="legal-feature" href="https://yuristvbaku.com/" target="_blank" rel="noopener noreferrer"><span className="overline">{t.legalTag}</span><LegalArt/><h3>{t.legalTitle}</h3><span className="legal-link">{t.legalMore}<ArrowUpRight size={18}/></span></a></div>
 </div></section>}
function About(){const aboutFactIcons=[Clock3,BriefcaseBusiness,Scale];return <section id="about" className="about-section section-pad"><div className="container about-layout"><div className="portrait-card"><img className="portrait-photo" width={1280} height={1280} src="/assets/zaur-20261211.jpg" alt={t.aboutTitle} loading="lazy" onError={e=>{e.currentTarget.parentElement.classList.add("portrait-no-photo")}}/><div className="portrait-corner"><Scale size={26}/></div></div><div className="about-copy"><div className="about-head"><Title>{t.aboutTitle}</Title><div className="about-rule" aria-hidden="true"/><div className="about-facts">{t.aboutFacts.map((fact,index)=>{const Icon=aboutFactIcons[index]||CheckCircle2;return <span key={fact} className="about-fact"><Icon size={15}/>{fact}</span>})}</div></div><div className="about-body">{t.aboutText.split("\n\n").map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div></div></div></section>}
function Prices(){
  const rows = pricesByLang[lang] || pricesByLang.ru;
  return (
    <section id="prices" className="price-section section-pad">
      <div className="container">
        <div className="heading-flex"><Title>{t.pricingTitle}</Title></div>
        <div className="table-scroll">
          <table className="price-table">
            <thead>
              <tr>
                <th>{t.priceLang}</th>
                <th>{t.priceFrom}</th>
                <th>{t.priceTo}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, fromVal, toVal]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td><span className="price-amount">{fromVal}</span></td>
                  <td><span className="price-amount">{toVal}</span></td>
                </tr>
              ))}
              {[t.handwritten, t.urgent].map(label => (
                <tr className="surcharge-row" key={label}>
                  <td>{label}</td>
                  <td colSpan={2}>{t.extraRate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="price-details">
          <div>
            <Check size={19}/>
            <span>{t.pageRule}<sup>*</sup><small className="rate-note">* {t.pricingIntro}</small></span>
          </div>
          <div>
            <Check size={19}/>
            <span>{t.discount}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
function Why(){return <section id="why" className="clients-section section-pad"><div className="container"><div className="why-wrap"><Title>{t.whyTitle}</Title><div className="why-grid">{t.why.map((description,i)=><article key={i} className="why-card"><h3>{t.whyHeadings[i]}</h3><p>{description}</p></article>)}</div></div></div></section>}
function Payments(){return <section className="payment-section" aria-labelledby="payment-title"><div className="container payment-inner"><h2 id="payment-title">{t.paymentsTitle}</h2><div className="payments-logos">{paymentMethods.map(method=><img key={method.id} className={'payment-logo payment-logo-'+method.id} src={method.src} alt={method.label} width={method.width} height={method.height} loading="lazy"/>)}</div></div></section>}
function Footer(){
 const [privacy,setPrivacy]=useState(false);
 const [accessOpen,setAccessOpen]=useState(false);
 const [termsOpen,setTermsOpen]=useState(false);
 const dialogRef=useRef(null);
 const previousFocus=useRef(null);
 const opened=privacy||accessOpen||termsOpen;
 const close=()=>{setPrivacy(false);setAccessOpen(false);setTermsOpen(false)};
 useEffect(()=>{
  if(!opened)return;
  previousFocus.current=document.activeElement;
  const previousOverflow=document.body.style.overflow;
  document.body.style.overflow='hidden';
  dialogRef.current?.querySelector('button')?.focus();
  const onKey=e=>{
   if(e.key==='Escape'){e.preventDefault();close();return}
   if(e.key!=='Tab'||!dialogRef.current)return;
   const nodes=[...dialogRef.current.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])')];
   if(!nodes.length)return;
   const first=nodes[0],last=nodes[nodes.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  };
  document.addEventListener('keydown',onKey);
  return()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow=previousOverflow;previousFocus.current?.focus?.()}
 },[opened]);
 const modalTitle=termsOpen?t.termsTitle:accessOpen?t.accessTitle:t.privacyTitle;
 const modalBody=termsOpen?t.termsBody:accessOpen?t.accessBody:t.privacyBody;
 const socialLinks=contact.social.map(social=>{
  if(social.label==='Facebook') return {...social, url:'https://www.facebook.com/zaur.bayramov.43035'};
  if(social.label==='VK' || social.label==='VKontakte') return {...social, url:'https://vk.ru/id2330444'};
  return social;
 });
 return <><footer id="footer" className="footer"><span id="contact" className="contact-anchor"/>
  <div className="container footer-layout">
   <div className="footer-logo"><Mark/></div>
   <div className="footer-address">
    <strong className="footer-name">Azeperevod</strong>
    <address>{city}<br/><a href={'https://wa.me/'+contact.phone.replace(/\D/g,'')} target="_blank" rel="noopener noreferrer">{contact.phoneLabel}</a></address>
   </div>
   <a className="footer-email" href={'mailto:'+siteEmail}>{siteEmail}</a>
   <nav className="footer-socials" aria-label={lang==='ru'?'Социальные сети':lang==='az'?'Sosial şəbəkələr':'Social media'}>{socialLinks.map(social=><a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label}>{social.label==='LinkedIn'?<LinkedInIcon/>:social.label==='Facebook'?<FacebookIcon/>:<VKIcon/>}</a>)}</nav>
   <div className="footer-policies"><button onClick={()=>setTermsOpen(true)}>{t.termsTitle}</button><button onClick={()=>setPrivacy(true)}>{lang==='ru'?'Конфиденциальность и cookies':lang==='az'?'Məxfilik və cookies':'Privacy & Cookies'}</button><button onClick={()=>setAccessOpen(true)}>{lang==='ru'?'Доступность':lang==='az'?'Əlçatanlıq':'Accessibility'}</button></div>
   <small className="footer-copyright">© {year} {ownerName}. {t.rights}</small>
  </div>
 </footer>{opened&&<div className="modal-back" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div ref={dialogRef} className="modal" role="dialog" aria-modal="true" aria-labelledby="site-dialog-title"><button className="modal-close" onClick={close} aria-label={t.close}><X size={20}/></button><h2 id="site-dialog-title">{modalTitle}</h2><div className="policy-copy">{modalBody.split("\n\n").map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div></div></div>}</>
}
function SEO(){useEffect(()=>{document.documentElement.lang=lang;const data={'@context':'https://schema.org','@type':'ProfessionalService',name:'Zaur Bayramov — AZEPEREVOD',url:'https://azeperevod.com/',email:siteEmail,telephone:contact.phone,address:{'@type':'PostalAddress',addressLocality:'Baku',addressCountry:'AZ'},availableLanguage:['Russian','Azerbaijani','English'],hasOfferCatalog:{'@type':'OfferCatalog',name:'Translation services',itemListElement:t.services.map(name=>({'@type':'OfferCatalog',name}))}};let s=document.createElement('script');s.type='application/ld+json';s.textContent=JSON.stringify(data);document.head.appendChild(s);return ()=>s.remove()},[]);return null}
function Motion(){useEffect(()=>{
 try{localStorage.removeItem('azeperevod_cookie_v1')}catch{}
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
 const elements=document.querySelectorAll('.service-card,.why-card,.price-mobile-item,.portrait-card,.references,.heading-flex');
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('motion-visible');observer.unobserve(entry.target)}
 }),{threshold:0.06,rootMargin:'0px 0px -24px 0px'});
 elements.forEach(el=>observer.observe(el));
 return ()=>observer.disconnect();
},[]);return null}
function App(){return <><SEO/><Motion/><HeroFlow/><Header/><main><Hero/><Services/><WorldGlobe lang={lang}/><About/><Prices/><Why/><Payments/></main><Footer/><BackToTop/></>}
createRoot(document.getElementById('root')).render(<App/>);

function BackToTop(){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>setVisible(!entry.isIntersecting));
  observer.observe(document.querySelector('.header'));
  return ()=>observer.disconnect();
 },[]);
 return visible ? <a className="floating-top" href="#top" aria-label={t.toTop}><ArrowUp size={23}/></a> : null;
}

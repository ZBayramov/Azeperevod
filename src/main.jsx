import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight,ArrowUp,Menu,X,Scale,Landmark,Clock3,CheckCircle2,Check,BriefcaseBusiness,Linkedin,Facebook,Gavel,AppWindow,BookOpenText,Cog,ContactRound,Stethoscope,Mails} from 'lucide-react';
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
const siteEmail='info@azeperevod.com';
const labels=['AZ','EN','RU'];
const languageLinks=['/az/','/en/','/'];
const ids=['top','services','about','prices','why','contact'];
const serviceIcons=[Gavel,AppWindow,Landmark,BookOpenText,Cog,ContactRound,Stethoscope,Mails];
const year=2026;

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
    ['Azerbaijani', '€4/page', '€5/page'],
    ['Azerbaijani — literary, IT, technical, and medical translation', '€8/page', '€9/page'],
    ['French, German, Italian, Russian, Spanish, Ukrainian', '€4/page', '€5/page'],
    ['Bulgarian, Czech, Estonian, Georgian, Kazakh, Kyrgyz, Latvian, Lithuanian, Polish, Tajik, Turkish, Turkmen, Uzbek', '€6/page', '€7/page'],
    ['Bosnian, Croatian, Danish, Dutch, Finnish, Greek, Hungarian, Macedonian, Norwegian, Portuguese, Romanian, Serbian, Slovak, Slovenian, Swedish', '€7/page', '€8/page'],
    ['Albanian, Arabic, Catalan, Chinese, Farsi, Hebrew, Hindi, Indonesian, Japanese, Korean, Lezgian, Malay, Mongolian, Nepali, Tatar, Thai, Vietnamese', '€10/page', '€11/page'],
  ],
  az: [
    ['Rus dili', '8 AZN/səh.', '9 AZN/səh.'],
    ['Rus dili — bədii, IT, texniki və tibbi tərcümə', '12 AZN/səh.', '13 AZN/səh.'],
    ['Alman, fransız, ingilis, ispan, italyan, ukrayna', '8 AZN/səh.', '9 AZN/səh.'],
    ['Bolqar, çex, eston, gürcü, latış, litva, özbək, polyak, qazax, qırğız, tacik, türk, türkmən', '10 AZN/səh.', '11 AZN/səh.'],
    ['Bosniya, danimarka, fin, holland, isveç, macar, makedon, norveç, portuqal, rumın, serb, slovak, sloven, xorvat, yunan', '11 AZN/səh.', '12 AZN/səh.'],
    ['Alban, çin, ərəb, fars, hind, indoneziya, ivrit, katalan, koreya, ləzgi, malay, monqol, nepal, tay, tatar, vyetnam, yapon', '17 AZN/səh.', '19 AZN/səh.'],
  ],
};

function Mark(){
 const [failed,setFailed]=useState(false);
 return <a href="#top" className="brand" aria-label={`Azeperevod.com — ${t.toTop}`}>
  {failed ? <span>Azeperevod.com</span> : <img className="brand-wordmark" src={brandLogo} alt="Azeperevod.com" width="800" height="307" onError={()=>setFailed(true)}/>}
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
 <div className="services-layout"><div className="services-grid">{t.services.map((service,i)=>{const Icon=serviceIcons[i];return <article key={service} className="service-card"><div className="service-icon"><Icon size={32} strokeWidth={1.8}/></div><h3>{service}</h3><p>{t.serviceDesc[i]}</p></article>})}</div>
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

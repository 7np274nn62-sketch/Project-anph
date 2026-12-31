'use client';
import { useMemo, useState } from 'react';
import { Activity, ArrowUpRight, Bookmark, BookOpen, BrainCircuit, CheckCircle2, ChevronRight, CircleHelp, Dna, FileText, GraduationCap, HeartPulse, Languages, LayoutDashboard, Search, Sparkles, Target, X } from 'lucide-react';
import { copy, Language } from '@/lib/i18n';

type Section = 'home' | 'anatomy' | 'physiology' | 'ospe' | 'mistakes';
const sectionMeta = {
 anatomy: { icon: Dna, number: '01', tone: 'sand', items: ['midterm','current','predictions'] as const },
 physiology: { icon: HeartPulse, number: '02', tone: 'blue', items: ['lectures','summaries','practice','quiz'] as const },
 ospe: { icon: Target, number: '03', tone: 'rose', items: ['mcq','typed','handwritten','learning'] as const },
 mistakes: { icon: Bookmark, number: '04', tone: 'olive', items: [] as const }
};
const labels = { midterm:'midterm', current:'current', predictions:'predictions', lectures:'lectures', summaries:'summaries', practice:'practice', quiz:'quiz', mcq:'mcq', typed:'typed', handwritten:'handwritten', learning:'learning' } as const;

export default function StudyApp() {
 const [lang,setLang] = useState<Language>('en');
 const [section,setSection] = useState<Section>('home');
 const [search,setSearch] = useState('');
 const [selected,setSelected] = useState('');
 const t = copy[lang]; const rtl = lang === 'ar';
 const cards = useMemo(() => (['anatomy','physiology','ospe','mistakes'] as const).map(key => ({key, ...sectionMeta[key]})), []);
 const go = (key: Section) => { setSection(key); setSelected(''); };
 return <main className={rtl ? 'app rtl' : 'app'}>
  <aside className="sidebar">
   <button className="brand" onClick={()=>go('home')} aria-label="Anatomy Physiology Final home"><span className="brand-mark"><Activity size={22}/></span><span className="brand-name">ANATOMY<br/><b>PHYSIOLOGY</b><br/>FINAL</span></button>
   <div className="side-label">{rtl ? 'مساحة الدراسة' : 'STUDY SPACE'}</div>
   <nav className="nav">
    <button className={section==='home'?'nav-item active':'nav-item'} onClick={()=>go('home')}><LayoutDashboard size={17}/>{t.home}</button>
    {cards.map(({key,icon:Icon,number})=><button key={key} className={section===key?'nav-item active':'nav-item'} onClick={()=>go(key)}><Icon size={17}/><span>{t[key]}</span><small>{number}</small></button>)}
   </nav>
   <div className="sidebar-bottom"><div className="mini-note"><Sparkles size={16}/><span>{t.note}</span></div><div className="profile"><div className="avatar">S</div><div><b>{rtl?'طالبة':'Student'}</b><small>{rtl?'حسابك الدراسي':'Your learning account'}</small></div><span className="online"/></div></div>
  </aside>
  <section className="main-panel">
   <header className="topbar"><div className="crumb">{t.dashboard}<ChevronRight size={14}/><span>{section==='home'?t.home:t[section]}</span></div><div className="top-actions"><label className="searchbox"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t.search}/>{search&&<button onClick={()=>setSearch('')} aria-label="Clear search"><X size={14}/></button>}</label><button className="language" onClick={()=>setLang(rtl?'en':'ar')}><Languages size={16}/>{t.language}</button><div className="avatar small-avatar">S</div></div></header>
   {section==='home' ? <div className="content">
    <div className="hero"><div className="hero-copy"><div className="eyebrow"><span/> {t.eyebrow}</div><h1>{t.title}<br/><em>{t.titleAccent}</em></h1><p>{t.subtitle}</p><button className="primary-btn" onClick={()=>go('anatomy')}>{t.start}<ArrowUpRight size={17}/></button></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-core"><Dna size={76} strokeWidth={1.1}/></div><span className="art-tag tag-one"><BrainCircuit size={15}/> KNOW</span><span className="art-tag tag-two"><HeartPulse size={15}/> GROW</span><span className="art-dot dot-one"/><span className="art-dot dot-two"/></div><div className="hero-index">01 <span>—</span> 04</div></div>
    <div className="section-heading"><div><span className="eyebrow muted">{rtl?'ابدئي من هنا':'YOUR LEARNING PATH'}</span><h2>{t.welcome}</h2></div><span className="heading-note">{rtl?'أربع مساحات، هدف واحد':'FOUR SPACES · ONE GOAL'}</span></div>
    <div className="cards-grid">{cards.map(({key,icon:Icon,number,tone})=><button key={key} className={`study-card ${tone}`} onClick={()=>go(key)}><div className="card-top"><span className="card-icon"><Icon size={21}/></span><span className="card-number">{number}</span></div><div className="card-copy"><h3>{t[key]}</h3><p>{t[`${key}Desc` as keyof typeof t]}</p></div><div className="card-bottom"><span>{t.open}</span><span className="arrow-circle"><ArrowUpRight size={17}/></span></div><span className="card-watermark">{number}</span></button>)}</div>
    <div className="bottom-strip"><div><span className="strip-icon"><GraduationCap size={19}/></span><div><b>{rtl?'تعلّم بخطوات ثابتة':'Learn with intention'}</b><small>{rtl?'راجعي، تدرّبي، وتعلّمي من كل محاولة.':'Review, practise, and learn from every attempt.'}</small></div></div><span className="strip-status"><span/> {rtl?'مساحة الدراسة جاهزة':'YOUR SPACE IS READY'}</span></div>
   </div> : <div className="content inner-content"><button className="back-link" onClick={()=>go('home')}>← {t.back}</button><div className="inner-hero"><div className="eyebrow"><span/> {t.eyebrow}</div><h1>{t[section]}</h1><p>{t[`${section}Desc` as keyof typeof t]}</p></div>{section==='mistakes'?<div className="empty-state"><div className="empty-icon"><Bookmark size={28}/></div><h2>{t.noMistakes}</h2><p>{t.noMistakesDesc}</p></div>:<><div className="section-heading"><div><span className="eyebrow muted">{rtl?'اختاري مسارًا':'CHOOSE A LEARNING PATH'}</span><h2>{rtl?'ماذا تريدين أن تدرسي؟':'What would you like to study?'}</h2></div></div><div className="path-grid">{sectionMeta[section].items.map((item,i)=><button key={item} className={selected===item?'path-card selected':'path-card'} onClick={()=>setSelected(item)}><span className="path-number">0{i+1}</span><span className="path-icon">{section==='ospe'?<Target size={20}/>:section==='anatomy'?<Dna size={20}/>:<BookOpen size={20}/>}</span><b>{t[labels[item]]}</b><span className="path-arrow"><ArrowUpRight size={17}/></span></button>)}</div>{selected&&<div className="workspace-notice"><CheckCircle2 size={19}/><div><b>{t.coming}</b><p>{t.comingDesc}</p></div><button onClick={()=>setSelected('')} aria-label="Close"><X size={17}/></button></div>}</>}</div>}
   <footer>{t.footer}<span>v1.0 · {rtl?'نسخة تأسيسية':'FOUNDATION BUILD'}</span></footer>
  </section>
 </main>;
}

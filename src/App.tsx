import { useMemo, useState } from 'react'
import { Activity, Atom, BookOpen, Bookmark, BrainCircuit, Brain, Check, ChevronRight, CircleHelp, Clock3, FlaskConical, GraduationCap, LayoutDashboard, Leaf, Menu, Moon, Search, Settings, Sparkles, Sun, Target, X } from 'lucide-react'

type Subject = 'Biology' | 'Chemistry' | 'Physics' | 'Mental Ability Test'
type Chapter = { title: string; topics: string[]; progress: number; tag: string }
const subjects: { name: Subject; short: string; icon: typeof Leaf; color: string; chapters: Chapter[] }[] = [
  { name: 'Biology', short: 'BIO', icon: Leaf, color: 'mint', chapters: [
    { title: 'Cell Biology', topics: ['Cell theory and history', 'Prokaryotic and eukaryotic cells', 'Cell organelles and functions', 'Cell membrane and transport', 'Cell cycle and division'], progress: 35, tag: 'High priority' },
    { title: 'Biomolecules', topics: ['Carbohydrates', 'Proteins and amino acids', 'Lipids', 'Nucleic acids and enzymes'], progress: 0, tag: 'Core concept' },
    { title: 'Genetics', topics: ['Mendelian inheritance', 'Chromosomes and genes', 'Molecular basis of inheritance', 'Mutations'], progress: 0, tag: 'High priority' },
    { title: 'Human Physiology', topics: ['Digestive system', 'Respiration', 'Circulation', 'Excretion', 'Nervous coordination'], progress: 0, tag: 'Core concept' },
    { title: 'Plant Physiology', topics: ['Photosynthesis', 'Respiration in plants', 'Transport in plants', 'Growth and development'], progress: 0, tag: 'Core concept' }
  ]},
  { name: 'Chemistry', short: 'CHEM', icon: FlaskConical, color: 'violet', chapters: [
    { title: 'Atomic Structure', topics: ['Fundamental particles', 'Bohr model', 'Quantum numbers', 'Electronic configuration'], progress: 0, tag: 'High priority' },
    { title: 'Chemical Bonding', topics: ['Ionic and covalent bonds', 'VSEPR theory', 'Hybridization', 'Molecular orbital theory'], progress: 0, tag: 'High priority' },
    { title: 'Chemical Equilibrium', topics: ['Law of mass action', 'Equilibrium constant', 'Le Chatelier principle', 'Ionic equilibrium'], progress: 0, tag: 'Core concept' },
    { title: 'Organic Chemistry', topics: ['Nomenclature', 'Isomerism', 'Reaction mechanisms', 'Functional groups'], progress: 0, tag: 'High priority' }
  ]},
  { name: 'Physics', short: 'PHY', icon: Atom, color: 'blue', chapters: [
    { title: 'Mechanics', topics: ['Vectors', 'Kinematics', 'Newton laws', 'Work, energy and power', 'Rotational motion'], progress: 0, tag: 'High priority' },
    { title: 'Waves and Optics', topics: ['Simple harmonic motion', 'Wave motion', 'Sound waves', 'Geometrical optics'], progress: 0, tag: 'Core concept' },
    { title: 'Electricity', topics: ['Electrostatics', 'Current electricity', 'Magnetism', 'Electromagnetic induction'], progress: 0, tag: 'High priority' },
    { title: 'Modern Physics', topics: ['Photoelectric effect', 'Atomic models', 'Nuclear physics', 'Semiconductors'], progress: 0, tag: 'Core concept' }
  ]},
  { name: 'Mental Ability Test', short: 'MAT', icon: Brain, color: 'amber', chapters: [
    { title: 'Verbal Reasoning', topics: ['Analogy and classification', 'Word relationships', 'Coding and decoding', 'Alphabet and number series'], progress: 0, tag: 'Core concept' },
    { title: 'Logical Reasoning', topics: ['Statements and conclusions', 'Syllogisms', 'Logical sequences', 'Cause and effect'], progress: 0, tag: 'High priority' },
    { title: 'Numerical Reasoning', topics: ['Number series', 'Basic arithmetic reasoning', 'Ratios and proportions', 'Data interpretation'], progress: 0, tag: 'Core concept' },
    { title: 'Non-verbal Reasoning', topics: ['Pattern recognition', 'Figure series', 'Mirror and water images', 'Spatial reasoning'], progress: 0, tag: 'High priority' }
  ]}
]
const iconFor = (name: Subject) => subjects.find(s => s.name === name)!.icon
export default function App() {
  const [active, setActive] = useState('Overview')
  const [subject, setSubject] = useState<Subject>('Biology')
  const [selected, setSelected] = useState<Chapter>(subjects[0].chapters[0])
  const [query, setQuery] = useState('')
  const [dark, setDark] = useState(true)
  const [done, setDone] = useState<string[]>([])
  const [sidebar, setSidebar] = useState(false)
  const [showTutor, setShowTutor] = useState(false)
  const current = subjects.find(s => s.name === subject)!
  const allChapters = subjects.flatMap(s => s.chapters.map(c => ({ ...c, subject: s.name })))
  const filtered = useMemo(() => allChapters.filter(c => c.title.toLowerCase().includes(query.toLowerCase()) || c.subject.toLowerCase().includes(query.toLowerCase())), [query])
  const total = allChapters.length
  const completed = done.length
  const openChapter = (s: Subject, c: Chapter) => { setSubject(s); setSelected(c); setActive('Study library'); setSidebar(false) }
  const nav = [{ label: 'Overview', icon: LayoutDashboard }, { label: 'Study library', icon: BookOpen }, { label: 'Practice & tests', icon: Target }, { label: 'My notes', icon: Bookmark }, { label: 'AI study tutor', icon: BrainCircuit }]
  return <div className={dark ? 'app dark' : 'app light'}>
    <aside className={sidebar ? 'sidebar show' : 'sidebar'}>
      <div className="brand"><div className="brand-mark"><GraduationCap size={21}/></div><div><b>StudySphere</b><span>NEPAL CEE PREP</span></div><button className="icon-btn close-side" onClick={() => setSidebar(false)}><X size={18}/></button></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{nav.map(n => <button key={n.label} className={active === n.label ? 'nav-item active' : 'nav-item'} onClick={() => {setActive(n.label); setSidebar(false)}}><n.icon size={18}/><span>{n.label}</span>{n.label === 'AI study tutor' && <span className="new-dot"/>}</button>)}</nav>
      <div className="nav-label subject-label">YOUR SUBJECTS</div>
      {subjects.map(s => <button key={s.name} className={subject === s.name && active === 'Study library' ? 'subject-link selected' : 'subject-link'} onClick={() => {setSubject(s.name); setSelected(s.chapters[0]); setActive('Study library'); setSidebar(false)}}><span className={'subject-icon '+s.color}><s.icon size={16}/></span>{s.name}<span className="subject-count">{s.chapters.length}</span></button>)}
      <div className="sidebar-bottom"><div className="streak-card"><div className="streak-top"><Sparkles size={16}/><span>YOUR MOMENTUM</span></div><b>{completed} chapters completed</b><div className="mini-progress"><i style={{width: (completed/total*100)+'%'}}/></div><small>One focused session at a time.</small></div><button className="nav-item settings" onClick={() => setActive('Settings')}><Settings size={18}/>Settings</button><div className="profile"><div className="avatar">S</div><div><b>Student workspace</b><span>CEE preparation</span></div><span className="online"/></div></div>
    </aside>
    {sidebar && <button className="scrim" onClick={() => setSidebar(false)} aria-label="Close menu"/>}
    <main className="main">
      <header className="topbar"><div className="top-left"><button className="icon-btn mobile-menu" onClick={() => setSidebar(true)}><Menu size={20}/></button><span className="crumb">Workspace</span><ChevronRight size={14}/><b>{active}</b></div><div className="top-actions"><div className="searchbox"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search chapters..." /><kbd>⌘ K</kbd>{query && <button onClick={() => setQuery('')}><X size={13}/></button>}</div><button className="icon-btn" onClick={() => setDark(!dark)} title="Toggle theme">{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><div className="avatar top-avatar">S</div></div></header>
      {query ? <section className="content"><div className="eyebrow">SEARCH RESULTS</div><h1>Find your next topic</h1><p className="subtext">Matching chapters across your CEE study areas.</p><div className="chapter-grid">{filtered.map(c => <button className="chapter-card" key={c.subject+c.title} onClick={() => openChapter(c.subject, c)}><span className={'subject-icon '+subjects.find(s=>s.name===c.subject)!.color}>{subjects.find(s=>s.name===c.subject)!.short.slice(0,1)}</span><b>{c.title}</b><small>{c.subject} · {c.topics.length} topics</small><ChevronRight size={16}/></button>)}</div>{filtered.length===0 && <div className="empty">No chapters found. Try another keyword.</div>}</section> :
      active === 'Study library' ? <section className="content">
        <div className="eyebrow">YOUR LEARNING LIBRARY</div><h1>Study library</h1><p className="subtext">Build strong concepts, one chapter at a time.</p>
        <div className="subject-tabs">{subjects.map(s=><button className={subject===s.name?'tab active-tab':'tab'} onClick={()=>{setSubject(s.name);setSelected(s.chapters[0])}} key={s.name}><s.icon size={16}/>{s.name}</button>)}</div>
        <div className="library-layout"><div className="chapter-list"><div className="list-heading"><b>{subject} chapters</b><span>{current.chapters.length} chapters</span></div>{current.chapters.map((c,i)=><button className={selected.title===c.title?'chapter-row chosen':'chapter-row'} key={c.title} onClick={()=>setSelected(c)}><span className="chapter-number">{String(i+1).padStart(2,'0')}</span><span className="chapter-info"><b>{c.title}</b><small>{c.topics.length} learning topics</small></span><ChevronRight size={16}/></button>)}</div>
          <div className="chapter-detail"><div className="detail-top"><span className={'subject-icon '+current.color}><current.icon size={18}/></span><span className="tag">{selected.tag}</span><span className="detail-spacer"/><button className="icon-btn" onClick={()=>setDone(prev=>prev.includes(selected.title)?prev.filter(x=>x!==selected.title):[...prev,selected.title])} title="Mark chapter complete">{done.includes(selected.title)?<Check size={17}/>:<Bookmark size={17}/>}</button></div><div className="detail-kicker">{subject.toUpperCase()} / CHAPTER</div><h2>{selected.title}</h2><p className="detail-desc">A structured learning path with core explanations, key definitions, diagrams and CEE-style practice.</p><div className="detail-progress"><div><span>Chapter progress</span><b>{done.includes(selected.title)?100:selected.progress}%</b></div><div className="progress-track"><i style={{width:(done.includes(selected.title)?100:selected.progress)+'%'}}/></div></div><div className="topic-title">IN THIS CHAPTER <span>{selected.topics.length} topics</span></div><div className="topic-list">{selected.topics.map((t,i)=><button className="topic-row" key={t} onClick={()=>setShowTutor(true)}><span className="topic-index">{String(i+1).padStart(2,'0')}</span><span>{t}</span><ChevronRight size={15}/></button>)}</div><button className="primary-btn" onClick={()=>setShowTutor(true)}>Start learning <ChevronRight size={17}/></button></div></div>
      </section> :
      active === 'Overview' ? <section className="content">
        <div className="welcome-row"><div><div className="eyebrow">YOUR CEE COMMAND CENTER</div><h1>Good morning, <em>future doctor.</em></h1><p className="subtext">Small, consistent study sessions build extraordinary results.</p></div><div className="date-chip"><Clock3 size={15}/> YOUR STUDY SPACE</div></div>
        <div className="hero-card"><div className="hero-copy"><span className="hero-pill"><Sparkles size={13}/> YOUR NEXT MILESTONE</span><h2>Make today<br/>count.</h2><p>Choose one chapter. Understand it deeply. Test what you learned.</p><button className="hero-btn" onClick={()=>setActive('Study library')}>Continue studying <ChevronRight size={16}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-core"><GraduationCap size={48}/></div><div className="float-card float-a"><BookOpen size={16}/><span>Learn deeply</span></div><div className="float-card float-b"><Target size={16}/><span>Practice smart</span></div><div className="float-card float-c"><Activity size={16}/><span>Track progress</span></div></div></div>
        <div className="section-head"><div><h3>Your subjects</h3><p>Four pillars of your CEE preparation</p></div><button className="text-btn" onClick={()=>setActive('Study library')}>Open library <ChevronRight size={15}/></button></div>
        <div className="subject-grid">{subjects.map(s=><button className="subject-card" key={s.name} onClick={()=>{setSubject(s.name);setSelected(s.chapters[0]);setActive('Study library')}}><div className={'subject-icon large '+s.color}><s.icon size={21}/></div><div className="subject-card-top"><b>{s.name}</b><span>{s.chapters.length} chapters</span></div><div className="subject-card-bottom"><div className="progress-track"><i style={{width: (s.chapters.filter(c=>done.includes(c.title)).length/s.chapters.length*100)+'%'}}/></div><small>{s.chapters.filter(c=>done.includes(c.title)).length} completed</small></div><ChevronRight className="subject-arrow" size={17}/></button>)}</div>
        <div className="bottom-grid"><div className="panel"><div className="panel-heading"><div><h3>Pick up where you left off</h3><p>Suggested next chapters</p></div><BookOpen size={19}/></div>{subjects.slice(0,3).map(s=><button className="continue-row" key={s.name} onClick={()=>openChapter(s.name,s.chapters[0])}><span className={'subject-icon '+s.color}><s.icon size={16}/></span><span><b>{s.chapters[0].title}</b><small>{s.name} · {s.chapters[0].topics.length} topics</small></span><ChevronRight size={16}/></button>)}</div><div className="panel focus-panel"><div className="panel-heading"><div><h3>Study consistency</h3><p>Your progress at a glance</p></div><Activity size={19}/></div><div className="big-stat">{completed}<span>/{total}</span></div><p className="stat-caption">chapters marked complete</p><div className="progress-track"><i style={{width:(completed/total*100)+'%'}}/></div><div className="focus-note"><Sparkles size={15}/> Progress is tracked in this session.</div></div></div>
      </section> :
      active === 'AI study tutor' ? <section className="content"><div className="eyebrow">YOUR PERSONAL LEARNING COMPANION</div><h1>AI study tutor</h1><p className="subtext">Ask questions, simplify difficult concepts and revise with confidence.</p><div className="tutor-panel"><div className="tutor-icon"><BrainCircuit size={28}/></div><h2>Your tutor is being prepared.</h2><p>Chapter-aware AI needs a secure AI service connection before it can answer. The study interface is ready; AI responses are not enabled yet.</p><button className="primary-btn" onClick={()=>setActive('Study library')}>Browse study chapters <ChevronRight size={17}/></button></div></section> :
      <section className="content"><div className="eyebrow">STUDY TOOLS</div><h1>{active}</h1><p className="subtext">This area is part of the next build stage.</p><div className="tutor-panel"><div className="tutor-icon"><CircleHelp size={28}/></div><h2>Coming in the next build</h2><p>We’re building this in stages so each tool works reliably with your CEE syllabus.</p><button className="primary-btn" onClick={()=>setActive('Overview')}>Back to overview <ChevronRight size={17}/></button></div></section>}
      <footer><span>StudySphere · Nepal CEE preparation</span><span>Learn with purpose. Progress with consistency.</span></footer>
    </main>
    {showTutor && <div className="modal-backdrop" onClick={()=>setShowTutor(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="icon-btn modal-close" onClick={()=>setShowTutor(false)}><X size={18}/></button><div className="tutor-icon"><BrainCircuit size={25}/></div><div className="eyebrow">CHAPTER LEARNING</div><h2>{selected.title}</h2><p>Detailed textbook notes, verified syllabus mapping, labelled diagrams and CEE-style questions will be added after the official syllabus is checked.</p><div className="notice"><CircleHelp size={16}/> This is currently a learning-path preview, not finished academic content.</div><button className="primary-btn" onClick={()=>setShowTutor(false)}>Got it <Check size={16}/></button></div></div>}
  </div>
}
import { useEffect, useMemo, useState } from 'react'
import { Activity, ArrowLeft, ArrowUpRight, Bell, BookOpen, Brain, Check, ChevronDown, ChevronRight, CircleHelp, Clock3, FileText, FlaskConical, GraduationCap, Home, LayoutGrid, Leaf, Menu, MessageCircle, Moon, Play, Search, Send, Settings, Sparkles, Sun, Target, X, Bookmark, ListChecks, PanelLeftClose } from 'lucide-react'

type Subject = 'Biology' | 'Chemistry' | 'Physics' | 'Mental Ability Test'
type Chapter = { title: string; topics: string[]; progress: number; tag: string }
const subjects: { name: Subject; short: string; icon: typeof Leaf; chapters: Chapter[] }[] = [
  { name: 'Biology', short: 'BIO', icon: Leaf, chapters: [
    { title: 'Cell Biology', topics: ['Cell theory and history', 'Prokaryotic and eukaryotic cells', 'Cell organelles and functions', 'Cell membrane and transport', 'Cell cycle and division'], progress: 35, tag: 'High priority' },
    { title: 'Biomolecules', topics: ['Carbohydrates', 'Proteins and amino acids', 'Lipids', 'Nucleic acids and enzymes'], progress: 0, tag: 'Core concept' },
    { title: 'Genetics', topics: ['Mendelian inheritance', 'Chromosomes and genes', 'Molecular basis of inheritance', 'Mutations'], progress: 0, tag: 'High priority' },
    { title: 'Human Physiology', topics: ['Digestive system', 'Respiration', 'Circulation', 'Excretion', 'Nervous coordination'], progress: 0, tag: 'Core concept' },
    { title: 'Plant Physiology', topics: ['Photosynthesis', 'Respiration in plants', 'Transport in plants', 'Growth and development'], progress: 0, tag: 'Core concept' }
  ]},
  { name: 'Chemistry', short: 'CHEM', icon: FlaskConical, chapters: [
    { title: 'Atomic Structure', topics: ['Fundamental particles', 'Bohr model', 'Quantum numbers', 'Electronic configuration'], progress: 0, tag: 'High priority' },
    { title: 'Chemical Bonding', topics: ['Ionic and covalent bonds', 'VSEPR theory', 'Hybridization', 'Molecular orbital theory'], progress: 0, tag: 'High priority' },
    { title: 'Chemical Equilibrium', topics: ['Law of mass action', 'Equilibrium constant', 'Le Chatelier principle', 'Ionic equilibrium'], progress: 0, tag: 'Core concept' },
    { title: 'Organic Chemistry', topics: ['Nomenclature', 'Isomerism', 'Reaction mechanisms', 'Functional groups'], progress: 0, tag: 'High priority' }
  ]},
  { name: 'Physics', short: 'PHY', icon: Activity, chapters: [
    { title: 'Mechanics', topics: ['Vectors', 'Kinematics', 'Newton laws', 'Work, energy and power', 'Rotational motion'], progress: 0, tag: 'High priority' },
    { title: 'Waves and Optics', topics: ['Simple harmonic motion', 'Wave motion', 'Sound waves', 'Geometrical optics'], progress: 0, tag: 'Core concept' },
    { title: 'Electricity', topics: ['Electrostatics', 'Current electricity', 'Magnetism', 'Electromagnetic induction'], progress: 0, tag: 'High priority' },
    { title: 'Modern Physics', topics: ['Photoelectric effect', 'Atomic models', 'Nuclear physics', 'Semiconductors'], progress: 0, tag: 'Core concept' }
  ]},
  { name: 'Mental Ability Test', short: 'MAT', icon: Brain, chapters: [
    { title: 'Verbal Reasoning', topics: ['Analogy and classification', 'Word relationships', 'Coding and decoding', 'Alphabet and number series'], progress: 0, tag: 'Core concept' },
    { title: 'Logical Reasoning', topics: ['Statements and conclusions', 'Syllogisms', 'Logical sequences', 'Cause and effect'], progress: 0, tag: 'High priority' },
    { title: 'Numerical Reasoning', topics: ['Number series', 'Basic arithmetic reasoning', 'Ratios and proportions', 'Data interpretation'], progress: 0, tag: 'Core concept' },
    { title: 'Non-verbal Reasoning', topics: ['Pattern recognition', 'Figure series', 'Mirror and water images', 'Spatial reasoning'], progress: 0, tag: 'High priority' }
  ]}
]
const initialChapter = subjects[0].chapters[0]
export default function App() {
  const [page, setPage] = useState<'dashboard'|'chapter'>('dashboard')
  const [subject, setSubject] = useState<Subject>('Biology')
  const [chapter, setChapter] = useState<Chapter>(initialChapter)
  const [topic, setTopic] = useState(initialChapter.topics[0])
  const [checked, setChecked] = useState<string[]>(() => JSON.parse(localStorage.getItem('ss-checks') || '[]'))
  const [notes, setNotes] = useState<Record<string,string>>(() => JSON.parse(localStorage.getItem('ss-notes') || '{}'))
  const [query, setQuery] = useState('')
  const [mobileNav, setMobileNav] = useState(false)
  const [chat, setChat] = useState('')
  const [messages, setMessages] = useState<string[]>(['Welcome! Choose a chapter topic and I can help you plan what to revise.'])
  const [dark, setDark] = useState(true)
  const [expanded, setExpanded] = useState<string[]>([initialChapter.title])
  const current = subjects.find(s => s.name === subject)!
  const allChapters = subjects.flatMap(s => s.chapters.map(c => ({...c, subject:s.name})))
  const filtered = useMemo(() => allChapters.filter(c => c.title.toLowerCase().includes(query.toLowerCase()) || c.subject.toLowerCase().includes(query.toLowerCase())), [query])
  const totalTopics = allChapters.reduce((n,c)=>n+c.topics.length,0)
  const completed = checked.length
  const key = subject + ':' + chapter.title
  useEffect(()=>{localStorage.setItem('ss-checks',JSON.stringify(checked))},[checked])
  useEffect(()=>{localStorage.setItem('ss-notes',JSON.stringify(notes))},[notes])
  const openChapter = (s:Subject,c:Chapter,t?:string) => { setSubject(s); setChapter(c); setTopic(t || c.topics[0]); setPage('chapter'); setExpanded(v=>v.includes(c.title)?v:[...v,c.title]); setMobileNav(false) }
  const goSubject = (s:Subject) => { const c=subjects.find(x=>x.name===s)!.chapters[0]; openChapter(s,c) }
  const toggle = (item:string) => setChecked(v=>v.includes(item)?v.filter(x=>x!==item):[...v,item])
  const send = () => { if(!chat.trim()) return; setMessages(v=>[...v,chat.trim()]); setChat('') }
  return <div className={page==='chapter'?'study-app lesson-mode':'study-app dashboard-mode'}>
    <aside className={mobileNav?'rail open':'rail'}>
      <button className="brand-symbol" onClick={()=>setPage('dashboard')} title="StudySphere"><GraduationCap size={22}/></button>
      <div className="rail-main">
        <button className={page==='dashboard'?'rail-btn selected':''} onClick={()=>setPage('dashboard')} title="Dashboard"><Home size={18}/></button>
        <button className={page==='chapter'?'rail-btn selected':''} onClick={()=>setPage('chapter')} title="Study"><BookOpen size={18}/></button>
        <button className="rail-btn" onClick={()=>setPage('chapter')} title="Practice"><Target size={18}/></button>
        <button className="rail-btn" onClick={()=>setPage('chapter')} title="Notes"><FileText size={18}/></button>
        <button className="rail-btn" onClick={()=>setPage('chapter')} title="Progress"><Activity size={18}/></button>
        <button className="rail-btn" onClick={()=>setPage('dashboard')} title="All subjects"><LayoutGrid size={18}/></button>
      </div>
      <div className="rail-bottom"><button className="rail-btn" title="Notifications"><Bell size={17}/></button><div className="profile-pic">S</div></div>
    </aside>
    {mobileNav && <button className="mobile-scrim" onClick={()=>setMobileNav(false)} aria-label="Close navigation"/>}
    {page==='dashboard' ? <main className="dashboard-shell">
      <header className="dash-top"><div className="mobile-brand"><button className="mobile-toggle" onClick={()=>setMobileNav(true)}><Menu size={19}/></button><b>StudySphere</b></div><div className="dash-links"><span className="dash-active">Dashboard</span><span onClick={()=>openChapter(subject,chapter)}>My learning</span><span onClick={()=>openChapter('Mental Ability Test',subjects[3].chapters[0])}>MAT practice</span></div><div className="dash-user"><span className="xp-dot"/> <b>{completed} XP</b><span className="pro-label">CEE</span><button className="round-action" onClick={()=>setDark(!dark)}>{dark?<Sun size={16}/>:<Moon size={16}/>}</button></div></header>
      <div className="dashboard-grid">
        <section className="dash-left">
          <div className="course-card"><div className="small-icon"><Sparkles size={16}/></div><span className="overline">YOUR CEE COURSE</span><h2>MBBS Scholarship<br/>Preparation</h2><div className="mentor-mini"><div className="mentor-avatar">A</div><div><b>StudySphere</b><small>Your learning space</small></div><ArrowUpRight size={16}/></div><div className="card-rule"/><span className="overline">YOUR GOAL</span><p>Build strong concepts, practise smart, and prepare confidently for the Nepal CEE.</p><div className="course-meta"><span><BookOpen size={13}/> 4 subjects</span><span><Clock3 size={13}/> 6 hrs/day goal</span></div></div>
          <div className="chapters-card"><div className="panel-title"><b>Study subjects</b><ListChecks size={16}/></div>{subjects.map(s=><div key={s.name}><button className="subject-menu" onClick={()=>setExpanded(v=>v.includes(s.name)?v.filter(x=>x!==s.name):[...v,s.name])}><span className={'mini-subject '+s.short.toLowerCase()}><s.icon size={14}/></span><b>{s.name}</b><ChevronDown size={14} className={expanded.includes(s.name)?'rotated':''}/></button>{expanded.includes(s.name)&&<div className="subject-chapters">{s.chapters.map(c=><button key={c.title} className={chapter.title===c.title&&subject===s.name?'subchapter active-subchapter':'subchapter'} onClick={()=>openChapter(s.name,c)}>{c.title}<span>{checked.filter(x=>x.startsWith(s.name+':'+c.title+':')).length}/{c.topics.length}</span></button>)}</div>}</div>)}</div>
          <button className="feedback-card" onClick={()=>setMessages(v=>[...v,'Thanks for helping improve StudySphere!'])}><span>Help us improve StudySphere</span><ArrowUpRight size={16}/></button>
        </section>
        <section className="dash-centre">
          <div className="feature-card"><div className="feature-image"><div className="feature-top"><span className="feature-chip"><Leaf size={13}/> BIOLOGY · CEE</span><button onClick={()=>openChapter('Biology',subjects[0].chapters[0])}><X size={15}/></button></div><div className="feature-bottom"><div><span className="overline">PICK UP WHERE YOU LEFT OFF</span><h1>Cell Biology</h1><p>Explore the cell, its organelles and the processes that keep life running.</p></div><button className="play-button" onClick={()=>openChapter('Biology',subjects[0].chapters[0])}><Play size={22} fill="currentColor"/></button></div></div></div>
          <div className="progress-heading"><div><b>Your chapter progress</b><small>Keep moving forward, one lesson at a time</small></div><span className="progress-percent">{Math.round(completed/totalTopics*100)}%</span></div>
          <div className="progress-list">{allChapters.slice(0,7).map((c,i)=>{const count=checked.filter(x=>x.startsWith(c.subject+':'+c.title+':')).length;const pct=Math.round(count/c.topics.length*100);return <button className="progress-row" key={c.subject+c.title} onClick={()=>openChapter(c.subject,c)}><div className="progress-row-head"><span className="progress-file"><BookOpen size={14}/></span><span className="progress-name"><b>{c.title}</b><small>{c.subject} · {count} of {c.topics.length} topics complete</small></span><strong>{pct}%</strong></div><div className="progress-track"><i style={{width:pct+'%'}}/></div><div className="time-row"><span>{pct===100?'Completed':pct?'In progress':'Not started'}</span><span>{c.topics.length} lessons</span></div></button>})}</div>
        </section>
        <aside className="dash-right">
          <div className="review-card"><div className="panel-title"><b><Sparkles size={14}/> Study overview</b><Bookmark size={16}/></div><div className="review-avatar">✦</div><h3>One step at a time</h3><small>Your CEE preparation journey</small><p>Every topic you understand is progress. Stay consistent and keep your learning active.</p><div className="review-stat"><b>{completed}/{totalTopics}</b><span>topics completed</span></div><div className="review-bar"><i style={{width:(completed/totalTopics*100)+'%'}}/></div><div className="review-foot"><span>Overall progress</span><b>{Math.round(completed/totalTopics*100)}%</b></div></div>
          <div className="ai-card"><div className="panel-title"><b><Sparkles size={14}/> AI study companion</b><ArrowUpRight size={15}/></div><div className="chat-window">{messages.slice(-3).map((m,i)=><div className={i===messages.slice(-3).length-1&&messages.length>1?'chat-bubble user-bubble':'chat-bubble'} key={i}>{m}</div>)}</div><div className="chat-compose"><input value={chat} onChange={e=>setChat(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder="Ask about your study plan..."/><button onClick={send}><Send size={15}/></button></div><small className="chat-hint">Study assistant preview · AI answers not connected yet</small></div>
        </aside>
      </div>
    </main> : <main className="lesson-shell">
      <header className="lesson-top"><button className="lesson-brand" onClick={()=>setPage('dashboard')}><GraduationCap size={21}/><span>STUDY<span>SPHERE</span></span></button><nav><button className="lesson-nav-active" onClick={()=>setPage('dashboard')}>Dashboard</button><button>Learn</button><button>Practice</button><button>Progress</button></nav><div className="lesson-top-right"><span className="xp-dot"/><b>{completed} XP</b><span className="pro-label">CEE PREP</span><button className="round-action" onClick={()=>setDark(!dark)}>{dark?<Sun size={15}/>:<Moon size={15}/>}</button></div><button className="mobile-toggle" onClick={()=>setMobileNav(true)}><Menu size={19}/></button></header>
      <div className="lesson-grid">
        <aside className="syllabus-panel"><div className="syllabus-summary"><div><b>{subjects.find(s=>s.name===subject)!.chapters.length} Chapters</b><small>{current.chapters.reduce((n,c)=>n+c.topics.length,0)} Lessons</small></div><span>NEPAL<br/>CEE</span></div><div className="subject-title">{subject==='Mental Ability Test'?'Mental Ability':subject}</div><button className="exam-link" onClick={()=>setTopic(chapter.topics[0])}>Launch practice set <ArrowUpRight size={15}/></button><div className="syllabus-rule"/><div className="syllabus-heading">COURSE CONTENT</div><div className="syllabus-scroll">{subjects.map(s=><div key={s.name}><button className="syllabus-subject" onClick={()=>goSubject(s.name)}><ChevronRight size={14}/>{s.name}</button>{s.name===subject&&s.chapters.map((c,i)=><div key={c.title}><button className={chapter.title===c.title?'syllabus-chapter current':'syllabus-chapter'} onClick={()=>openChapter(s.name,c)}>{c.title}</button>{chapter.title===c.title&&c.topics.map((t,j)=><button key={t} className={topic===t?'syllabus-topic current-topic':'syllabus-topic'} onClick={()=>setTopic(t)}>{t}</button>)}</div>)}</div>)}</div><div className="syllabus-footer"><span className="subject-dot"/> CEE learning workspace</div></aside>
        <section className="lesson-content"><div className="lesson-heading"><div><div className="lesson-breadcrumb">{subject.toUpperCase()} <ChevronRight size={12}/> {chapter.title.toUpperCase()}</div><h1>{topic}</h1></div><button className="lesson-save" onClick={()=>toggle(key+':'+topic)}>{checked.includes(key+':'+topic)?<Check size={15}/>:<Bookmark size={15}/>} {checked.includes(key+':'+topic)?'Completed':'Mark complete'}</button></div>
          <div className="video-frame"><div className="video-overlay"><span className="video-label">{subject} · {chapter.title}</span><span className="video-label">LESSON PREVIEW</span></div><div className="video-centre"><div className="video-orbit"><BookOpen size={42}/></div><button className="video-play" onClick={()=>toggle(key+':'+topic)}><Play size={22} fill="currentColor"/></button><span>Lesson video area</span></div><div className="video-caption">Your lesson video or visual explanation will appear here</div></div>
          <div className="lesson-notes-content"><div className="lesson-section-title"><h2>Lesson notes</h2><span>STUDY GUIDE</span></div><h3>{topic}</h3><p className="lesson-intro">Use this lesson space to build a clear understanding of <b>{topic.toLowerCase()}</b>. Work through the key points, connect each idea to the chapter, and use the checklist to track your revision.</p><h3>What you should learn</h3><ul>{chapter.topics.slice(0,4).map(t=><li key={t}>{t===topic?<b>{t}</b>:t}</li>)}</ul><div className="key-concept"><b><Sparkles size={15}/> Study approach</b><p>Read the concept, write a short explanation in your own words, then test yourself without looking at the notes.</p></div><h3>Quick revision</h3><p>Explain the main idea of <b>{topic}</b> in two or three sentences. Identify the important terms and note any questions you want to revisit.</p></div>
        </section>
        <aside className="lesson-tools"><div className="checklist-panel"><div className="tool-title"><b>Syllabus checklist</b><span>{checked.filter(x=>x.startsWith(key+':')).length}/{chapter.topics.length}</span></div><div className="checklist-scroll">{chapter.topics.map((t,i)=><button className="check-item" key={t} onClick={()=>toggle(key+':'+t)}><span className={checked.includes(key+':'+t)?'check-circle checked':'check-circle'}>{checked.includes(key+':'+t)&&<Check size={12}/>}</span><span><b>{i+1}. {t}</b><small>{checked.includes(key+':'+t)?'Completed':'Review this learning point'}</small></span></button>)}</div><div className="check-progress"><i style={{width:(checked.filter(x=>x.startsWith(key+':')).length/chapter.topics.length*100)+'%'}}/></div></div>
          <div className="notes-panel"><div className="tool-title"><b>My lesson notes</b><span className="autosave"><Check size={12}/> Auto-saving</span></div><div className="editor-toolbar"><button><b>B</b></button><button><i>I</i></button><button><u>U</u></button><button>x²</button><button>•</button></div><textarea value={notes[key]||''} onChange={e=>setNotes(v=>({...v,[key]:e.target.value}))} placeholder="Write your notes for this lesson here..."/><div className="notes-foot"><span><FileText size={13}/> Saved on this device</span><span>{(notes[key]||'').length} characters</span></div></div>
          <div className="lesson-help"><Sparkles size={16}/><div><b>Need help?</b><small>Use the study companion on your dashboard to organise your next revision session.</small><button onClick={()=>setPage('dashboard')}>Open study companion <ArrowUpRight size={13}/></button></div></div>
        </aside>
      </div>
    </main>}
  </div>
}

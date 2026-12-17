import React,{useCallback,useEffect,useRef,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Home,BookOpen,Signpost,ClipboardCheck,BarChart3,UserRound,Flame,Zap,Menu,X,Moon,Sun,WifiOff,Download,ChevronRight,HelpCircle,ShieldCheck,ArrowLeft,Info,Volume2,VolumeX} from 'lucide-react'
import {AnimatePresence,motion} from 'framer-motion'
import {Landing} from './components/Landing'
import {Dashboard} from './components/Dashboard'
import {LearnPage,LessonPage} from './components/Learn'
import {SignsPage} from './components/Signs'
import {ExamsPage} from './components/Exams'
import {ProgressPage} from './components/ProgressPage'
import {ProfilePage,ProfileForm,Avatar} from './components/Profile'
import {Quiz,type QuizConfig} from './components/Quiz'
import {Modal} from './components/Modal'
import {Button} from './components/ui/button'
import {Logo} from './components/Icons'
import {level,load,persist,streak,today,type State} from './storage'
import {feedbackAudio,type FeedbackCue} from './sound'
import type {Lesson} from './data/chapters'
import './styles.css'
interface InstallEvent extends Event {prompt:()=>Promise<void>;userChoice:Promise<{outcome:string}>}
const nav=[{key:'dashboard',label:'Home',icon:Home},{key:'learn',label:'Learn',icon:BookOpen},{key:'signs',label:'Traffic Signs',icon:Signpost},{key:'exams',label:'Practice Tests',icon:ClipboardCheck},{key:'progress',label:'My Progress',icon:BarChart3},{key:'profile',label:'Profile',icon:UserRound}]
const getPage=(state:State)=>{const hash=location.hash.slice(1);return ['landing','dashboard','learn','signs','exams','progress','profile'].includes(hash.split(':')[0])?hash:state.profile?'dashboard':'landing'}
function App(){
 const [state,setState]=useState(load),ref=useRef(state)
 const [page,setPage]=useState(()=>getPage(state)),[lesson,setLesson]=useState<Lesson|null>(null),[quiz,setQuiz]=useState<QuizConfig|null>(null),[session,setSession]=useState(0),[profile,setProfile]=useState(false),[mobile,setMobile]=useState(false),[install,setInstall]=useState<InstallEvent|null>(null),[offline,setOffline]=useState(!navigator.onLine),[offlineReady,setOfflineReady]=useState(false),[installHelp,setInstallHelp]=useState(false),[storageError,setStorageError]=useState(false)
 const update=useCallback((f:(s:State)=>State,cue?:FeedbackCue)=>{
   const previous=ref.current,next=f(previous)
   ref.current=next;setState(next);setStorageError(!persist(next))
   feedbackAudio.setEnabled(next.soundEnabled)
   if(cue){
     const priorChallenges=previous.days[today()]?.challenged??[]
     const completed=(next.days[today()]?.challenged??[]).some(id=>!priorChallenges.includes(id))
     feedbackAudio.play(cue,...(completed?['challenge' as const]:[]))
   }
 },[])
 useEffect(()=>{feedbackAudio.setEnabled(state.soundEnabled)},[state.soundEnabled])
 const go=useCallback((p:string)=>{setQuiz(null);setLesson(null);setMobile(false);setPage(p);if(location.hash!=='#'+p)history.pushState(null,'','#'+p);window.scrollTo({top:0,behavior:'instant'})},[])
 useEffect(()=>{const pop=()=>{setPage(getPage(ref.current));setLesson(null);setQuiz(null)};window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop)},[])
 useEffect(()=>{document.documentElement.dataset.theme=state.theme},[state.theme])
 useEffect(()=>{const event=(e:Event)=>{e.preventDefault();setInstall(e as InstallEvent)};const online=()=>setOffline(false),off=()=>setOffline(true);window.addEventListener('beforeinstallprompt',event);window.addEventListener('online',online);window.addEventListener('offline',off);if('serviceWorker'in navigator&&import.meta.env.PROD){navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>setOfflineReady(true)).catch(()=>setOfflineReady(false))}return()=>{window.removeEventListener('beforeinstallprompt',event);window.removeEventListener('online',online);window.removeEventListener('offline',off)}},[])
 function handleInstall(){if(install){install.prompt().then(()=>install.userChoice).then(()=>setInstall(null)).catch(()=>setInstallHelp(true))}else setInstallHelp(true)}
 const start=()=>state.profile?go('dashboard'):setProfile(true)
 const onLesson=(l:Lesson)=>{update(s=>({...s,currentLesson:l.id}));setLesson(l);setQuiz(null);window.scrollTo({top:0,behavior:'instant'})}
 const onQuiz=(c:QuizConfig)=>{feedbackAudio.setEnabled(ref.current.soundEnabled);feedbackAudio.prime();setQuiz(c);setSession(i=>i+1);window.scrollTo({top:0,behavior:'instant'})}
 const route=page.split(':')[0]
 const closeQuiz=()=>{const type=quiz?.kind;setQuiz(null);if(type==='lesson')setLesson(null);window.scrollTo({top:0,behavior:'instant'})}
 const theme=()=>update(s=>({...s,theme:s.theme==='dark'?'light':'dark'}))
 const toggleSound=()=>{const enabled=!ref.current.soundEnabled;update(s=>({...s,soundEnabled:enabled}),enabled?'preview':undefined)}
 return <>{route==='landing'&&!quiz&&!lesson?<Landing state={state} go={go} start={start} install={handleInstall}/>:<div className="app-layout"><aside className={'sidebar '+(mobile?'sidebar-open':'')}><button onClick={()=>go('landing')} className="logo-button sidebar-logo"><Logo/></button><div className="sidebar-nav"><small>LEARNING</small>{nav.map(n=><button key={n.key} className={'nav-item '+(route===n.key?'active':'')} onClick={()=>{if(quiz&&!window.confirm('Leave this session? Checked answers remain saved.'))return;go(n.key)}}><n.icon size={22}/><span>{n.label}</span>{route===n.key&&<span className="nav-indicator"/>}</button>)}</div><div className="sidebar-bottom"><div className="offline-card"><div className="offline-icon"><WifiOff size={21}/></div><b>{offline?'You’re offline':offlineReady?'Ready for offline study':'Offline-first learning'}</b><p>{offlineReady?'Your learning materials are cached locally.':'Install after the full app is cached.'}</p><Button variant="outline" size="sm" onClick={handleInstall}><Download size={16}/> Install app</Button></div><button className="nav-item" onClick={()=>go('landing')}><Info size={20}/><span>About RoadWise</span></button></div></aside>{mobile&&<button className="mobile-overlay" aria-label="Close menu" onClick={()=>setMobile(false)}/>}<main className="app-main"><header className="topbar"><div className="topbar-left"><Button variant="ghost" size="icon" className="mobile-toggle" onClick={()=>setMobile(v=>!v)} aria-label="Open navigation"><Menu/></Button><span className="crumb">{nav.find(n=>n.key===route)?.label??'Home'}{lesson&&<><ChevronRight size={16}/> Lesson</>}{quiz&&<><ChevronRight size={16}/> Practice</>}</span></div><div className="topbar-right"><button className="stat-chip flame" title="Daily streak" onClick={()=>go('progress')}><Flame size={22} fill="currentColor"/><b>{streak(state)}</b></button><button className="stat-chip xp" title="Experience points" onClick={()=>go('progress')}><Zap size={22} fill="currentColor"/><b>{state.xp} XP</b></button><span className="top-level">Lv {level(state)}</span><Button variant="ghost" size="icon" className="sound-toggle" onClick={toggleSound} title={state.soundEnabled?"Mute sound effects":"Enable sound effects"} aria-label="Sound effects" aria-pressed={state.soundEnabled}>{state.soundEnabled?<Volume2 size={21}/>:<VolumeX size={21}/>}</Button><Button variant="ghost" size="icon" onClick={theme} aria-label="Toggle theme">{state.theme==='dark'?<Sun size={21}/>:<Moon size={21}/>}</Button><button className="profile-chip" onClick={()=>go('profile')} aria-label="Open profile"><Avatar avatar={state.profile?.avatar}/><span>{state.profile?.name.split(' ')[0]??'Learner'}</span></button></div></header>{storageError&&<div className="storage-banner">Local storage is unavailable or full. Changes are in memory only; export a backup from Profile.</div>}{offline&&<div className="offline-banner"><WifiOff size={16}/> Offline mode — learning data stays on your device.</div>}<div className="main-inner">{quiz?<Quiz key={session} config={quiz} update={update} onClose={closeQuiz} onRestart={onQuiz}/>:lesson?<LessonPage lesson={lesson} state={state} onBack={()=>{setLesson(null);go('learn:'+lesson.chapter)}} onQuiz={onQuiz}/>:route==='learn'?<LearnPage key={page} state={state} focusChapter={page.includes(':')?Number(page.split(':')[1]):undefined} onLesson={onLesson} onQuiz={onQuiz}/>:route==='signs'?<SignsPage state={state} update={update} onQuiz={onQuiz}/>:route==='exams'?<ExamsPage state={state} update={update} onQuiz={onQuiz}/>:route==='progress'?<ProgressPage state={state} onQuiz={onQuiz}/>:route==='profile'?<ProfilePage state={state} update={update} onToggleSound={toggleSound}/>:<Dashboard state={state} go={go} onLesson={onLesson} onQuiz={onQuiz} onStart={start}/>}</div><footer className="app-footer"><ShieldCheck size={16}/> Private, independent study companion · Progress saved on this browser</footer></main><nav className="mobile-nav">{nav.slice(0,5).map(n=><button key={n.key} className={route===n.key?'active':''} onClick={()=>go(n.key)}><n.icon size={22}/><small>{n.key==='exams'?'Tests':n.key==='progress'?'Progress':n.key==='signs'?'Signs':n.label}</small></button>)}</nav></div>}
 {profile&&<Modal title="Let’s start your journey" onClose={()=>setProfile(false)}><p>Set up your local learner profile and choose a learning goal.</p><ProfileForm label="Create my profile" profile={state.profile} onSave={p=>{update(s=>({...s,profile:p}));setProfile(false);go('dashboard')}}/></Modal>}{installHelp&&<Modal title="Install RoadWise" onClose={()=>setInstallHelp(false)}><div className="form-stack"><p>Use your browser’s Install App or Add to Home Screen option. On iOS, open the Share menu and choose Add to Home Screen. Allow the app to load completely once before going offline.</p><div className="notice"><WifiOff size={19}/>{offlineReady?'Offline files have been cached.':'Offline caching is available on the production site after the service worker installs.'}</div><Button onClick={()=>setInstallHelp(false)}>Got it</Button></div></Modal>}</>
}
createRoot(document.getElementById('root')!).render(<App/>)

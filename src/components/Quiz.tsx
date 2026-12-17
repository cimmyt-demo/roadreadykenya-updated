import {useEffect,useRef,useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import {ArrowLeft,ArrowRight,Check,CheckCircle2,Clock,Flag,Heart,RefreshCw,Trophy,X,AlertCircle,BookOpen,Zap} from 'lucide-react'
import {Button} from './ui/button'
import {Progress,Card,Badge} from './ui/primitives'
import {randomize,shuffle,type Question} from '../data/questions'
import type {Attempt,State} from '../storage'
import type {FeedbackCue} from '../sound'
import {recordAnswer,saveAttempt,finishLesson,today,addBonus} from '../storage'
export interface QuizConfig {title:string;questions:Question[];kind:'lesson'|'chapter'|'exam'|'practice';chapter?:number;lesson?:string;seconds?:number;hearts?:boolean;timedBonus?:boolean;pass?:number}
interface Props {config:QuizConfig;update:(f:(s:State)=>State,cue?:FeedbackCue)=>void;onClose:()=>void;onRestart:(config:QuizConfig)=>void}
export function Quiz({config,update,onClose,onRestart}:Props){
 const [questions]=useState(()=>config.questions.map(randomize))
 const [index,setIndex]=useState(0),[selected,setSelected]=useState<Record<string,string>>({}),[checked,setChecked]=useState<Record<string,boolean>>({}),[flags,setFlags]=useState<string[]>([]),[result,setResult]=useState<Attempt|null>(null),[left,setLeft]=useState(config.seconds??0),[lives,setLives]=useState(3)
 const latestChecked=useRef(checked);latestChecked.current=checked
 const start=useRef(Date.now()),deadline=useRef(Date.now()+1000*(config.seconds??0)),ended=useRef(false),latest=useRef(selected);latest.current=selected
 const q=questions[index],exam=config.kind==='exam',isTimed=!!config.seconds,pass=config.pass??80
 const attempted=Object.keys(exam?selected:checked).length
 const correct=q&&selected[q.id]===q.answer
 const submit=(answers=latest.current)=>{
   if(ended.current||!questions.length)return;ended.current=true
   if(!exam)answers=Object.fromEntries(Object.entries(answers).filter(([id])=>latestChecked.current[id]))
   const responses=questions.map(q=>({id:q.id,answer:q.answer,selected:answers[q.id]??'',correct:answers[q.id]===q.answer}))
   const correct=responses.filter(r=>r.correct).length
   const kind=config.kind==='lesson'?'practice':config.kind
   const a:Attempt={id:crypto.randomUUID?.()??String(Date.now()),kind,chapter:config.chapter,date:today(),score:Math.round(correct/questions.length*100),correct,incorrect:questions.length-correct,total:questions.length,duration:Math.max(0,Math.round((Date.now()-start.current)/1000)),responses}
   update(s=>{
     let next=s
     if(exam)for(const question of questions)next=recordAnswer(next,question,answers[question.id]??'')
     if(config.kind==='lesson'&&config.lesson&&Object.keys(answers).length===questions.length)next=finishLesson(next,config.lesson)
     next=saveAttempt(next,a)
     if(config.timedBonus&&a.score>=80)next=addBonus(next,'Timed challenge bonus',30)
     return next
   },config.kind==='lesson'?'complete':a.score>=pass?'success':'retry');setResult(a)
 }
 const submitRef=useRef(submit);submitRef.current=submit
 useEffect(()=>{if(!isTimed||result)return;const tick=()=>{const remaining=Math.max(0,Math.ceil((deadline.current-Date.now())/1000));setLeft(remaining);if(remaining===0)submitRef.current()};tick();const timer=setInterval(tick,250);return()=>clearInterval(timer)},[isTimed,result])
 const close=()=>{if(result||window.confirm('Leave this session? Checked answers are saved, but this session will not be completed.'))onClose()}
 const check=()=>{if(!q||selected[q.id]===undefined||checked[q.id])return;setChecked(prev=>({...prev,[q.id]:true}));update(s=>recordAnswer(s,q,selected[q.id]),correct?'correct':'incorrect');if(config.hearts&&!correct)setLives(n=>n-1)}
 const advance=()=>{if(index===questions.length-1||(config.hearts&&lives<=0))submit();else setIndex(index+1)}
 if(!questions.length)return <Card><h2>No questions available</h2><Button onClick={onClose}>Return</Button></Card>
 if(result)return <section className="result-page"><Button variant="ghost" onClick={onClose}><ArrowLeft size={19}/> Back</Button><motion.div initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} className="result-hero panel"><div className={'result-icon '+(result.score>=pass?'success':'neutral')}>{result.score>=pass?<Trophy size={46}/>:<BookOpen size={44}/>}</div><Badge tone={result.score>=pass?'green':'amber'}>{config.kind==='lesson'?'Lesson complete':result.score>=pass?'Passed':'Keep practising'}</Badge><h1>{result.score>=pass?'Excellent driving!':'Every practice counts.'}</h1><p>{config.title} · {result.score>=pass?'You met the '+pass+'% practice target.':'Review the explanations and try again.'}</p><div className="result-score">{result.score}<span>%</span></div><div className="result-metrics"><div><CheckCircle2 size={20}/><b>{result.correct}</b><small>Correct</small></div><div><X size={20}/><b>{result.incorrect}</b><small>Incorrect / unanswered</small></div><div><Clock size={20}/><b>{Math.floor(result.duration/60)}m {result.duration%60}s</b><small>Time</small></div></div><div className="button-row"><Button onClick={onClose} size="lg">Continue learning</Button><Button variant="outline" onClick={()=>onRestart({...config,questions:shuffle(config.questions)})}><RefreshCw size={17}/> Retake</Button></div></motion.div><h2>Answer review</h2><div className="review-list">{questions.map((q,i)=>{const r=result.responses[i];return <Card key={q.id} className="review-item"><div className={r.correct?'review-check':'review-x'}>{r.correct?<Check/>:<X/>}</div><div><b>{i+1}. {q.prompt}</b>{q.image&&<img className="review-sign" src={q.image} alt="Traffic sign"/>}<p>Your answer: <strong>{r.selected||'Unanswered'}</strong></p>{!r.correct&&<p className="green-text">Correct: {r.answer}</p>}<p>{q.explanation}</p><small>{q.source}</small></div></Card>})}</div></section>
 return <section className="quiz-page"><div className="quiz-top"><Button variant="ghost" size="icon" aria-label="Leave quiz" onClick={close}><X/></Button><div><strong>{config.title}</strong><Progress value={(exam?attempted:index+Number(!!checked[q.id]))/questions.length*100} label="Quiz progress"/></div>{isTimed&&<span className={'timer '+(left<30?'urgent':'')}><Clock size={18}/>{Math.floor(left/60)}:{String(left%60).padStart(2,'0')}</span>}{config.hearts&&<span className="hearts"><Heart fill="currentColor" size={20}/>{lives}</span>}</div>
 {exam&&<div className="question-nav">{questions.map((item,i)=><button key={item.id} onClick={()=>setIndex(i)} className={(i===index?'active ':'')+(selected[item.id]!==undefined?'answered ':'')+(flags.includes(item.id)?'flagged':'')} aria-label={'Question '+(i+1)}>{i+1}{flags.includes(item.id)&&<Flag size={10}/>}</button>)}</div>}
 <AnimatePresence mode="wait"><motion.div className="quiz-content" key={q.id} initial={{opacity:0,x:10}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-10}} transition={{duration:.15}}><div className="quiz-meta"><Badge tone="blue">{q.type==='image'?'Sign recognition':q.type==='scenario'?'Scenario':q.type==='true-false'?'True or false':'Multiple choice'}</Badge><span>Question {index+1} of {questions.length}</span>{exam&&<Button variant="ghost" size="sm" onClick={()=>setFlags(prev=>prev.includes(q.id)?prev.filter(x=>x!==q.id):[...prev,q.id])}><Flag size={16} fill={flags.includes(q.id)?'currentColor':'none'}/>{flags.includes(q.id)?'Flagged':'Flag for review'}</Button>}</div>
 <h1>{q.prompt}</h1>{q.image&&<div className="quiz-sign"><img src={q.image} alt="Traffic sign to identify"/></div>}<div className="answer-list" role="group" aria-label="Answer choices">{q.options.map((o,i)=>{const isSelected=selected[q.id]===o,show=!!checked[q.id]&&!exam;return <button key={o} className={'answer-option '+(show&&o===q.answer?'answer-correct ':show&&isSelected?'answer-wrong ':isSelected?'answer-selected ':'')} disabled={show} onClick={()=>setSelected(prev=>({...prev,[q.id]:o}))} aria-pressed={isSelected}><span className="answer-letter">{String.fromCharCode(65+i)}</span><span>{o}</span>{show&&o===q.answer?<CheckCircle2 className="answer-icon"/>:show&&isSelected?<X className="answer-icon"/>:isSelected?<Check className="answer-icon"/>:null}</button>})}</div>
 {!exam&&checked[q.id]&&<motion.div initial={{opacity:0,y:5}} animate={{opacity:1,y:0}} className={'feedback '+(correct?'feedback-correct':'feedback-wrong')}><div>{correct?<CheckCircle2/>:<AlertCircle/>}<b>{correct?'Correct! +10 XP':'Not quite — keep going.'}</b></div>{!correct&&<p>Correct answer: <strong>{q.answer}</strong></p>}<p>{q.explanation}</p><small>{q.source}</small></motion.div>}
 </motion.div></AnimatePresence>
 <div className="quiz-footer">{exam?<><Button variant="outline" disabled={index===0} onClick={()=>setIndex(i=>i-1)}><ArrowLeft size={18}/> Previous</Button><span>{attempted}/{questions.length} answered</span><div className="button-row">{index<questions.length-1&&<Button variant="secondary" onClick={()=>setIndex(i=>i+1)}>Next <ArrowRight size={17}/></Button>}<Button onClick={()=>{if(attempted===questions.length||window.confirm(`Submit with ${questions.length-attempted} unanswered questions?`))submit()}}>Submit exam</Button></div></>:<><small>{checked[q.id]?'Answer saved on this device':'Select the best answer'}</small>{checked[q.id]?<Button size="lg" onClick={advance}>{index===questions.length-1||lives<=0?'See results':'Continue'} <ArrowRight size={18}/></Button>:<Button size="lg" disabled={selected[q.id]===undefined} onClick={check}>Check answer</Button>}</>}</div>
 </section>
}

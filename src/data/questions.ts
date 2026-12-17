import {chapters,lessons} from './chapters'
import signsJson from './trafficSigns.json'
export interface Sign {id:string;name:string;category:string;meaning:string;purpose:string;action:string;note:string;image:string;source:string}
export const signs:Sign[]=signsJson
export interface Question {id:string;chapter:number;lesson?:string;prompt:string;answer:string;options:string[];explanation:string;type:string;source:string;signId?:string;image?:string}
export const theoryQuestions:Question[]=lessons.flatMap(l=>l.questions.map((q,i)=>({id:`q-${l.id}-${i+1}`,chapter:l.chapter,lesson:l.id,prompt:q.prompt,answer:q.answer,options:[q.answer,...q.distractors],explanation:q.explanation,type:q.type??'multiple-choice',source:`Handbook · Unit ${l.chapter}, pp. ${chapters.find(c=>c.id===l.chapter)?.pages}` })))
export function shuffle<T>(items:T[]):T[]{const a=[...items];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function signQuestion(s:Sign):Question {
 const same=shuffle(signs.filter(t=>t.id!==s.id&&t.category===s.category));const other=shuffle(signs.filter(t=>t.id!==s.id&&t.category!==s.category));
 return {id:'sign-'+s.id,chapter:5,prompt:'What does this traffic sign mean?',answer:s.name,options:shuffle([s.name,...[...same,...other].slice(0,3).map(t=>t.name)]),explanation:s.meaning+(s.action!==s.meaning?' '+s.action:'')+(s.note?' '+s.note:''),source:s.source,signId:s.id,image:s.image,type:'image'}
}
export const allQuestions:Question[]=[...theoryQuestions,...signs.map(signQuestion)]
export const randomize=(q:Question):Question=>({...q,options:shuffle(q.options)})

import assert from 'node:assert/strict'
import {readFile,readdir,stat} from 'node:fs/promises'
import vm from 'node:vm'
import {build} from 'esbuild'
const compiled=await build({stdin:{contents:`import * as s from './src/storage';import * as q from './src/data/questions';import * as c from './src/data/chapters';import {FeedbackAudio} from './src/sound';export {s,q,c,FeedbackAudio}`,resolveDir:process.cwd(),loader:'ts'},bundle:true,format:'esm',platform:'node',write:false})
const {s,q,c,FeedbackAudio}=await import('data:text/javascript;base64,'+Buffer.from(compiled.outputFiles[0].text).toString('base64'))
let checks=0
const test=(name,fn)=>{fn();checks++;console.log('PASS',name)}
const fake=new Map();globalThis.localStorage={getItem:k=>fake.get(k)??null,setItem:(k,v)=>fake.set(k,v),removeItem:k=>fake.delete(k)}
test('18 units, 36 lessons, 108 theory and 83 sign questions',()=>{assert.equal(c.chapters.length,18);assert.equal(c.lessons.length,36);assert.equal(q.theoryQuestions.length,108);assert.equal(q.signs.length,83);assert.equal(q.allQuestions.length,191)})
test('Every question has valid distinct choices and unique ID with a source',()=>{assert.equal(new Set(q.allQuestions.map(x=>x.id)).size,191);for(const x of q.allQuestions){assert.ok(x.source);assert.ok(x.options.includes(x.answer));assert.equal(new Set(x.options).size,x.options.length);assert.ok(x.options.length>=2&&x.options.length<=4)}})
test('Profile round trip',()=>{let a=s.initial();a.profile={name:'QA Learner',avatar:'🚗',goal:10,createdAt:new Date().toISOString()};assert.ok(s.persist(a));assert.deepEqual(s.load(),a)})
test('Question feedback, XP, streak, accuracy and repeated mistakes',()=>{let a=s.initial(),x=q.theoryQuestions[0];a=s.recordAnswer(a,x,x.answer);assert.equal(a.xp,10);assert.equal(s.streak(a),1);a=s.recordAnswer(a,x,x.options.find(o=>o!==x.answer));assert.equal(a.xp,10);assert.equal(s.totals(a).accuracy,50);assert.equal(s.weakQuestions(a)[0].id,x.id);assert.equal(a.history[x.id].due,s.today());assert.equal(s.totals(a).attempted,2)})
test('Adaptive revision prioritizes missed items',()=>{let a=s.initial(),x=q.theoryQuestions[0];a=s.recordAnswer(a,x,x.options.find(o=>o!==x.answer));assert.equal(s.adaptive(a,[x,...q.theoryQuestions.slice(1,5)],1)[0].id,x.id)})
test('Lesson completion is idempotent and advances course',()=>{let a=s.initial();a=s.finishLesson(a,'1-1');assert.deepEqual(a.completedLessons,['1-1']);assert.equal(a.currentLesson,'1-2');assert.equal(a.xp,55);assert.ok(a.achievements.includes('first-lesson'));a=s.finishLesson(a,'1-1');assert.equal(a.xp,55);assert.equal(a.completedLessons.length,1)})
const attempt=(kind,chapter,score)=>{let qs=q.theoryQuestions.slice(0,5);return{id:'qa-'+kind+score,kind,chapter,date:s.today(),score,correct:Math.round(score/20),incorrect:5-Math.round(score/20),total:5,duration:30,responses:qs.map((x,i)=>({id:x.id,answer:x.answer,selected:i<Math.round(score/20)?x.answer:'',correct:i<Math.round(score/20)}))}}
test('Chapter assessment pass threshold and attempt history',()=>{let a=s.initial();a=s.finishLesson(s.finishLesson(a,'1-1'),'1-2');a=s.saveAttempt(a,attempt('chapter',1,60));assert.equal(a.completedChapters.length,0);a=s.saveAttempt(a,attempt('chapter',1,80));assert.deepEqual(a.completedChapters,[1]);assert.equal(a.attempts.length,2);assert.ok(a.achievements.includes('first-chapter'));assert.deepEqual(s.validate(JSON.parse(JSON.stringify(a))),JSON.parse(JSON.stringify(a)))})
test('Mock exam success and correct practice bonus',()=>{let a=s.initial();a=s.saveAttempt(a,attempt('exam',undefined,100));assert.equal(a.attempts[0].score,100);assert.ok(a.achievements.includes('exam-ready'));assert.ok(a.achievements.includes('perfect'));assert.equal(a.xp,75);a=s.addBonus(a,'Timed challenge bonus',30);assert.equal(a.xp,105);assert.equal(a.days[s.today()].xp,105)})
test('Backup, restore and malformed import handling',()=>{let a=s.initial();a.xp=50;assert.ok(s.backup(a));assert.deepEqual(s.restoreBackup(),a);assert.throws(()=>s.validate({version:1}));assert.throws(()=>s.validate({...a,xp:-1}));assert.throws(()=>s.validate({...a,completedLessons:['unknown']}));fake.set(s.STORAGE_KEY,'broken JSON');assert.deepEqual(s.load(),s.initial());assert.equal(fake.get('roadwise:corrupt:v1'),'broken JSON')})
test('Question order randomization preserves choices',()=>{const x=q.theoryQuestions[0];for(let i=0;i<10;i++)assert.deepEqual(new Set(q.randomize(x).options),new Set(x.options));const a=q.shuffle(q.theoryQuestions);assert.equal(a.length,q.theoryQuestions.length);assert.deepEqual(new Set(a.map(x=>x.id)),new Set(q.theoryQuestions.map(x=>x.id)))})
const assets=await readdir('public/assets/traffic-signs');assert.equal(assets.length,83)
for(const sign of q.signs){assert.ok((await stat('public/'+sign.image)).size>100)}
console.log('PASS all 83 individual sign files exist');checks++
const sw=await readFile('dist/sw.js','utf8'),events={},cache=new Map(),cacheStore={addAll:async files=>{for(const file of files)cache.set(file,{file})},match:async request=>cache.get(typeof request==='string'?request:request.url.replace('https://example.test/','./'))}
const sandbox={self:{location:{origin:'https://example.test'},addEventListener:(name,fn)=>events[name]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}},caches:{open:async()=>cacheStore,keys:async()=>[],delete:async()=>true},URL,fetch:async()=>{throw Error('offline')}}
vm.runInNewContext(sw,sandbox)
let installed;events.install({waitUntil:p=>installed=p});await installed
assert.ok(cache.has('./index.html'));assert.ok(cache.has('./assets/handbook.pdf'));for(const sign of q.signs)assert.ok(cache.has('./'+sign.image))
let response;events.fetch({request:{url:'https://example.test/assets/traffic-signs/W1.webp',method:'GET'},respondWith:p=>response=p});assert.equal((await response).file,'./assets/traffic-signs/W1.webp')
events.fetch({request:{url:'https://example.test/offline-route',method:'GET',mode:'navigate'},respondWith:p=>response=p});assert.equal((await response).file,'./index.html')
console.log('PASS production service worker cache installation, cached sign fetch and offline navigation (simulated)');checks++
test('Sound preference defaults on, migrates old data and persists mute',()=>{
 const old=s.initial();delete old.soundEnabled;old.xp=123
 const migrated=s.validate(old);assert.equal(migrated.soundEnabled,true);assert.equal(migrated.xp,123)
 const muted={...migrated,soundEnabled:false};assert.ok(s.persist(muted));assert.equal(s.load().soundEnabled,false);assert.equal(s.load().xp,123)
 assert.ok(s.backup(muted));assert.equal(s.restoreBackup().soundEnabled,false)
})
const flush=()=>new Promise(resolve=>setTimeout(resolve,0))
const makeAudioMock=(state='running')=>{
 const created=[],outputs=[],param=()=>({value:1,setValueAtTime(value,time){this.value=value},exponentialRampToValueAtTime(){}})
 const context={state,currentTime:1,destination:{},resumes:0,
   createGain(){const gain={gain:param(),connect(){},disconnect(){}};outputs.push(gain);return gain},
   createOscillator(){const oscillator={frequency:param(),starts:[],stops:[],type:'sine',connect(){},disconnect(){},start(t){this.starts.push(t)},stop(t){this.stops.push(t)}};created.push(oscillator);return oscillator},
   resume(){this.resumes++;this.state='running';return Promise.resolve()}
 }
 return {context,created,outputs}
}
{
 const {context,created}=makeAudioMock('suspended')
 let instances=0;const audio=new FeedbackAudio(()=>{instances++;return context})
 audio.prime();await flush();assert.equal(context.resumes,1)
 audio.play('correct');await flush()
 assert.equal(created.length,2);assert.ok(created[1].frequency.value>created[0].frequency.value)
 const correctEnd=created[1].stops[0]
 audio.play('incorrect');await flush()
 assert.equal(created.length,4);assert.ok(created[3].frequency.value<created[2].frequency.value);assert.ok(created[2].starts[0]>correctEnd)
 assert.equal(instances,1)
 console.log('PASS distinct correct and incorrect cues, sequential playback and gesture priming');checks++
 audio.play('complete','challenge');await flush()
 assert.equal(created.length,10);assert.ok(created[7].starts[0]>created[6].stops[0])
 audio.play('success','retry');await flush();assert.equal(created.length,17)
 console.log('PASS lesson, daily challenge, successful quiz and retry cues');checks++
 audio.setEnabled(false)
 assert.ok(created.every(n=>n.stops.at(-1)===undefined))
 audio.play('correct');await flush();assert.equal(created.length,17)
 audio.setEnabled(true);audio.play('preview');await flush();assert.equal(created.length,19)
 console.log('PASS mute stops queued sound, remains silent, and re-enable plays preview');checks++
}
{
 const {context,created}=makeAudioMock('suspended')
 let resume;context.resume=()=>new Promise(resolve=>{resume=()=>{context.state='running';resolve()}})
 const audio=new FeedbackAudio(()=>context)
 audio.play('correct');audio.setEnabled(false);resume();await flush()
 assert.equal(created.length,0)
 const blocked=new FeedbackAudio(()=>{throw Error('Audio blocked')});blocked.play('success');blocked.prime();await flush()
 const absent=new FeedbackAudio(()=>undefined);absent.play('incorrect');await flush()
 console.log('PASS pending sound cancellation and unavailable audio are non-fatal');checks++
}
console.log(`\n${checks} checks passed`)

/** Original, short synthesized feedback tones. No media files or external requests. */
export type FeedbackCue='correct'|'incorrect'|'complete'|'success'|'retry'|'challenge'|'preview'
type Note={frequency:number;at:number;duration:number;volume:number;wave?:OscillatorType}
const note=(frequency:number,at:number,duration:number,volume=.16,wave:OscillatorType='sine'):Note=>({frequency,at,duration,volume,wave})
const patterns:Record<FeedbackCue,Note[]>={
 correct:[note(659.25,0,.105),note(880,.09,.16)],
 incorrect:[note(329.63,0,.125,.13,'triangle'),note(246.94,.11,.17,.11,'triangle')],
 complete:[note(523.25,0,.14),note(659.25,.12,.15),note(783.99,.24,.28)],
 success:[note(523.25,0,.13),note(659.25,.12,.13),note(783.99,.24,.13),note(1046.5,.36,.32,.14),note(659.25,.36,.25,.065)],
 retry:[note(392,0,.16,.11),note(523.25,.14,.23,.12)],
 challenge:[note(587.33,0,.12),note(739.99,.10,.12),note(987.77,.20,.27)],
 preview:[note(523.25,0,.11),note(783.99,.10,.17)]
}
function makeContext():AudioContext|undefined{
 if(typeof window==='undefined')return
 const Audio=window.AudioContext??(window as Window&{webkitAudioContext?:typeof AudioContext}).webkitAudioContext
 return Audio?new Audio():undefined
}

/** Reuses a browser audio context, queues brief cues, and silently degrades when
 * the browser blocks audio or does not implement the Web Audio API. */
export class FeedbackAudio{
 private context?:AudioContext
 private output?:GainNode
 private enabled=true
 private generation=0
 private nextStart=0
 private active=new Set<OscillatorNode>()
 constructor(private readonly createContext:()=>AudioContext|undefined=makeContext){}
 setEnabled(enabled:boolean){
   if(this.enabled===enabled)return
   this.enabled=enabled
   if(!enabled){
     this.generation++
     this.nextStart=0
     for(const oscillator of this.active){try{oscillator.stop()}catch{/* already ended */}}
     this.active.clear()
   }
   if(this.context&&this.output){
     try{this.output.gain.setValueAtTime(enabled ? .55 : 0,this.context.currentTime)}catch{/* audio unavailable */}
   }
 }
 private ready():Promise<AudioContext|undefined>{
   if(!this.enabled)return Promise.resolve(undefined)
   try{
     if(!this.context||this.context.state==='closed'){
       const context=this.createContext()
       if(!context)return Promise.resolve(undefined)
       const output=context.createGain()
       output.gain.value=.55
       output.connect(context.destination)
       this.context=context
       this.output=output
       this.nextStart=0
     }
     const context=this.context
     if(context.state==='running')return Promise.resolve(context)
     // Invoke resume in the gesture handler, before awaiting anything.
     return context.resume().then(()=>context.state==='running'?context:undefined).catch(()=>undefined)
   }catch{return Promise.resolve(undefined)}
 }
 /** Call when starting a quiz so a timed activity can also sound on expiry. */
 prime(){void this.ready()}
 play(...cues:FeedbackCue[]){
   if(!this.enabled||!cues.length)return
   const generation=this.generation
   void this.ready().then(context=>{
     if(!context||!this.output||!this.enabled||generation!==this.generation)return
     let time=Math.max(context.currentTime+.015,this.nextStart)
     for(const cue of cues){
       const notes=patterns[cue]
       for(const n of notes){
         const oscillator=context.createOscillator(),envelope=context.createGain()
         const start=time+n.at,end=start+n.duration
         oscillator.type=n.wave??'sine'
         oscillator.frequency.setValueAtTime(n.frequency,start)
         envelope.gain.setValueAtTime(.0001,start)
         envelope.gain.exponentialRampToValueAtTime(n.volume,start+.013)
         envelope.gain.exponentialRampToValueAtTime(.0001,end)
         oscillator.connect(envelope)
         envelope.connect(this.output)
         this.active.add(oscillator)
         oscillator.onended=()=>{this.active.delete(oscillator);oscillator.disconnect();envelope.disconnect()}
         oscillator.start(start)
         oscillator.stop(end+.02)
       }
       time+=Math.max(...notes.map(n=>n.at+n.duration))+.055
     }
     this.nextStart=time
   }).catch(()=>{/* Sound is optional; learning must continue if playback fails. */})
 }
}
export const feedbackAudio=new FeedbackAudio()

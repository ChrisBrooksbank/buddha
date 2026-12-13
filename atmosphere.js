/* Local synthesis keeps the atmosphere independent of the spoken track. */
let context, wind, stream, master, score
function note(start, pitch, endPitch, level, length, attack=.03) {
 const osc=context.createOscillator(), volume=context.createGain()
 osc.connect(volume).connect(score)
 osc.frequency.setValueAtTime(pitch,start)
 osc.frequency.exponentialRampToValueAtTime(endPitch,start+length)
 volume.gain.setValueAtTime(0,start)
 volume.gain.linearRampToValueAtTime(level,start+attack)
 volume.gain.exponentialRampToValueAtTime(.00001,start+length)
 osc.start(start)
 osc.stop(start+length)
}
function ambience(){
 context=new AudioContext()
 master=context.createGain()
 master.connect(context.destination)
 const buffer=context.createBuffer(1,context.sampleRate*5,context.sampleRate)
 const data=buffer.getChannelData(0)
 for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1
 function noise(freq,rate){
  const src=context.createBufferSource(), filter=context.createBiquadFilter(), gain=context.createGain()
  src.buffer=buffer
  src.loop=true
  filter.type='bandpass'
  filter.frequency.value=freq
  filter.Q.value=.85
  const lfo=context.createOscillator(), depth=context.createGain()
  lfo.frequency.value=rate
  depth.gain.value=freq*.32
  lfo.connect(depth).connect(filter.frequency)
  src.connect(filter).connect(gain).connect(master)
  gain.gain.value=0
  lfo.start()
  src.start()
  return gain.gain
 }
 wind=noise(330,.075)
 stream=noise(1800,.24)
}
function sceneSound(){
 if(!context)return
 const now=context.currentTime
 if(score){
  const previous=score
  previous.gain.setTargetAtTime(0,now,.08)
  setTimeout(()=>previous.disconnect(),500)
 }
 score=context.createGain()
 score.connect(master)
 wind.setTargetAtTime(.055,now,.8)
 stream.setTargetAtTime(chapter===3?.032:.004,now,.6)
 const bell=[220,293.66,246.94,220,329.63,293.66,196][chapter]
 for(const [ratio,level] of [[1,.047],[2.01,.017],[2.72,.009],[4.07,.005]])note(now,bell*ratio,bell*ratio,level,9/Math.sqrt(ratio))
 for(let k=0;k<10;k++){
  const at=now+2+k*7
  const pitch=[146.83,220,246.94,293.66,196][(chapter+k)%5]
  note(at,pitch,pitch,.014,11,2)
  note(at,pitch*1.004,pitch*1.004,.009,10,2)
  if(k%3===1&&chapter!==2){
   for(let j=0;j<4;j++){
    const f=1900+Math.random()*680
    note(at+j*.18,f,f*(j%2?1.32:.8),.005,.21,.045)
   }
  }
 }
}


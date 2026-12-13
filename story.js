const chapters=[
["Prologue",0],
["The Prince",1,"A sheltered life","Beyond the gates","Impermanence","Even a perfect afternoon ends. The Buddha called this quality of changing things <em>anicca</em>. Our bodies, relationships and feelings all depend on conditions that change.","Think of a sound fading into silence. Can you hear the moment it changes? The same attention can help you notice a difficult feeling beginning to pass."],
["Departure",2,"Leaving home","What hurts?","Understanding dukkha","<em>Dukkha</em> is often translated as suffering or unsatisfactoriness. It includes grief and physical pain, and the strain of asking changing things to give us lasting security.","Imagine applause after a performance. The pleasure is real. Notice the extra burden of needing everyone to applaud again tomorrow."],
["Middle Way",3,"At the river","The Middle Way","The Middle Way","A musician needs a string tight enough to sing and loose enough to vibrate. Early Buddhist texts use this image to describe how we can balance effort in practice.","Try resting your attention on a single breath. When your mind wanders, bring it back gently. That small return takes both energy and kindness."],
["Awakening",0,"Under the Bodhi tree","The awakened one","Seeing the self","We say “I am angry” as though anger defines us. Look closer and there are changing sensations, memories and thoughts, each arising for a reason.","The teaching of <em>anatta</em>, or non-self, asks us to examine whether any of these experiences is a permanent, independent self. Seeing how they depend on conditions opens up the possibility of change."],
["First Teaching",4,"The deer park","Four Noble Truths","The Eightfold Path","<em>Wisdom.</em> Right view and right intention help us see suffering clearly and choose kindness over harm.","<em>Ethical conduct.</em> Right speech, right action and right livelihood bring that intention into our words, deeds and work.","<em>Mental training.</em> Right effort, right mindfulness and right concentration train us to recognize and cultivate helpful states of mind.","Consider a harsh message. Pause, notice the urge to retaliate, and ask what reply would be both true and kind."],
["Legacy",5,"A living community","A final lesson","Karma and rebirth","Karma means intentional action. A decision to act generously can shape the person we become and change the lives of those around us.","Many Buddhist traditions teach that the effects of action also reach across lifetimes. They call the ongoing cycle of birth and death <em>samsara</em>. The Buddha’s final passing is called parinirvana, the end of rebirth for an awakened being."],
]
const $=s=>document.querySelector(s)
const main=$('main'),nav=$('nav'),dialog=$('dialog'),art=$('#art'),toggle=$('#toggle')
const arrow='<svg width="23" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 11H21M13 3L21 11L13 19"/></svg>'
const play='<svg width="16" height="18" fill="currentColor" viewBox="0 0 16 18"><path d="M2 1Q2 0 4 1L15 8Q16 9 15 10L4 17Q2 18 2 16Z"/></svg>'
$('#prev').innerHTML=$('#next').innerHTML=arrow
let chapter=0,beat=0,playing=false,ended=false
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
for(let i=0;i<6;i++)art.insertAdjacentHTML('beforeend','<img alt="" src="assets/'+i+'.webp">')
chapters.forEach(([name],i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<span>'+name+'</span>'
 btn.setAttribute('aria-label',name)
 btn.onclick=()=>go(i)
 nav.append(btn)
})
function controls(){
 $('#prev').disabled=!chapter
 $('#next').disabled=chapter===6&&beat===1
 toggle.innerHTML=!chapter?'':playing?'<svg width="14" height="18" stroke="currentColor" stroke-width="4"><path d="M3 1V17M11 1V17"/></svg>':play
 toggle.setAttribute('aria-label',playing?'Pause':ended?'Replay':'Play')
 document.body.classList.toggle('paused',!!chapter&&!playing)
}
function go(i,b=0,run=true){
 chapter=i;beat=b;playing=!!i&&run;ended=false
 const c=chapters[i]
 voice.pause()
 track=(i-1)*2+b
 fallback=false
 seconds=0
 if(i){
  voice.src='narration/'+track+'.mp3'
  if(!context&&window.AudioContext)ambience()
  sceneSound()
 }
 document.body.classList.toggle('reading',!!i)
 Array.from(art.children).forEach((img,j)=>img.classList.toggle('show',j===c[1]))
 Array.from(nav.children).forEach((btn,j)=>{btn.classList.toggle('active',i===j);btn.setAttribute('aria-current',i===j?'step':'false')})
 main.innerHTML='<section>'+(i?
 '<div class="tag">Chapter 0'+i+' &nbsp; / &nbsp; 06</div><h2>'+c[2+b]+'</h2><p id="caption"></p><button class="study">'+c[4]+' &nbsp; +</button><div class="transport"><input type="range" aria-label="Passage position" min="0" max="1000" value="0"><small></small></div>':
 '<div class="tag">A narrated journey</div><h1>The Life of<br>the <em>Buddha</em></h1><p>Follow the journey of Siddhartha Gautama and discover the teachings that became Buddhism.</p><button class="primary">'+play+'Begin the journey</button><div class="runtime">AI narration &nbsp; · &nbsp; '+clock(tracks.reduce((t,x)=>t+x.duration,0))+' min</div>')+'</section>'
 $('main button').onclick=i?()=>panel('<div class="tag">The teachings</div><h2>'+c[4]+'</h2>'+c.slice(5).map(t=>'<p>'+t+'</p>').join('')):()=>go(1)
 controls()
 camera=chapter && !reduced.matches ? art.querySelector('.show').getAnimations().find(a=>a.animationName==='drift') : null
 if(camera)camera.pause()
 if(chapter)subtitles()
 syncPlayback()
}
function panel(content){
 $('article').innerHTML=content
 dialog.showModal();syncPlayback();dialog.scrollTop=0
}
$('#menu').onclick=()=>{
 panel('<div class="tag">Chapters</div><br>'+chapters.map(([name],i)=>'<button><small>0'+i+'</small>'+name+'</button>').join('')+'<button>History &amp; sources</button>')
 document.querySelectorAll('article button').forEach((btn,i)=>btn.onclick=()=>{
 if(i===7)panel('<div class="tag">Reading guide</div><h2>History & sources</h2><p>Gautama probably lived around the fifth century BCE in northern South Asia. His exact dates are uncertain. The four sights, palace life and details of the night of awakening belong to Buddhist storytelling traditions. The illustrations are imaginative interpretations. The English narration was generated locally with Kokoro, using the George voice.</p><p><a target="_blank" href="https://suttacentral.net/an3.39/en/sujato">A privileged childhood · AN 3.39</a></p><p><a target="_blank" href="https://suttacentral.net/mn26/en/sujato">The noble search · MN 26</a></p><p><a target="_blank" href="https://suttacentral.net/dn16/en/sujato">The last journey · DN 16</a></p><p><a target="_blank" href="https://plato.stanford.edu/entries/buddha/">Stanford Encyclopedia of Philosophy · Buddha</a></p><p><a target="_blank" href="https://www.accesstoinsight.org/tipitaka/sn/sn56/sn56.011.than.html">The first discourse · SN 56.11</a></p><p><a target="_blank" href="https://suttacentral.net/mn36/en/sujato">The Buddha recalls his search · MN 36</a></p>')
 else{dialog.close();go(i)}
 })
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()}
$('#home').onclick=()=>go(0)
$('#next').onclick=()=>chapter&&!beat?go(chapter,1):go(chapter+1)
$('#prev').onclick=()=>beat?go(chapter):go(chapter-1,chapter>1?1:0)
toggle.onclick=()=>{if(ended)return go(1);playing=!playing;controls();syncPlayback()}
document.onkeydown=e=>{
 if(dialog.open)return
 if(e.key==='ArrowRight')$('#next').click()
 if(e.key==='ArrowLeft')$('#prev').click()
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();chapter?toggle.click():go(1)}
}
const voice=$('#voice'), cc=$('#cc'), soundButton=$('#sound')
let camera, track=-1, fallback=false, seconds=0, captions=true, sound=true
function clock(seconds){
 const n=Math.round(seconds)
 return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
}
function subtitles(){
 const {duration,cues}=tracks[track]
 const cue=cues.findLast(([time])=>time<=seconds) || cues[0]
 const caption=$('#caption')
 if(caption.textContent!==cue[1]){
  caption.textContent=cue[1]
  if(!reduced.matches)caption.animate([{opacity:.25},{opacity:1}],{duration:400})
 }
 caption.hidden=!captions&&!fallback
 const range=$('.transport input')
 const progress=Math.min(seconds/duration,1)
 if(camera)camera.currentTime=(beat+progress)*55000
 range.value=Math.round(progress*1000)
 range.style.setProperty('--progress',progress*100+'%')
 const label=clock(seconds)+' / '+clock(duration)
 if(range.getAttribute('aria-valuetext')!==label)range.setAttribute('aria-valuetext',label)
 const info=$('.transport small')
 if(info.textContent!==label)info.textContent=label
}
main.addEventListener('input',event=>{
 if(event.target.type!=='range')return
 seconds=event.target.value/1000*tracks[track].duration
 if(!fallback)voice.currentTime=seconds
 if(ended){ended=false;controls()}
 subtitles()
})
function advance(){
 if(!playing)return
 if(!beat)go(chapter,1)
 else if(chapter<6)go(chapter+1)
 else{
  playing=false;ended=true
  seconds=tracks[track].duration
  subtitles();controls();syncPlayback()
 }
}
voice.onended=advance
function syncPlayback(){
 const run=playing&&!dialog.open&&!document.hidden
 if(run&&sound)context?.resume()
 else context?.suspend()
 if(!run){voice.pause();return}
 if(!fallback&&voice.paused){
  const current=track
  voice.play().catch(error=>{
   if(current!==track||error.name==='AbortError')return
   if(error.name==='NotAllowedError'){playing=false;controls();context?.suspend()}
   else fallbackMode()
  })
 }
}
function fallbackMode(){
 if(!chapter)return
 fallback=true
 captions=true
 cc.setAttribute('aria-pressed','true')
 subtitles()
}
voice.onerror=fallbackMode
document.addEventListener('visibilitychange',syncPlayback)
dialog.onclose=syncPlayback
cc.onclick=()=>{
 captions=!captions
 if(!captions&&!sound)soundButton.click()
 cc.setAttribute('aria-pressed',captions)
 if(chapter)subtitles()
}
soundButton.onclick=()=>{
 sound=!sound
 voice.muted=!sound
 if(!sound&&!captions)cc.click()
 $('#state').textContent=sound?'Sound on':'Sound off'
 soundButton.setAttribute('aria-pressed',sound)
 syncPlayback()
}

go(0)
const canvas=$('canvas'),ctx=canvas.getContext('2d')
let w,h,last=0,t=0
function resize(){
 w=innerWidth;h=innerHeight
 const d=Math.min(2,devicePixelRatio)
 canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d)
}
resize();window.addEventListener('resize',resize)
const motes=Array.from({length:98},()=>[Math.random(),Math.random(),Math.random()])
function animate(now){
 requestAnimationFrame(animate)
 const dt=Math.min(100,now-last);last=now
 if(dialog.open||document.hidden||chapter&&!playing)return
 if(playing){
  if(fallback)seconds+=dt/1000
  else seconds=voice.currentTime
  subtitles()
  if(fallback&&seconds>=tracks[track].duration)advance()
 }

 ctx.clearRect(0,0,w,h)
 if(reduced.matches)return
 t+=dt/1000
 const sky=art.clientHeight
 for(const [x,y,z] of motes){
 ctx.save()
 const leaf=z>.895
 const f=(y+t*(leaf?.043:.014)*(1+z))%1
 ctx.translate(w*x+Math.sin(t*.7+y*60)*(leaf?53:21)-(leaf?f*110:0),sky*(leaf?f:1-f))
 ctx.globalAlpha=Math.sin(f*Math.PI)*(.46+.33*Math.sin(t*1.8+x*45))
 if(leaf){
 ctx.rotate(t*1.6+x*50)
 ctx.scale(.6+x,Math.cos(t*2+y*33))
 ctx.fillStyle=x>.5?'#eb9527':'#ffce6c'
 ctx.beginPath();ctx.moveTo(-8,0);ctx.quadraticCurveTo(-2,-8,9,0);ctx.quadraticCurveTo(1,7,-8,0);ctx.fill()
 ctx.strokeStyle='#794018';ctx.lineWidth=.5;ctx.stroke()
 }else{
 ctx.fillStyle='#ffdb86';ctx.shadowColor='#ffb343';ctx.shadowBlur=7
 ctx.beginPath();ctx.arc(0,0,.4+z*1.8,0,7);ctx.fill()
 }
 ctx.restore()
 }
 for(let j=0;j<7;j++){
 const u=((t+8-j*.62)%29)/29
 const flap=Math.sin(t*5+j*3)*3-1
 ctx.save();ctx.translate(w*(.38+u*.46),sky*(.39-.13*u+.028*Math.sin(j*5+t*.32)))
 ctx.scale(.45+j*.084,.55+j*.084)
 ctx.globalAlpha=Math.sin(Math.PI*u)*.85;ctx.strokeStyle='#231c1b';ctx.lineWidth=1.45
 ctx.beginPath();ctx.moveTo(-7,flap);ctx.quadraticCurveTo(-3,flap-1,0,1);ctx.quadraticCurveTo(3,flap-1,7,flap);ctx.stroke();ctx.restore()
 }
}
requestAnimationFrame(animate)

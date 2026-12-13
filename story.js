const chapters=[
["Prologue",0],
["The Prince",1,"A sheltered life","Traditional accounts place Siddhartha Gautama’s birth at Lumbini, near the Himalayan foothills. His family belonged to the Shakya clan. Stories tell of a childhood surrounded by comfort.","Beyond the gates","On journeys outside the palace, the young prince is said to have seen an old man, a sick man and a corpse. Then he saw a wandering seeker. Could he, too, find peace in a world of change?","Impermanence","Even a perfect afternoon ends. The Buddha called this quality of changing things <em>anicca</em>. Our bodies, relationships and feelings all depend on conditions that change.","Think of a sound fading into silence. Can you hear the moment it changes? The same attention can help you notice a difficult feeling beginning to pass."],
["Departure",2,"Leaving home","Siddhartha left his family and the life he knew. As a wandering student he learned to enter deep states of concentration. When he emerged, the questions that drove him were still there.","What hurts?","Pain was easy to recognize. A subtler unease followed even pleasant moments. As soon as something felt good, the mind began asking how to keep it.","Understanding dukkha","<em>Dukkha</em> is often translated as suffering or unsatisfactoriness. It includes grief and physical pain, and the strain of asking changing things to give us lasting security.","Imagine applause after a performance. The pleasure is real. Notice the extra burden of needing everyone to applaud again tomorrow."],
["Middle Way",3,"At the river","For years Siddhartha pushed his body to extremes. He ate so little that he could barely stand. Then he remembered a childhood moment of quiet concentration beneath a tree.","The Middle Way","He accepted food and regained strength. His five companions thought he had given up. Siddhartha had found another way to practice, free from both indulgence and self-punishment.","The Middle Way","A musician needs a string tight enough to sing and loose enough to vibrate. Early Buddhist texts use this image to describe how we can balance effort in practice.","Try resting your attention on a single breath. When your mind wanders, bring it back gently. That small return takes both energy and kindness."],
["Awakening",0,"Under the Bodhi tree","At Bodh Gaya, Siddhartha sat beneath a fig tree. Tradition tells of a long night facing fear and temptation. By dawn he understood how suffering arises and how it can cease.","The awakened one","He became known as the Buddha, meaning “the awakened one.” He taught that greed, hatred and delusion can end. Buddhists call this freedom nirvana.","Seeing the self","We say “I am angry” as though anger defines us. Look closer and there are changing sensations, memories and thoughts, each arising for a reason.","The teaching of <em>anatta</em>, or non-self, asks us to examine whether any of these experiences is a permanent, independent self. Seeing how they depend on conditions opens up the possibility of change."],
["First Teaching",4,"The deer park","Near Varanasi, at Sarnath, the Buddha found his five former companions. He offered them four truths to investigate, much as a physician studies an illness and its cure.","Four Noble Truths","Life involves suffering. Craving feeds it. When craving ends, suffering can end. The fourth truth is a course of practice that leads to freedom, called the Noble Eightfold Path.","The Eightfold Path","<em>Wisdom.</em> Right view and right intention help us see suffering clearly and choose kindness over harm.","<em>Ethical conduct.</em> Right speech, right action and right livelihood bring that intention into our words, deeds and work.","<em>Mental training.</em> Right effort, right mindfulness and right concentration train us to recognize and cultivate helpful states of mind.","Consider a harsh message. Pause, notice the urge to retaliate, and ask what reply would be both true and kind."],
["Legacy",5,"A living community","For decades the Buddha traveled on foot, teaching people from many walks of life. Monks and nuns formed a community, the Sangha, supported by lay followers who also practiced his teachings.","A final lesson","At Kushinagar the Buddha died. His passing brought the teaching of impermanence close to his students. Today, Buddhists around the world carry the practice forward in many different ways.","Karma and rebirth","Karma means intentional action. A decision to act generously can shape the person we become and change the lives of those around us.","Many Buddhist traditions teach that the effects of action also reach across lifetimes. They call the ongoing cycle of birth and death <em>samsara</em>. The Buddha’s final passing is called parinirvana, the end of rebirth for an awakened being."]
]
const $=s=>document.querySelector(s)
const main=$('main'),nav=$('nav'),dialog=$('dialog'),art=$('#art'),toggle=$('#toggle')
const arrow='<svg width="23" height="22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 11H21M13 3L21 11L13 19"/></svg>'
const play='<svg width="16" height="18" fill="currentColor" viewBox="0 0 16 18"><path d="M2 1Q2 0 4 1L15 8Q16 9 15 10L4 17Q2 18 2 16Z"/></svg>'
$('#prev').innerHTML=$('#next').innerHTML=arrow
let chapter=0,beat=0,elapsed=0,playing=false,ended=false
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
 chapter=i;beat=b;elapsed=0;playing=!!i&&run;ended=false
 const c=chapters[i]
 document.body.classList.toggle('reading',!!i)
 Array.from(art.children).forEach((img,j)=>img.classList.toggle('show',j===c[1]))
 Array.from(nav.children).forEach((btn,j)=>{btn.classList.toggle('active',i===j);btn.setAttribute('aria-current',i===j?'step':'false')})
 main.innerHTML='<section>'+(i?
 '<div class="tag">Chapter 0'+i+' &nbsp; / &nbsp; 06</div><h2>'+c[2+b*2]+'</h2><p>'+c[3+b*2]+'</p><button class="study">'+c[6]+' &nbsp; +</button><div class="meter"><div></div></div>':
 '<div class="tag">An animated journey</div><h1>The Life of<br>the <em>Buddha</em></h1><p>Follow the journey of Siddhartha Gautama and discover the teachings that became Buddhism.</p><button class="primary">'+play+'Begin the journey</button>')+'</section>'
 $('main button').onclick=i?()=>panel('<div class="tag">The teachings</div><h2>'+c[6]+'</h2>'+c.slice(7).map(t=>'<p>'+t+'</p>').join('')):()=>go(1)
 controls()
 if(sound)chime()
}
function panel(content){
 $('article').innerHTML=content
 dialog.showModal();dialog.scrollTop=0
}
$('#menu').onclick=()=>{
 panel('<div class="tag">Chapters</div><br>'+chapters.map(([name],i)=>'<button><small>0'+i+'</small>'+name+'</button>').join('')+'<button>History &amp; sources</button>')
 document.querySelectorAll('article button').forEach((btn,i)=>btn.onclick=()=>{
 if(i===7)panel('<div class="tag">Reading guide</div><h2>History & sources</h2><p>Gautama probably lived around the fifth century BCE in northern South Asia. His exact dates are uncertain. The four sights, palace life and details of the night of awakening belong to Buddhist storytelling traditions. The illustrations are imaginative interpretations.</p><p><a target="_blank" href="https://plato.stanford.edu/entries/buddha/">Stanford Encyclopedia of Philosophy · Buddha</a></p><p><a target="_blank" href="https://www.accesstoinsight.org/tipitaka/sn/sn56/sn56.011.than.html">The first discourse · SN 56.11</a></p><p><a target="_blank" href="https://suttacentral.net/mn36/en/sujato">The Buddha recalls his search · MN 36</a></p>')
 else{dialog.close();go(i)}
 })
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&e.clientX<dialog.getBoundingClientRect().left)dialog.close()}
$('#home').onclick=()=>go(0)
$('#next').onclick=()=>chapter&&!beat?go(chapter,1):go(chapter+1)
$('#prev').onclick=()=>beat?go(chapter):go(chapter-1,chapter>1?1:0)
toggle.onclick=()=>{if(ended)return go(1);playing=!playing;controls()}
document.onkeydown=e=>{
 if(dialog.open)return
 if(e.key==='ArrowRight')$('#next').click()
 if(e.key==='ArrowLeft')$('#prev').click()
 if(e.code==='Space'&&e.target===document.body){e.preventDefault();chapter?toggle.click():go(1)}
}
let audio,sound=false
function tone(hz,duration,level){
 const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime
 osc.frequency.value=hz;osc.connect(gain).connect(audio.destination)
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(level,t+.25)
 gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
 osc.start();osc.stop(t+duration)
}
function chime(){
 const n=[293.66,369.99,440,493.88,587.33][Math.floor(Math.random()*5)]
 tone(n,9,.067);tone(n*2.01,5,.015);tone(146.83,14,.05);tone(220,12,.025)
}
$('#sound').onclick=()=>{
 audio??=new AudioContext()
 sound=!sound
 if(sound){audio.resume();chime()}else audio.suspend()
 $('#state').textContent=sound?'Sound on':'Sound off'
 $('#sound').setAttribute('aria-pressed',sound)
}
setInterval(()=>{if(sound)chime()},6800)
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
 elapsed+=dt
 $('.meter div').style.width=(beat+elapsed/15500)*50+'%'
 if(elapsed>=15500){
 if(!beat)go(chapter,1)
 else if(chapter<6)go(chapter+1)
 else{playing=false;ended=true;controls()}
 }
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


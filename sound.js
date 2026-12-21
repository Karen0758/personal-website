// Local Web Audio foley. No recordings or external audio requests.
(()=>{
let context,master,voice,muted=false
const sw=document.querySelector('#sfx')
try{muted=localStorage.getItem('yt-muted')==='1'}catch{}
const paint=()=>{sw.title=muted?'开启音效':'关闭音效';sw.setAttribute('aria-pressed',String(!muted))}
paint()
function start(){
 if(!context){context=new AudioContext();master=context.createGain();master.gain.value=.58;master.connect(context.destination)}
 if(context.state==='suspended')context.resume().catch(()=>{})
}
function sample(len,f){
 const sr=context.sampleRate,b=context.createBuffer(1,Math.ceil(sr*len),sr),d=b.getChannelData(0)
 for(let i=0;i<d.length;i++){const t=i/sr;d[i]=f(t)*Math.min(1,t/.003,(len-t)/.018)}
 const src=context.createBufferSource();src.buffer=b;src.connect(master);src.start();return src
}
const sin=x=>Math.sin(2*Math.PI*x),rand=()=>Math.random()*2-1
function purr(){
 if(voice)voice.stop()
 let phase=0,lo=0,mid=0
 voice=sample(2.12,t=>{
  const breath=.62+.38*sin(t*1.08-.17),r=rand()
  phase+=(23+3*breath+sin(t*3.7)*.38)/context.sampleRate
  lo+=.042*(r-lo);mid+=.132*(r-mid)
  let pulse=(.5+.5*sin(phase))**3
  return Math.min(1,t/.09,(2.12-t)/.33)*breath*((.44*lo+.19*mid+.13*sin(phase*5)+.085*sin(phase*7+.16))*pulse+.08*sin(phase*4))
 })
}
function flip(){
 let a=0,b=0
 sample(.32,t=>{const r=rand();a+=.23*(r-a);b+=.68*(r-b)
 const env=.24*Math.exp(-(((t-.075)/.049)**2))+.12*Math.exp(-(((t-.185)/.036)**2))+.27*Math.exp(-(((t-.215)/.008)**2))
 return (b-a)*env*(.83+.17*sin(t*73))})
}
function tap(i){
 const f=[659.25,830.61,987.77,1174.66][i]
 sample(.255,t=>.27*rand()*Math.exp(-265*t)+.138*sin(f*t)*Math.exp(-20*t)+.045*sin(f*2.01*t)*Math.exp(-36*t)+.08*sin(270*t)*Math.exp(-97*t))
}
document.addEventListener('click',e=>{
 let b=e.target.closest('button');if(!b)return
 if(b===sw){muted=!muted;paint();try{localStorage.setItem('yt-muted',muted?'1':'0')}catch{}
 if(master)master.gain.value=muted?0:.58
 if(muted&&voice)voice.stop();if(muted&&window.speechSynthesis)speechSynthesis.cancel()}
 if(muted||!window.AudioContext)return
 try{
 if(b.id==='cat'){start();purr()}
 else if(['book','turn'].includes(b.id)){start();flip()}
 else if(b.matches('.keys button')){start();tap([...b.parentElement.children].indexOf(b))}
 else if(b.matches('#spin,#again,#hang,#fruit,#sfx,#listen,.sample button')){start();tap(3)}
 }catch{}
},true)
})()

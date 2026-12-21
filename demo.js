(()=>{
const $=one
const places=['想散散心，就去找大银杏和避雨亭。','想了解非自杀性自伤，可以先去玻璃阅览厅。','想看看别人的经历，去小桥对面的蓝门。','想找人说说，留意居民区里的灯和红邮筒。']
const canvas=$('#stage'),photo=$('#photo'),buttons=[...document.querySelectorAll('#stops button')]
const loader=$('#paper-loading'),loaderText=$('#paper-loading-text'),retry=$('#paper-retry')
let scene,load,frame,index=1,live=false,version=0,failed=false,wantPlay=false
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
function setLoader(state,text){
 if(!loader)return
 loader.dataset.state=state
 if(text)loaderText.textContent=text
 if(retry)retry.hidden=state!=='failed'
 loader.setAttribute('aria-hidden',state==='ready'||state==='off'?'true':'false')
}
function draw(t,dt,end){
 const s=[24,76,130.4,181][index]
 scene.draw({x:scene.pathX(s),s,stop:index,started:true,settleFront:end,snapCamera:true,front:s-4+72*Math.min(1,t/.58),headingToward:Math.PI,reduced:reduced.matches},dt,t)
}
function fail(){canvas.dataset.state="fallback";failed=true;live=false;canvas.hidden=true;cancelAnimationFrame(frame);load=null;setLoader('failed','3D 场景暂时没有加载出来')}
function warm(){
 if(!load)load=new Promise(resolve=>{
 const script=document.createElement('script');script.src='garden.js';script.async=true
 script.onerror=()=>{script.remove();fail();resolve()}
 script.onload=()=>{try{scene=createPaperGarden();scene.attach(canvas);scene.setBasic(false);canvas.hidden=false;draw(3,0,true);canvas.dataset.state="ready";failed=false;setLoader('ready');if(wantPlay){wantPlay=false;play()}}catch{fail()}resolve()}
 document.head.append(script)
 })
 return load
}
function play(){
 if(failed)return
 scene.refold();scene.size()
 let last=0,t=0
 function step(now){
 try{
 const dt=last?Math.min((now-last)/1000,.095):.016;last=now;t+=dt
 const done=reduced.matches||t>=1.58
 draw(done?3:t,dt,done);canvas.style.opacity='1';live=true
 if(!done)frame=requestAnimationFrame(step)
 }catch{fail()}
 }
 step(performance.now())
}
async function select(i){
 const id=++version
 cancelAnimationFrame(frame);index=i;live=false;canvas.style.opacity=0
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 $('#spot').textContent=places[i];photo.src='site'+i+'.webp';photo.alt='PaperMap 纸艺场景 · '+buttons[i].textContent
 if(reduced.matches)return
 if(!scene||failed)wantPlay=true
 await warm();if(id===version&&scene&&!failed){wantPlay=false;play()}
}
buttons.forEach((b,i)=>b.onclick=()=>select(i))
$('#spot').textContent=places[1]
$('#fold').onclick=()=>select(index)
canvas.addEventListener('webglcontextlost',fail)
new ResizeObserver(()=>{if(live&&canvas.clientWidth){scene.size();draw(3,0,true)}}).observe(canvas)
if(retry)retry.onclick=e=>{e.stopPropagation();failed=false;canvas.hidden=false;setLoader('loading','PaperMap 3D 场景加载中…');warm()}
// Let the page's own images load first, then fetch the 3D scene in idle time.
function startLater(){
 if(reduced.matches||canvas.closest('[hidden]')){setLoader('off');return}
 setLoader('loading','PaperMap 3D 场景加载中…')
 const idle=()=>window.requestIdleCallback?requestIdleCallback(()=>warm(),{timeout:2500}):setTimeout(()=>warm(),600)
 if(document.readyState==='complete')idle();else window.addEventListener('load',idle,{once:true})
}
startLater()
})()

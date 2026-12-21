// Small local interactions; each row is optional in the homepage editor.
(()=>{
function sample(id,html,init){
 const row=one('[data-project="'+id+'"]')
 if(!row)return
 const box=make('div','')
 box.className='sample '+id
 box.innerHTML=html
 row.append(box)
 init(box,box.querySelector('output'))
}
sample('momo','<div><button>新同事</button><button>老朋友</button><button>邻居</button></div><output></output>',(box,out)=>{
 const lines=[['午饭一起去吗？附近有什么好吃的？','你刚来的时候，最先认识了谁？'],['刚听到一首老歌，想起你了。最近好吗？','上次说要去的小店，还想去吗？'],['你家窗台的薄荷长得真好，怎么养的？','你也常来这里遛狗吗？']]
 const keys=[...box.querySelectorAll('button')]
 let last=-1,n=0
 function talk(i){n=last===i?1-n:0;last=i;keys.forEach((k,j)=>k.setAttribute('aria-pressed',i===j));out.textContent=lines[i][n]}
 keys.forEach((k,i)=>k.onclick=()=>talk(i));talk(0)
})
sample('scent','<div class="sky"><svg viewBox="0 0 150 92" aria-hidden="true"><path d="M21 54 L76 21"/><path d="M76 21 L124 65"/><path d="M124 65 L21 54"/><path d="M21 54 49 78M76 21 110 12M124 65 142 38"/></svg><button>柑橘</button><button>白花</button><button>雪松</button></div><output></output>',(box,out)=>{
 const keys=[...box.querySelectorAll('button')]
 const collection=new Set([0])
 function show(){
 keys.forEach((b,i)=>b.setAttribute('aria-pressed',collection.has(i)))
 out.textContent=collection.size?[...collection].map(i=>keys[i].textContent).join(' · '):'点选香调'
 box.querySelectorAll('path').forEach((path,i)=>{const on=collection.has(i)&&collection.has((i+1)%3);path.style.opacity=on?1:.28;path.style.strokeDasharray=on?'none':'3 3';path.style.strokeWidth=on?2:1})
 }
 keys.forEach((b,i)=>b.onclick=()=>{if(!collection.delete(i))collection.add(i);show()})
 show()
})
sample('six','<button aria-label="切换 SIX 中英文标语"><span class="cast"><svg viewBox="193 214 90 87"><image href="six-seated.webp" width="322" height="300"/></svg><svg viewBox="72 7 100 290"><image href="six-middle.webp" width="201" height="300"/></svg><svg viewBox="436 155 88 136"><image href="six-walker.webp" width="533.33" height="300"/></svg></span><output></output></button>',(box,out)=>{
 let en=false
 function change(){out.lang=en?'en':'zh-CN';out.textContent=en?'An investment fund supporting women founders':'支持女性创始人的投资基金';box.querySelector('button').setAttribute('aria-pressed',en)}
 box.querySelector('button').onclick=()=>{en=!en;change()};change()
})
sample('metro','<button aria-label="乘上海地铁二号线前往下一站"><span class="rail"><i></i><i></i><i></i><i></i><svg viewBox="0 0 56 30" aria-hidden="true"><rect x="8" y="23" width="39" height="6" rx="3" fill="#314737"/><path d="M2 24V5Q2 2 6 2H42Q51 2 54 20V24Z" fill="#fffdf2" stroke="#314737" stroke-width="2"/><path d="M3 19H52" stroke="#80b54a" stroke-width="4"/><path fill="#426457" d="M7 6H16V14H7ZM20 6H29V14H20ZM35 6H45L49 14H35Z"/></svg></span><output></output></button>',(box,out)=>{
 const stations=['人民广场','南京东路','陆家嘴','东昌路']
 let i=0,d=1
 function stop(){box.style.setProperty('--x',i*100/3+'%');out.textContent=stations[i]+' → '+stations[i+d]}
 box.querySelector('button').onclick=()=>{i+=d;if(i===3||i===0)d=-d;stop()};stop()
})
})()

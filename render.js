const one=s=>document.querySelector(s)
const make=(tag,str)=>{let e=document.createElement(tag);e.textContent=str;return e}
const link=(t,u)=>{let a=make('a',t);a.href=u;return a}
const styled=(tag,str,cls)=>{const e=make(tag,str);e.className=cls;return e}
const work=id=>profile.works.find(w=>w.id===id)
const previewData={
 visual:{label:'个人视觉系统',title:'杨桃乱逛视觉 VI Skill',desc:'把头像、字体、配色、封面和网页规则整理成可以复用的 Skill。',image:'visual-skill.png'},
 workbench:{label:'无痕未来 · Newsletter 工作台',title:'月报卡片工作台',desc:'把研究、亲历者表达与公益动态整理成按时间分组的编辑卡片。',image:'workbench.png'}
}
const previewPanel=make('div','')
previewPanel.className='bio-preview';previewPanel.id='bio-preview';previewPanel.hidden=true
previewPanel.setAttribute('role','tooltip')
previewPanel.innerHTML='<img alt=""><div><small></small><b></b><p></p></div>'
document.body.append(previewPanel)
function previewLink(label,url,key){
 const a=link(label,url);a.className='bio-link';a.target='_blank';a.rel='noopener'
 if(key){a.dataset.preview=key;a.setAttribute('aria-describedby','bio-preview')}
 return a
}
function setPreview(anchor){
 const data=previewData[anchor.dataset.preview];if(!data)return
 const img=previewPanel.querySelector('img');img.src=data.image;img.alt=data.title+'预览'
 previewPanel.querySelector('small').textContent=data.label;previewPanel.querySelector('b').textContent=data.title;previewPanel.querySelector('p').textContent=data.desc
 previewPanel.dataset.kind=anchor.dataset.preview
 previewPanel.hidden=false
 const rect=anchor.getBoundingClientRect(),gap=14,pad=14,maxLeft=innerWidth-previewPanel.offsetWidth-pad
 previewPanel.style.left=Math.max(pad,Math.min(rect.left,maxLeft))+'px'
 let top=rect.bottom+gap;if(top+previewPanel.offsetHeight>innerHeight-pad)top=Math.max(pad,rect.top-previewPanel.offsetHeight-gap)
 previewPanel.style.top=top+'px'
}
let hideTimer
function clearPreview(){clearTimeout(hideTimer);previewPanel.hidden=true}
function scheduleHide(){clearTimeout(hideTimer);hideTimer=setTimeout(()=>{if(!previewPanel.matches(':hover'))clearPreview()},180)}
previewPanel.addEventListener('pointerenter',()=>{clearTimeout(hideTimer);previewPanel.hidden=false});previewPanel.addEventListener('pointerleave',clearPreview)
document.addEventListener('keydown',e=>{if(e.key==='Escape')clearPreview()})
const intro=document.querySelectorAll('.words p')
const bioRows=[
 ()=>['我学过法学和社会工作。'],
 ()=>['做过',styled('strong','生态伙伴运营','bio-role'),'和 ',styled('strong','AI 游戏创作者运营','bio-role'),'。'],
 ()=>['我发起了',previewLink('无痕未来 Future Beyond Scars','https://www.futurebeyondscars.cn/'),'，尝试在自伤议题下建立',styled('mark','安全的线上庇护所','bio-mark'),'。'],
 ()=>['我参与了',previewLink('SIX Fund 女性投资基金项目','https://infrasix.info/'),'，希望支持更多优秀的女性创始人获得募资。'],
 ()=>['我喜欢探索 AI 工具，运用 AI 打造自己的',previewLink('杨桃乱逛视觉 VI Skill','visual-skill.html','visual'),'、',previewLink('Reddit 用户洞察 Skill','https://github.com/Karen0758/reddit-user-insights-skill'),'、',previewLink('月报卡片工作台','monthly-workbench.html','workbench'),'。'],
 ()=>['我做了 AI 短片',previewLink('《粘土小人》','https://www.bilibili.com/video/BV1V8uj6FE6f/'),'和',previewLink('《线团》','https://www.bilibili.com/video/BV1reCRzSEE3/'),'，全网播放超 ',styled('strong','5w+','bio-metric'),'。']
]
bioRows.forEach((row,i)=>intro[i]?.replaceChildren(...row()))
intro[0]?.classList.add('bio-base')
document.querySelectorAll('.bio-link[data-preview]').forEach(a=>{
 a.addEventListener('pointerenter',()=>setPreview(a));a.addEventListener('pointerleave',scheduleHide)
 a.addEventListener('focus',()=>setPreview(a));a.addEventListener('blur',clearPreview)
})
one('#keyline').textContent=profile.angles[0]
const social=one('.end>div:nth-child(3)')
social.replaceChildren(make('b','在别处'))
for(const [t,u] of Object.entries(profile.links))if(u)social.append(link(t,u))
if(profile.links.GitHub)one('.caption a').href=profile.links.GitHub
one('#listen b').textContent='超 '+profile.hours.toLocaleString('en-US')+' 小时'
one('#listen small').textContent='换算成天 ↻'
const fixed={map:one('.projects article'),world:one('.projects article:last-child'),film1:one('#film'),film2:one('#film2'),film3:one('#film3')}
for(const [id,el] of Object.entries(fixed))if(!work(id))el.hidden=true
for(const w of profile.works){
const el=fixed[w.id]
if(el){
const a=el.querySelector('h3 a'),p=el.querySelector('p')
a.textContent=w.title;a.href=w.url
p.textContent=w.desc
if(el.querySelector('.still')){
el.querySelector('.still').href=w.url;el.querySelector('.still').ariaLabel='观看'+w.title
el.querySelector('small').textContent=w.type
if(w.id==='film1')p.append(' ',link('相关网站','https://www.futurebeyondscars.cn/'),' · ',link('项目通讯','https://newsletter.futurebeyondscars.cn/'))
}
el.parentNode.append(el)
}else{
let line=make('div',''),p=make('p','')
line.className='line';line.dataset.project=w.id
p.append(w.url?link(w.title,w.url):make('b',w.title),make('span',w.desc))
if(w.note)p.append(make('small',w.note))
line.append(make('small',w.type),p);one('#list').append(line)
}
}
for(const s of ['.projects','.works','#list']){
const e=one(s)

if(!e.querySelector(':scope>div,:scope>article:not([hidden])'))e.previousElementSibling.hidden=e.hidden=true
}
const metrics=[['小红书 · 杨桃乱逛',profile.links['小红书'],'阅读',profile.redViews,'获赞',profile.redLikes],['小红书 · 了不起',profile.links['小红书 · 了不起'],'阅读',profile.red2Views,'获赞',profile.red2Likes],['哔哩哔哩',profile.links['哔哩哔哩'],'播放',profile.views,'获赞',profile.likes]]
for(const [name,u,label,n,l,m] of metrics){
 const item=make('div','')
 item.append(u?link(name,u):make('b',name))
 const nums=[[n,label],[m,l]].filter(([v])=>typeof v==='number')
 for(const [num,unit] of nums){const span=make('span','');span.append(make('strong',num.toLocaleString('en-US')),' '+unit);item.append(span)}
 if(!nums.length)item.append(make('small',u?'去主页看看':'暂无公开数据'))
 one('.reach').append(item)
}
const posts=profile.posts||[]
if(!posts.length)one('#posts').append(make('p','这里会记下我在公益、社群和创作者研究里遇到的问题。第一篇还没发布。'))
for(const post of [...posts].sort((a,b)=>b.date.localeCompare(a.date))){
 const row=make('article',''),box=make('div','')
 row.append(make('time',post.date),box)
 if(post.url)box.append(link(post.title,post.url))
 else{const d=make('details','');d.append(make('summary',post.title),make('p',post.body));box.append(d)}
 if(post.summary)box.append(make('small',post.summary))
 one('#posts').append(row)
}
if(profile.podcasts?.length){
 const d=make('details','');d.className='pod-list';d.append(make('summary','我常听的播客'))
 for(const p of profile.podcasts){
 const line=make('p',''),n=Math.round(p.seconds/60)
 line.append(make('b',p.name),make('small',(p.estimate?'进度估算 · ':'')+Math.floor(n/60)+' 小时 '+n%60+' 分'))
 d.append(line)
 }
 one('.tiles').after(d)
}

const $=s=>document.querySelector(s)
const themeBtn=$('#theme')
function applyTheme(night){
 document.body.classList.toggle('night',night)
 themeBtn.setAttribute('aria-pressed',String(night))
 themeBtn.title=night?'切换到日间模式':'切换到夜间模式'
}
try{if(localStorage.getItem('yt-night')==='1')applyTheme(true)}catch{}
themeBtn.onclick=()=>{
 const night=!document.body.classList.contains('night')
 applyTheme(night)
 try{localStorage.setItem('yt-night',night?'1':'0')}catch{}
}
const schoolRef=$('.ref')
if(schoolRef)schoolRef.onclick=e=>{const a=$('#school');a.hidden=!a.hidden;e.currentTarget.setAttribute('aria-expanded',!a.hidden)}
$('#fruit').onclick=()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#fruit img').animate([{transform:'rotate(-10deg)'},{transform:'rotate(5deg)'}],{duration:580})}
const hangBtn=$('#hang')
if(hangBtn)hangBtn.onclick=()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#hang img').animate([{transform:'rotate(0deg)'},{transform:'rotate(14deg)'},{transform:'rotate(-11deg)'},{transform:'rotate(6deg)'},{transform:'rotate(0deg)'}],{duration:720,easing:'ease-out'})}
$('#cat').onclick=e=>$('#catline').textContent=e.currentTarget.classList.toggle('squint')?'呼噜噜噜噜……':'很会照顾猫。支持领养代替购买。'
const total=days.reduce((s,d)=>s+d[1],0)
const summary='过去一年有 '+total+' 次 GitHub 贡献。'
$('#date').textContent=(window.syncStatus?window.syncStatus+' · ':'截至 ')+''+days.at(-1)[0].replaceAll('-','.')
$('#stats').textContent=summary
const offset=new Date(days[0][0]).getUTCDay()
const grid=$('#grid')
for(let i=0;i<offset;i++)grid.append(document.createElement('i'))
days.forEach(([d,n,l],i)=>{
const btn=document.createElement('button'),date=new Date(d)
const label=d+' · '+n+' 次贡献'
btn.className='l'+l;btn.tabIndex=i===days.length-1?0:-1;btn.setAttribute('aria-label',label)
btn.onmouseenter=btn.onfocus=()=>$('#stats').textContent=label
btn.onclick=()=>$('#stats').textContent=label
btn.onkeydown=e=>{let j=i+({ArrowLeft:-7,ArrowRight:7,ArrowUp:-1,ArrowDown:1}[e.key]);if(days[j]){e.preventDefault();btn.tabIndex=-1;let next=grid.children[j+offset];next.tabIndex=0;next.focus()}}
grid.append(btn)
if(date.getUTCDate()===1){let m=document.createElement('span');m.style.gridColumn=(Math.floor((i+offset)/7)+1)+' / span 3';m.textContent=date.getUTCMonth()+1+'月';$('#months').append(m)}
})
grid.onmouseleave=grid.onfocusout=()=>$('#stats').textContent=summary
$('.scroll').scrollLeft=1000
const books=[['scott.jpg','六论自发性','詹姆斯·C. 斯科特','30441554'],['ishiguro.jpg','长日将尽','石黑一雄','30142261'],['night.jpg','明亮的夜晚','崔恩荣'],['book.jpeg','足利女童连续失踪事件','清水洁']]
let page=0
$('#turn').onclick=$('#book').onclick=()=>{
 page=(page+1)%books.length
 const [src,name,author,id]=books[page],im=$('#book img')
 im.src=src;im.alt=name
 const title=make('b','《'+name+'》')
 if(id){const a=link(title.textContent,'https://book.douban.com/subject/'+id+'/');a.target='_blank';a.rel='noopener';title.replaceChildren(a)}
 $('#read').replaceChildren(author,document.createElement('br'),title)
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)im.animate([{transform:'perspective(450px) rotateY(-55deg) rotate(-3deg)'},{transform:'perspective(450px) rotateY(0deg) rotate(6deg)'}],{duration:235,easing:'ease-out'})
}
document.querySelectorAll('.keys button').forEach((el,i)=>el.onclick=()=>{
document.querySelectorAll('.keys button').forEach(b=>{const on=b===el;b.classList.toggle('pressed',on);b.setAttribute('aria-pressed',String(on))})
$('#keyline').textContent=profile.angles[i]
})
$('#random').onclick=()=>{let a=[...document.querySelectorAll('.projects h3 a,.still,.line a,#film p a')];a=a.filter(e=>!e.closest('[hidden]'));if(a.length)a[Math.floor(Math.random()*a.length)].click()}
$('#listen').onclick=()=>{
const b=$('#listen b'),inHours=b.textContent.includes('小时'),days=Math.floor(profile.hours/24)
b.textContent=inHours?'超 '+days+' 天':'超 '+profile.hours.toLocaleString('en-US')+' 小时'
$('#listen small').textContent=inHours?'换回小时 ↻':'换算成天 ↻'
$('#listen').title=inHours?'换算成小时':'换算成天数'
}


const sites=[['Short Trip','坐一趟手绘的猫咪电车。','https://alexanderperrin.com.au/paper/shorttrip/'],['The Pudding','用数据和图像讲故事。','https://pudding.cool/'],['Slow Roads','沿着公路慢慢开。','https://slowroads.io/'],['Draw A Fish','画条鱼，放进鱼缸。','https://drawafish.com/'],['Cloudgazing','发一会儿呆，看看云。','https://cloudgazing.online/'],['Internet Roadtrip','投票决定下一站。','https://neal.fun/internet-roadtrip/']]
let cursor=0
function show(){let [t,d,a]=sites[cursor];$('#pick').textContent=t;$('#pick').href=a;$('#hint').textContent=d}
show()
$('#again').onclick=$('#spin').onclick=()=>{cursor=(cursor+1)%sites.length;show();if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('#spin svg').animate([{transform:'rotate(0)'},{transform:'rotate(38deg)'}],{duration:620,easing:'ease-out'})}
$('#hang').onclick=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches){$('#hang').classList.toggle('tilt');return}$('#hang').animate([0,14,-9,4,0].map(n=>({transform:'rotate('+n+'deg)'})),{duration:1540,easing:'ease-in-out'})}

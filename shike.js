(()=>{
 const row=one('[data-project="food"]')
 if(!row)return
 row.id='shike'
 const tile=make('article','')
 tile.className='sample fridge-demo'
 tile.innerHTML=`<div class="little-house">
 <svg viewBox="0 0 164 143" aria-hidden="true">
 <path d="M5 61V52L26 39V15H44V29L80 7Q84 4 88 7L159 51V131Q159 139 151 139H13Q5 139 5 131Z" fill="#fcf6dc" stroke="#344738" stroke-width="3" stroke-linejoin="round"/>
 <path d="M10 52L30 41V19H40V35L84 11L154 53V61H10Z" fill="#ce5d3c"/>
 <rect x="72" y="30" width="24" height="28" rx="10" fill="#ffefd6"/>
 <circle cx="84" cy="42" r="7" fill="#23372a"/><circle cx="86" cy="40" r="2" fill="#fff"/>
 <rect x="11" y="62" width="142" height="70" rx="7" fill="#dce7b9" stroke="#495c34" stroke-width="2"/>
 </svg>
 <output aria-live="polite">番茄 × 2</output>
 <div><button aria-label="取出一个番茄" title="取出一个番茄">−</button><button aria-label="放入一个番茄" title="放入一个番茄">＋</button><button title="听库存" aria-label="听库存"><svg viewBox="0 0 24 24" width="20" height="18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 10v4m4-8v12m4-15v18m4-14v10m4-7v4"/></svg></button></div>
 </div><small>存取番茄，听听余量</small>`
 row.append(tile)
 let n=2,reset
 const [take,add,ask]=tile.querySelectorAll('button'),out=tile.querySelector('output')
 function display(){out.textContent='番茄 × '+n;take.disabled=n===0;add.disabled=n>=99}
 function press(diff){
 clearTimeout(reset);n+=diff;display()
 if(!diff){
 out.textContent='还有 '+n+' 个'
 if(window.speechSynthesis&&one('#sfx').getAttribute('aria-pressed')==='true'){
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance('冰箱里还有'+n+'个番茄。');u.lang='zh-CN';speechSynthesis.speak(u)
 }
 reset=setTimeout(display,1800)
 }
 }
 take.onclick=()=>press(-1);add.onclick=()=>press(1);ask.onclick=()=>press(0)
})()

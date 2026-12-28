const $=selector=>document.querySelector(selector)
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const audio=$('audio')
const music=$('#music')
const records=[
 {id:'tic-tac-toe',theme:'xo',name:'Tic Tac Toe',url:'https://three-in-a-row-scores-zka683.divineridge8192.chatgpt.site'},
 {id:'chess',theme:'chess',name:'Chess',url:'https://holiday-chess-scores-3fjng1.divineridge8192.chatgpt.site'}
]
const cards=[...document.querySelectorAll('.card')]
if(location.protocol==='file:'){
 $('.xo .launch').href='../Tic%20Tac%20Toe/index.html'
 $('.chess .launch').href='../Chess/index.html'
}
const overlay=$('#transition')
let busy=false
function showMusic(on){
 music.setAttribute('aria-pressed',String(on))
 music.querySelector('span').textContent=on?'Music on':'Music off'
}
async function playMusic(){
 audio.volume=.15
 try{await audio.play();showMusic(true)}
 catch{showMusic(false)}
}
music.onclick=async()=>{
 if(audio.paused)await playMusic()
 else{audio.pause();showMusic(false)}
 try{localStorage.setItem('hub.music',audio.paused?'off':'on')}catch{}
}
window.addEventListener('pageshow',()=>{
 overlay.hidden=true
 busy=false
 cards.forEach(el=>el.classList.remove('chosen'))
 try{if(localStorage.getItem('hub.music')==='on')playMusic()}catch{}
})
window.addEventListener('pagehide',()=>audio.pause())
function launch(card,url,random=false){
 if(busy)return
 busy=true
 overlay.querySelector('img').src=card.classList.contains('train')?'art/aurora.svg':'logo.svg'
 overlay.querySelector('strong').textContent=card.querySelector('h2').textContent
 if(motion.matches){location.assign(url);return}
 if(random)card.classList.add('chosen')
 setTimeout(()=>{
  overlay.hidden=false
  const fade=setInterval(()=>{audio.volume=Math.max(0,audio.volume-.015)},45)
  setTimeout(()=>{clearInterval(fade);location.assign(url)},560)
 },random?500:0)
}
for(const card of cards){
 card.onpointermove=e=>{
  if(motion.matches||e.pointerType==='touch')return
  const box=card.getBoundingClientRect()
  const x=(e.clientX-box.left)/box.width,y=(e.clientY-box.top)/box.height
  for(const [key,value] of Object.entries({x:x*100+'%',y:y*100+'%',rx:(.5-y)*6+'deg',ry:(x-.5)*7+'deg'})){
   card.style.setProperty('--'+key,value)
  }
 }
 card.querySelector('.launch').onclick=e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  launch(card,e.currentTarget.href)
 }
}
$('#random').onclick=()=>{
 const card=cards[Math.floor(Math.random()*cards.length)]
 if(!motion.matches)card.scrollIntoView({behavior:'smooth',block:'nearest'})
 launch(card,card.querySelector('.launch').href,true)
}
const dialog=$('dialog'),input=$('#room-code')
let roomCard
function openRoomDialog(card){
 roomCard=card
 const game=card.querySelector('h2').textContent
 $('#join-title').textContent=card.classList.contains('train')?'Join a train room':'Join a '+game+' room'
 dialog.querySelector('.launch').textContent='Continue to '+game
 input.value=''
 input.setCustomValidity('')
 dialog.showModal()
 input.focus()
}
$('#join').onclick=()=>openRoomDialog($('.chess'))
$('#join-xo').onclick=()=>openRoomDialog($('.xo'))
$('#join-heist').onclick=()=>openRoomDialog($('.heist'))
$('#join-train').onclick=()=>openRoomDialog($('.train'))
$('.close').onclick=()=>dialog.close()
input.oninput=()=>input.setCustomValidity('')
$('form').onsubmit=e=>{
 e.preventDefault()
 const code=input.value.trim().toUpperCase().replace(/[ -]/g,'')
 const usesRoom=roomCard.matches('.heist,.train')
 const validCode=usesRoom?/^[A-HJ-NP-Z2-9]{6}$/:/^[A-Z2-9]{6}$/
 if(!validCode.test(code)){
  input.setCustomValidity(usesRoom?'Use six letters or digits from 2 to 9, excluding I and O.':'Use six letters or digits from 2 to 9.')
  input.reportValidity()
  return
 }
 dialog.close()
 launch(roomCard,roomCard.querySelector('.launch').href+(usesRoom?'?room=':'?join=')+code)
}
// Each game owns its public results. This view only reads those results.
for(const game of records){
 const panel=document.createElement('article')
 panel.className='rank '+game.theme
 panel.innerHTML=`<h2><svg aria-hidden="true"><use href="#cup"/></svg>${game.name}</h2>
  <p role="status">Checking scores…</p><ol></ol>
  <a href="${game.url}" target="_blank" rel="noopener noreferrer">Full leaderboard <svg aria-hidden="true"><use href="#link"/></svg></a>`
 $('#leaderboards .cards').append(panel)
 game.panel=panel
}
async function refresh(game){
 if(document.hidden||$('#leaderboards').hidden||game.pending)return
 game.pending=true
 const status=game.panel.querySelector('p')
 try{
  const response=await fetch(game.url+'/scores',{cache:'no-store',signal:AbortSignal.timeout(9000)})
  if(!response.ok)throw Error()
  const data=await response.json()
  if(!Array.isArray(data))throw Error()
  status.textContent=data.length?'Top players · Live scores':'No wins yet. Be the first!'
  const top=data.slice(0,5)
  const hash=JSON.stringify(top)
  if(game.hash!==hash){
   const rows=top.map(({name,wins},i)=>{
    const li=document.createElement('li')
    li.innerHTML=`<b>${i+1}</b><span></span><strong></strong>`
    li.querySelector('span').textContent=name
    li.querySelector('strong').textContent=wins+(wins===1?' win':' wins')
    return li
   })
   game.panel.querySelector('ol').replaceChildren(...rows)
   game.hash=hash
  }
 }catch{
  status.textContent=(game.hash?'Showing last scores':'Scores unavailable')+' · Retrying…'
 }finally{game.pending=false}
}
function update(){records.forEach(refresh)}
function route(){
 const [tab,id]=location.hash.slice(1).split('/')
 const rankings=tab==='leaderboards'
 $('#games').hidden=rankings
 $('#leaderboards').hidden=!rankings
 $('h1').textContent=rankings?'Leaderboards':'Choose your game'
 for(const link of document.querySelectorAll('nav a')){
  if(link.hash===(rankings?'#leaderboards':'#games'))link.setAttribute('aria-current','page')
  else link.removeAttribute('aria-current')
 }
 for(const game of records)game.panel.classList.toggle('selected',game.id===id)
 update()
 const selected=$('.selected')
 requestAnimationFrame(()=>{
  window.scrollTo(0,0)
  if(selected&&matchMedia('(max-width:730px)').matches)selected.scrollIntoView({block:'nearest'})
 })
}
window.addEventListener('hashchange',route)
document.addEventListener('visibilitychange',update)
setInterval(update,15000)
route()

const sky=$('canvas'),ctx=sky.getContext('2d')
let snow=[],frame
function fall(){
 ctx.clearRect(0,0,innerWidth,innerHeight)
 for(const flake of snow){
  flake.y=(flake.y+flake.speed)%(innerHeight+8)
  flake.x+=.1*Math.sin(flake.y*.017+flake.phase)
  ctx.fillStyle='rgba(236,244,255,'+flake.opacity+')'
  ctx.beginPath()
  ctx.arc(flake.x,flake.y-4,flake.radius,0,Math.PI*2)
  ctx.fill()
 }
 if(!motion.matches)frame=requestAnimationFrame(fall)
}
function resize(){
 cancelAnimationFrame(frame)
 const ratio=Math.min(2,devicePixelRatio)
 sky.width=innerWidth*ratio
 sky.height=innerHeight*ratio
 sky.style.width=innerWidth+'px'
 sky.style.height=innerHeight+'px'
 ctx.scale(ratio,ratio)
 snow=Array.from({length:Math.min(290,innerWidth*innerHeight/4500)},()=>({
  x:Math.random()*innerWidth,y:Math.random()*innerHeight,
  phase:Math.random()*7,speed:.08+Math.random()*.38,opacity:.16+Math.random()*.65,radius:.4+Math.random()*1.6
 }))
 fall()
}
window.addEventListener('resize',resize)
motion.addEventListener('change',resize)
resize()

// Snowy miniature stages. All shapes are scalable, including the board and its pieces.
(()=>{
 let seed=2027
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const draw=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 function paint(id,colors,vertical=false){
  return `<linearGradient id="${id}" x2="${vertical?0:1}" y2="${vertical?1:0}">${colors.map((color,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="#${color}"/>`).join('')}</linearGradient>`
 }
 const spark='M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12'
 function trees(width,y,scale,fill,step=8){
  return `<g fill="${fill}">${draw(Math.ceil(width/step),i=>{
   const x=i*step
   const height=(.25+Math.abs(x/width-.5)*1.5)*(.4+rand())*scale
   return `<path transform="translate(${x} ${y+5}) scale(${height})" d="M0-96L-12-63L-6-66L-18-42L-10-45L-24-18L-14-23L-30 0H30L14-23L24-18L10-45L18-42L6-66L12-63Z"/>`
  })}</g>`
 }
 function sky(id,warm){
  const color=warm?'#ffbb9d':'#66f9e2'
  return `<defs>
   <radialGradient id="${id}Sky" cy=".76" r=".83"><stop stop-color="${color}"/><stop offset=".5" stop-color="${warm?'#a64c74':'#197d8c'}"/><stop offset="1" stop-color="${warm?'#342251':'#142046'}"/></radialGradient>
   <radialGradient id="${id}Light"><stop stop-color="#fffde5"/><stop offset=".18" stop-color="${color}" stop-opacity=".7"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="520" height="280" fill="url(#${id}Sky)"/>
  ${draw(110,i=>`<circle cx="${rand()*520}" cy="${rand()*196}" r="${rand()*1.4+.25}" fill="#fff9df" opacity="${rand()*.8+.15}"/>`)}
  <g opacity=".32" fill="${warm?'#512155':'#162450'}">
   <path d="M0 128L32 144 64 118 110 163 231 84 374 159 429 110 490 149 520 117V270H0Z"/>
   <path fill="#fffae9" d="M36 141L64 118 83 137 63 126 64 132 57 129ZM391 144L429 110 467 135 432 120 438 129 425 122Z"/>
  </g>
  ${trees(520,210,.62,warm?'#66315c':'#1c4765')}
  ${trees(520,239,1.1,warm?'#3d224d':'#122f4a')}
  <path fill="${warm?'#311c42':'#102a42'}" d="M0 210Q260 247 520 202V280H0Z"/>
  ${draw(14,i=>{
    const x=[72,453,119,368,226,54,416,94,305,480,150,329,403,27][i]
    const y=[80,112,44,27,23,161,56,193,77,39,131,143,196,32][i]
    return `<g transform="translate(${x} ${y}) scale(${i<4?1:.3+rand()*.42})"><g class="twinkle" style="animation-delay:-${rand()*3}s"><circle r="23" fill="url(#${id}Light)"/><path d="${spark}" fill="#fffce5"/></g></g>`
  })}
  `
 }
 function board(warm){
  const n=warm?3:8, size=230/n
  const tile=(i)=>warm?'url(#berry)':(Math.floor(i/n)+i%n)%2?'url(#jade)':'url(#pearl)'
  return `<g transform="translate(260 185) scale(1 .37) rotate(39)">
    <rect x="-116" y="-116" width="232" height="232" rx="13" fill="#08091c" transform="translate(44 55)" opacity=".55"/>
    ${draw(16,i=>`<rect x="-119" y="-119" width="238" height="238" rx="10" transform="translate(${(15-i)*1.55} ${(15-i)*1.91})" fill="${i===3||i===4||i===15?'url(#'+(warm?'roseEdge':'goldEdge')+')':warm?'#492044':'#10243c'}"/>`)}
    <rect x="-116" y="-116" width="232" height="232" rx="8" fill="${warm?'#2c153d':'#145354'}"/>
    ${draw(n*n,i=>`<rect x="${-115+(i%n)*size+(warm?3:0)}" y="${-115+Math.floor(i/n)*size+(warm?3:0)}" width="${size-(warm?6:0)}" height="${size-(warm?6:0)}" rx="${warm?8:1}" fill="${tile(i)}" stroke="${warm?'#ffbdac':'#aee7c6'}" stroke-width="${warm?1.8:.4}"/>`)}
   </g>`
 }
 function candy(isX){
  const path=isX?'<path d="M-43-43L43 43M-43 43L43-43"/>':'<circle r="51"/>'
  const colors=isX?['#ad214b','#f83f59','#ffe4b1','url(#coral)']:['#0d7e89','#17bfac','#fffedd','url(#mint)']
  return `<g transform="translate(${isX?'192 117) rotate(-12':'324 129) rotate(13'})" fill="none" stroke-linecap="round">
   ${draw(14,i=>`<g transform="translate(${(isX?1:-1)*(13-i)*.55} ${13-i})" stroke="${colors[i<9?0:i<12?1:i===12?2:3]}" stroke-width="${i===13?31:34}">${path}</g>`)}
   <path stroke="#ffffe8" stroke-width="4" opacity=".88" d="${isX?'M-52-46q2-12 13-7l17 17M15-31l20-20q7-6 14 0M-51 37l23-24M21 7l22 22':'M-58-16A60 60 0 0 1-12-59M1-60q11 0 19 4M-41 8q1 11 9 19'}"/>
   <path transform="translate(${isX?'45 -55':'39 -47'})" d="${spark}" fill="white"/>
  </g>`
 }
 const xo=`<defs>
  ${paint('berry',['ffab9a','bd5d79','683465'],true)}
  ${paint('roseEdge',['ffa186','fff5bb','ff827c','ffcf90'])}
  ${paint('coral',['ffcc9f','ff7969','ff4158','ff7d65'],true)}
  ${paint('mint',['e6ffe0','60ffdf','1bcbb1','5fffe5'],true)}
 </defs>
 ${board(true)}
 <g class="pieces"><ellipse cx="260" cy="183" rx="124" ry="25" fill="#290c30" opacity=".54"/>${candy(false)}${candy(true)}</g>`
 function foot(x,y,w,fill){
  return `<g transform="translate(${x} ${y}) scale(${w} 1)">
   <ellipse cy="4" rx="57" ry="13" fill="#06122b" opacity=".6"/>
   <path fill="url(#${fill})" stroke="#ffdd9b" d="M-52 0Q-55-14-40-19L-33-31H33L40-19Q55-14 52 0C48 15-48 15-52 0"/>
   <path fill="url(#goldEdge)" d="M-52-5Q0 12 52-5V0Q0 19-52 0ZM-42-21Q0-8 42-21V-16Q0-2-42-16Z"/>
  </g>`
 }
 const chess=`<defs>
  ${paint('jade',['144559','217675'],true)}
  ${paint('pearl',['fff6cd','94cfbf'],true)}
  ${paint('goldEdge',['ce833a','ffefab','ffd077','af6828','ffdb76'])}
  ${paint('ivory',['fac584','fff1ca','fffff6','ffedbe','c48247','fff5bf'])}
  ${paint('onyx',['456c82','162239','314d64','0d1b32','07122b','42657a'])}
 </defs>${board(false)}
 <g class="pieces">
 <g transform="translate(319 23)">
  <path fill="url(#goldEdge)" stroke="#fff2b0" d="M-5 0H5V11H16V20H5V37H-5V20H-16V11H-5Z"/>
  <path fill="url(#onyx)" stroke="#ffdd91" stroke-width="1.7" d="M-37 40Q-34 28 0 35Q34 28 37 40L23 75Q15 111 37 137Q0 150-37 137Q-15 111-23 75Z"/>
  <path fill="url(#goldEdge)" d="M-37 40Q0 52 37 40L34 49Q0 60-34 49ZM-25 68Q0 74 25 68Q30 73 25 77Q0 84-25 77Q-30 73-25 68ZM-23 81Q0 86 23 81V84Q0 89-23 84Z"/>
  <path stroke="#92cfd4" stroke-width="3" fill="none" d="M-28 51L-22 64M-15 89Q-13 114-24 129"/>
  ${foot(0,163,.96,'onyx')}
 </g>
 <g transform="translate(212 46)">
  <path fill="url(#ivory)" stroke="#fffadf" stroke-linejoin="round" stroke-width="2" d="M-36 123Q-38 104-17 89Q5 74-2 61L-33 74Q-42 89-54 78L-61 70Q-65 63-55 54L-31 23L-32 4L-17 15L-12-2L0 12C55 16 62 76 41 125Q0 138-36 123Z"/>
  <path fill="#b47d4d" d="M0 12Q48 21 32 98Q31 47 12 32L22 56Q8 23-10 23ZM-40 72L-2 57Q7 72-15 86Q0 70-5 65L-34 74L-47 80ZM-26 34L-11 30Q-22 44-26 34Z"/>
  <path stroke="#9f6838" fill="none" stroke-width="3" stroke-linecap="round" d="M-55 65l4-5M-24 52L-6 41M21 32L43 36M31 47L49 52M37 64L50 71M38 82L47 92M36 101L44 108"/>
  <path stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" d="M-44 51L-35 39M-23 109Q14 89 10 66"/>
  ${foot(0,151,1,'ivory')}
 </g></g>`
 const heist=`<defs>
   ${paint('brass',['fff3bc','c78328','fff5cc','e4a343'],true)}
   <radialGradient id="clockLight"><stop stop-color="#ffdf89" stop-opacity=".8"/><stop offset="1" stop-color="#ffac5b" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="520" height="275" fill="#142340" opacity=".55"/>
  <circle cx="260" cy="133" r="155" fill="url(#clockLight)"/>
  <g class="pieces">
   <circle cx="260" cy="27" r="17" fill="none" stroke="url(#brass)" stroke-width="7"/>
   <rect x="249" y="39" width="22" height="19" rx="4" fill="url(#brass)"/>
   <circle cx="260" cy="141" r="94" fill="#0d203d" stroke="url(#brass)" stroke-width="10"/>
   <circle cx="260" cy="141" r="81" fill="none" stroke="#ffdb90" stroke-width="3" stroke-dasharray="2.3 6.18"/>
   ${draw(12,i=>`<path transform="rotate(${i*30} 260 141)" d="M260 66v11" stroke="#ffdc8a" stroke-width="5"/>`)}
   <circle cx="260" cy="141" r="52" fill="#192c43" stroke="#d59b4e" stroke-width="2"/>
   <path d="M209 64l12 29-9 8 25 18M314 216l-12-26 8-7-24-17" stroke="#ffdb89" stroke-width="3" fill="none"/>
   <path d="M260 141l-42-30m42 30 40-51" stroke="url(#brass)" stroke-width="7" stroke-linecap="round"/>
   <path class="clock-hand" d="M260 151V70" stroke="#81f4d9" stroke-width="2.5"/>
   <circle cx="260" cy="141" r="14" fill="#102841" stroke="#ffdb8a" stroke-width="2"/>
   <path d="M256 141a6 6 0 1 1 8 0l3 8h-14z" fill="#81f4d9"/>
   <g transform="translate(330 70)"><path class="twinkle" d="${spark}" fill="#fff5c5"/></g>
  </g>`
 for(const [id,art] of [['xo',xo],['chess',chess],['heist',heist]]){
  document.querySelector('.'+id+' .scene').innerHTML=`<svg viewBox="0 0 520 275">${sky(id,id==='xo')}${art}</svg>`
 }
 document.querySelector('#forest').innerHTML=`<svg viewBox="0 0 1440 400" preserveAspectRatio="none">${trees(1440,410,3.1,'#202042',39)}${trees(1440,422,2.5,'#11152f',52)}${trees(1440,450,1.9,'#0a0e25',33)}</svg>`
 for(const el of document.querySelectorAll('.lights')){
  el.innerHTML=`<svg viewBox="0 0 300 170"><path fill="none" stroke="#c89654" d="M-10 120Q190 87 290-15"/>${draw(10,i=>{
   const t=(i+.09)/10
   const y=120-66*t-69*t*t
   return `<g transform="translate(${-10+400*t-100*t*t} ${y})"><path stroke="#edae72" d="M0 0v10"/><ellipse class="bulb" style="animation-delay:-${i*.6}s" cy="13" rx="3.5" ry="5.5" fill="${['#ffe2a3','#ff9894','#8cffe5'][i%3]}"/></g>`
  })}</svg>`
 }
})()

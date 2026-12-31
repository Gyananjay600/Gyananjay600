// Run with Node.js 22+ from any directory. All inputs are local.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const path = file => new URL('../assets/' + file, import.meta.url)
const base64 = file => readFileSync(path(file)).toString('base64')
const esc = str => String(str).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
const white = '#F3F4F6', mint = '#34D399', gray = '#9CA3AF', soft = '#C3CECA'
const font = (file, weight, family = 'DM') => `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/woff2;base64,${base64('fonts/'+file+'.woff2')}) format("woff2")}`
const fonts = font('dm-sans', 500) + font('dm-sans-bold', 700)
mkdirSync(path('svg/'), { recursive: true })

function save(name, title, w, h, art, css = '', width = w) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${h*width/w}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title">
<title id="title">${esc(title)}</title>
<style>${fonts}text{font-family:DM,"Segoe UI",Arial,sans-serif}${css}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${art}
</svg>\n`
  writeFileSync(path('svg/' + name + '.svg'), svg)
}
const text = (x,y,label,size,fill=white,weight=500,anchor='start',attrs='') =>
  `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" ${attrs}>${esc(label)}</text>`
const rect = (x,y,w,h,r,fill,border='none') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${border}"/>`
const circle = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
const image = (file,x,y,w,h=w,attrs='') =>
  `<image href="data:image/png;base64,${base64(file+'.png')}" x="${x}" y="${y}" width="${w}" height="${h}" ${attrs}/>`
const logo = (key,x,y,size) => image('logos/'+key,x,y,size)
const panel = (w,h,r=16) => `<defs>
  <linearGradient id="glass" x2="0.9" y2="1"><stop stop-color="#1B2B26"/><stop offset=".45" stop-color="#111917"/><stop offset="1" stop-color="#0B0F0E"/></linearGradient>
  <radialGradient id="glow" cx="0" cy="0" r=".82"><stop stop-color="${mint}" stop-opacity=".13"/><stop offset="1" stop-color="${mint}" stop-opacity="0"/></radialGradient>
  <linearGradient id="rim" x2=".7" y2="1"><stop stop-color="#639787"/><stop offset=".45" stop-color="#33493F"/><stop offset="1" stop-color="#1F2E29"/></linearGradient>
</defs>
${rect(.6,.6,w-1.2,h-1.2,r,'url(#glass)','url(#rim)')}
${rect(1,1,w-2,h-2,r,'url(#glow)')}`

// Keep the portrait placement identical in both frames.
function hero(mobile) {
  const w = mobile ? 440 : 960, h = mobile ? 564 : 430
  const s = mobile ? 263 : 368, x = mobile ? 88 : 80, y = mobile ? 46 : 44
  const left = mobile ? 31 : 490, top = mobile ? 334 : 112
  const intro = mobile
    ? ['I build web apps with React, Next.js and Node.js,','and connect AI assistants to documents with RAG.']
    : ['I build web apps with React, Next.js and Node.js,','and connect AI assistants to documents using','retrieval-augmented generation (RAG).']
  const circuit = `<g fill="none" stroke="#4D8874" stroke-width="1.2" opacity=".6">
    <path d="M-6 14L36 56H58M-5 51L35 91Q41 97 50 97H138"/>
    <circle cx="62" cy="56" r="4"/><circle cx="142" cy="97" r="4"/></g>`
  const artwork = `<defs>
    <radialGradient id="light" cx=".44" cy="0" r=".78"><stop stop-color="#18583D"/><stop offset="1" stop-color="#0B0F0E"/></radialGradient>
    <linearGradient id="paper" x2="1" y2="1"><stop stop-color="#CCD6CF"/><stop offset="1" stop-color="#869C91"/></linearGradient>
  </defs>
  ${rect(.5,.5,w-1,h-1,18,'url(#light)','#1F2E29')}
  ${circuit}<g transform="translate(${w} 0) scale(-1 1)">${circuit}</g>
  ${text(x,mobile?32:40,'GYANANJAY',mobile?13:16,white,700,'start','letter-spacing="4"')}
  ${rect(x,y+s*.2,s,s*.8,0,'url(#paper)')}
  ${image('banner-mono',x,y,s)}${image('banner-color',x,y,s,s,'class="color"')}
  <g transform="translate(${x-31} ${y+s-5}) rotate(-90)">
    ${text(0,0,'@Gyananjay600',15,soft,500,'start','letter-spacing="1.6"')}
    ${rect(162,-6,35,2,1,mint)}
  </g>
  <g transform="translate(${left} ${top})">
    ${rect(1,0,94,2,1,mint)}
    ${text(0,53,'Gyananjay Sahoo',mobile?39:48,white,700,'start','letter-spacing="-1.6"')}
    ${text(1,84,'Full-Stack Developer / AI Engineer',mobile?20:23,'#B0C5BC')}
    ${intro.map((line,i)=>text(1,125+i*25,line,mobile?15.5:18,soft)).join('')}
    ${text(0,mobile?204:242,'Gyananjay Sahoo',mobile?39:47,white,400,'start','class="signature"')}
  </g>`
  save(mobile?'hero-mobile':'hero-banner','Gyananjay Sahoo · Full-Stack Developer and AI Engineer',w,h,artwork,
    font('allura',400,'Allura')+`.signature{font-family:Allura,cursive}.color{opacity:0;animation:reveal 7s ease-in-out infinite}
    @keyframes reveal{0%,12%,100%{opacity:0}48%,62%{opacity:1}}`)
}
hero(false)
hero(true)

for (const [key,label] of Object.entries({portfolio:'Portfolio',linkedin:'LinkedIn',email:'Email',resume:'Resume'})) {
  const icon = key==='resume' ? `<path transform="translate(44 16)" stroke="${mint}" stroke-width="2" fill="none" stroke-linejoin="round" d="M3 0h13l7 7v19H3zM16 0v8h7M8 13h10M8 18h9"/>` :
    logo(key,44,16,26)
  const button = panel(216,58,29)+icon+text(82,36,label,21,white,700)
  save('link-'+key,label,216,58,button,'',198)
  save('link-'+key+'-mobile',label,216,58,button,'',135)
}

const projects = [
  ['stowrelay','StowRelay','TypeScript',[
    'Field crews can update checklists and notes',
    'offline. StowRelay syncs each change once',
    'when the connection returns.'
  ]],
  ['windrop','WinDrop','JavaScript',[
    'Scan a QR code or enter a PIN to pair devices',
    'on Wi-Fi. Send files, folders and clipboard text',
    'directly, without uploading them to the cloud.'
  ]]
]
for (const [key,name,language,copy] of projects) {
  save('project-'+key,name+' · '+copy.join(' '),440,448,`${panel(440,448)}
    ${rect(22,21,41,41,11,key==='stowrelay'?'#F7F7F7':'#0A0A0C','#365047')}
    ${key==='stowrelay'?logo(key,28,27,29):logo(key,23,22,39)}
    ${text(75,50,name,26,white,700)}
    ${rect(256,25,128,32,16,'#18241F','#314D41')}
    ${logo(language.toLowerCase(),267,33,16)}${text(291,46,language,15,soft)}
    <path d="M398 49l16-16m-15 0h15v15" fill="none" stroke="${mint}" stroke-width="2.5" stroke-linecap="round"/>
    <clipPath id="screen">${rect(20,81,400,250,10,white)}</clipPath>
    ${image(key,20,81,400,250,'clip-path="url(#screen)" preserveAspectRatio="xMidYMin slice"')}
    ${rect(20,81,400,250,10,'none','#35453D')}
    ${copy.map((line,i)=>text(22,365+i*25,line,17,soft)).join('')}`)
}

const jobs = [
  ['practomind','PractoMind','Software Engineer Trainee','Dec 2026 – Present',
    ['I build web interfaces and backend services','for PractoMind’s fintech applications.']],
  ['qlith','Qlith Innovation Pvt. Ltd.','MERN Stack Intern','Jun – Aug 2026',
    ['Built React views with Vite and connected them to','Node.js and Express APIs with MongoDB and JWT sign-in.']],
  ['technohacks','TechnoHacks Solutions Pvt. Ltd.','Java Development Intern','Nov 2025',
    ['Built a command-line task manager in Java to create,','edit and track tasks using object-oriented design.']],
  ['cttc','CTTC Bhubaneswar','Technical Trainee','Jul 2024 · Jun 2025',
    ['Studied Core Java, multithreading and JDBC, then','analyzed data using Python, SQL, Excel and Tableau.']]
]
for (const [key,company,role,dates,lines] of jobs) {
  const current = key==='practomind'
  for (const small of [false,true]) {
    const w = small?460:960, h = small?190:162
    const x = small?85:134, center = small?42:66, cy = small?44:77, radius = small?29:43
    const status = `${rect(w-137,22,112,32,16,'#164232','#349A73')}${circle(w-117,38,4,mint)}${text(w-104,44,'Current',17,'#88EFBC',700)}`
    save('exp-'+key+(small?'-mobile':''),company+' · '+role+' · '+dates,w,h,`${panel(w,h-7)}
      ${circle(center,cy,radius+5,'#FFFFFF0F')}${circle(center,cy,radius,'#FCFCFC')}
      ${logo(key,center-radius*.68,cy-radius*.68,radius*1.36)}
      ${text(x,small?39:43,company,small?21:25,white,700)}
      ${text(x,small?66:73,role,small?17:20,'#78E6B7',700)}
      ${current?status:''}
      ${text(small?18:w-28,small?99:current?83:44,dates,small?16:18,soft,500,small?'start':'end')}
      ${lines.map((line,i)=>text(small?18:x,(small?133:106)+i*24,line,small?16:18.5,soft)).join('')}`)
  }
}


const {repos,stars,followers,commits,bytes,start,counts} = JSON.parse(readFileSync(path('activity.json')))
const total = counts.reduce((a,b)=>a+b,0)
const date = i => new Date(Date.parse(start)+i*86400000)
const end = date(counts.length-1).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const metrics = [[commits,'Commits'],[repos,'Public repos'],[stars,'Stars'],[followers,'Followers']]
save('github-stats','GitHub stats · '+metrics.map(([n,k])=>n+' '+k).join(', '),440,215,`
  ${panel(440,215)}
  ${text(23,42,'GitHub Stats',22,white,700)}
  ${circle(403,35,16,white)}${logo('github',389,21,28)}
  ${rect(23,63,394,1,0,'#304239')}
  ${metrics.map(([n,label],i)=>{
    const x = 23+(i%2)*202, y = 103+Math.floor(i/2)*46
    return text(x,y,n,25,'#7DE6B7',700)+text(x+61,y-2,label,16,soft)
  }).join('')}
  ${text(23,191,'Commits in the past year · '+end,15,gray)}`)

// Share of GitHub Linguist bytes among the three selected languages only.
const languages = Object.keys(bytes)
const size = Object.values(bytes).reduce((a,b)=>a+b)
const colors = ['#F39E63','#F1D75D','#65AFE1']
let offset = 23
save('top-langs','Top languages by byte share within Java, JavaScript and Python',440,215,`
  ${panel(440,215)}
  ${text(23,42,'Top Languages',22,white,700)}
  ${text(416,41,'Selected three',15,gray,500,'end')}
  <clipPath id="bar">${rect(23,68,394,13,6,white)}</clipPath>
  ${languages.map((name,i)=>{
    const share = bytes[name]/size, width = 394*share, x = [23,148,300][i]
    const segment = rect(offset,68,width,13,0,colors[i])
    offset += width
    return `<g clip-path="url(#bar)">${segment}</g>`+logo(name.toLowerCase(),x,105,22)+
      text(x+29,123,name,16,soft)+text(x,157,(share*100).toFixed(1)+'%',24,colors[i],700)
  }).join('')}
  ${text(23,191,'Share of code by bytes in public repositories',15,gray)}`)

const greens = ['#202D28','#15513D','#17845F','#2ABB86','#69EAB4']
const columns = Math.ceil(counts.length/7)
const step = 900 / columns
function drawCalendar(compact) {
  let month = ''
  const calendar = counts.map((count,i)=>{
    const col = Math.floor(i/7), row = i%7, x = 30+col*step
    const label = date(i).toLocaleString('en-US',{month:'short',timeZone:'UTC'})
    let heading = ''
    if (!row && month!==label && col<columns-2 && (col || date(i).getUTCDate()<=7)) {
      if (!compact || date(i).getUTCMonth()%2===0) heading = text(x,88,label,compact?25:15,gray)
      month = label
    }
    const level = count===0?0:count<3?1:count<6?2:count<10?3:4
    const cell = rect(x.toFixed(2),99+17*row,(step-3).toFixed(2),14,3,greens[level])
    return heading+(level ? `<g class="active" style="animation-delay:${(col*.075).toFixed(3)}s">${cell}</g>` : cell)
  }).join('\n')
  save(compact?'contributions-mobile':'contributions',total+' contributions in the year through '+end,960,277,`
    ${panel(960,277)}
    ${text(29,47,total+' contributions',compact?32:25,white,700)}
    ${text(930,46,'Past year · '+end,compact?26:18,soft,500,'end')}
    ${calendar}
    ${text(30,252,counts.filter(n=>n>0).length+' active days',compact?25:16,soft)}
    ${text(712,252,'Less',compact?24:15,gray)}${greens.map((fill,i)=>rect(770+i*19,240,14,14,3,fill)).join('')}
    ${text(930,252,'More',compact?24:15,gray,500,'end')}`,
    '.active{animation:light 10s ease-in-out infinite}@keyframes light{0%,12%,100%{opacity:1}6%{opacity:.56}}')
}
drawCalendar(false)
drawCalendar(true)

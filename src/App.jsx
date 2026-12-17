import {useEffect,useRef,useState} from 'react';
import gsap from 'gsap';
const EVENT=new Date('2027-01-31T11:00:00+05:30');
const story=[
['2021','cream','The One With the First Chai','Our Central Perk was a chai tapri. We were just friends. (Sure.)'],
['2022','blush','The One Where It Got Real','Krisha fell first. Tirth caught up.'],
['2023','gold','The One Where We Graduated','Grads, together. Same college, same chaos, same chai.'],
['2024','cream','The One With All the Trips','A year of college trips and every single festival, together.'],
['2025','blush','The One With the Post-Grads','Post-grads now. Still together. Still chai.'],
['2026','cocoa','The One With the Long Distance','Work took her to Ahmedabad, 110 km away.',1]];
const Bloom=p=><svg viewBox="0 0 60 60" {...p}><g fill="currentColor">{[0,72,144,216,288].map(r=><ellipse key={r} cx="30" cy="16" rx="6" ry="11" transform={`rotate(${r} 30 30)`}/>)}<circle cx="30" cy="30" r="5" fill="var(--b)"/></g></svg>;
const Sprig=p=><svg viewBox="0 0 80 140" {...p}><path d="M40 138C38 100 44 60 40 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><g fill="currentColor">{[[100,-1],[72,1],[44,-1],[22,1]].map(([y,d],k)=><ellipse key={k} cx={40+d*14} cy={y} rx="14" ry="6" transform={`rotate(${d*-30} ${40+d*14} ${y})`}/>)}</g></svg>;
const Cup=p=><svg viewBox="0 0 48 56" {...p}><path d="M8 14h28l-4 32H12Z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"/><path d="M36 18h6c4 0 6 3 6 7s-2 7-6 7h-5" fill="none" stroke="currentColor" strokeWidth="2"/><ellipse cx="22" cy="14" rx="14" ry="3.5" fill="none" stroke="currentColor" strokeWidth="2"/></svg>;
const Ring=p=><svg viewBox="0 0 56 56" {...p}><circle cx="28" cy="30" r="14" fill="none" stroke="currentColor" strokeWidth="2.4"/><path d="M20 18c0-6 4-10 8-10s8 4 8 10" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/><circle cx="28" cy="30" r="4" fill="currentColor" opacity=".5"/></svg>;
const Star=p=><svg viewBox="0 0 48 48" {...p}><path d="M24 4l4.5 14H44l-12 9 4.5 14L24 32l-12.5 9 4.5-14L4 18h15.5Z" fill="currentColor"/></svg>;
const Heart=p=><svg viewBox="0 0 48 48" {...p}><path d="M24 42S6 30 6 18a10 10 0 0 1 18-6 10 10 0 0 1 18 6c0 12-18 24-18 24Z" fill="currentColor"/></svg>;
const Leaf=p=><svg viewBox="0 0 48 64" {...p}><path d="M24 58C22 40 28 22 24 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><path d="M24 10c12 6 16 18 12 28-8-2-14-10-12-28Z" fill="currentColor" opacity=".7"/><path d="M24 14c-10 8-12 20-8 28 6-4 10-12 8-28Z" fill="currentColor" opacity=".5"/></svg>;
const DECOS=[
  n=><div className={'deco'+(n%2?' fl':'')} aria-hidden="true"><Sprig className="d1"/><Bloom className="d2"/><Bloom className="d3"/></div>,
  n=><div className={'deco'+(n%2?' fl':'')} aria-hidden="true"><Heart className="d1"/><Star className="d2"/><Bloom className="d3"/></div>,
  n=><div className={'deco'+(n%2?' fl':'')} aria-hidden="true"><Star className="d1"/><Leaf className="d2"/><Bloom className="d3"/></div>,
  n=><div className={'deco'+(n%2?' fl':'')} aria-hidden="true"><Leaf className="d1"/><Sprig className="d2"/><Star className="d3"/></div>,
  n=><div className={'deco'+(n%2?' fl':'')} aria-hidden="true"><Cup className="d1"/><Bloom className="d2"/><Heart className="d3"/></div>,
  n=><div className={'deco'+(n%2?' fl':'')} aria-hidden="true"><Ring className="d1"/><Heart className="d2"/><Star className="d3"/></div>,
];
const Route=()=><svg className="route" viewBox="0 0 300 70"><line x1="26" y1="30" x2="274" y2="30" stroke="#F0A53C" strokeWidth="2" strokeDasharray="3 7" strokeLinecap="round"/>
 {[26,274].map(x=><circle key={x} cx={x} cy="30" r="6" fill="#F0A53C"/>)}<text x="26" y="58" textAnchor="middle">BRC</text><text x="274" y="58" textAnchor="middle">AHM</text><text x="150" y="20" textAnchor="middle">110 km</text>
 <circle r="4.5" cy="30" fill="#FAF0E4"><animate attributeName="cx" values="26;274;26" dur="7s" repeatCount="indefinite"/></circle></svg>;
/* nature / outdoor vibes */
const NATURE=[['p15','hill hikes'],['p10','kayak day'],['p3','beach hugs'],['p18','palm tree break'],['p9','golden hour'],['p22','lakeside'],['p4','dancing in the sunset'],['p19','ride day'],['p14','big statue, bigger smiles'],['p16','aquarium date']];
/* college / campus / us vibes */
const CAMPUS=[['p8','us, mid-laugh'],['p6','Parul nights'],['p17','palace walks'],['p1','coffee dates'],['p12','selfie overload'],['p7','Titans night, IPL 2024'],['p13','museum date'],['p11','grads, together'],['p20','laugh riot'],['p2','dressed up'],['p21','caught on camera']];
const Track=({list,rev})=><div className={'rtrack'+(rev?' rev':'')}>{[0,1].map(k=>list.map(([f,c],i)=><figure key={k+f} className={f==='p13'?'face':''} style={{'--r':`${(i%2?1:-1)*(1.5+(i%3))}deg`}}><img src={`/photos/${f}.jpg`} alt={c} loading="lazy"/><figcaption>{c}</figcaption></figure>))}</div>;
const Reel=()=><div className="reels"><div className="reel"><Track list={NATURE}/></div><div className="reel"><Track list={CAMPUS} rev/></div></div>;
function Scratch(){
 const cv=useRef(null);
 const [done,setDone]=useState(false);
 const completed=useRef(false);
 useEffect(()=>{
  const c=cv.current;
  if(!c)return;
  const ctx=c.getContext('2d');
  if(!ctx)return;
  let width=0,height=0,dpr=1,drawing=false,last=null;
  const cols=24,rows=12,cleared=new Set();
  const cellW=()=>width/cols,cellH=()=>height/rows;
  const paintCover=()=>{
   dpr=Math.min(window.devicePixelRatio||1,2);
   const rect=c.getBoundingClientRect();
   width=Math.max(1,rect.width);height=Math.max(1,rect.height);
   c.width=Math.round(width*dpr);c.height=Math.round(height*dpr);
   ctx.setTransform(dpr,0,0,dpr,0,0);
   const g=ctx.createLinearGradient(0,0,width,height);
   g.addColorStop(0,'#b88a44');g.addColorStop(.5,'#f5dfa0');g.addColorStop(1,'#b88a44');
   ctx.globalCompositeOperation='source-over';ctx.fillStyle=g;ctx.fillRect(0,0,width,height);
   ctx.fillStyle='#5a3d12';ctx.font='600 17px Jost';ctx.textAlign='center';
   ctx.textBaseline='middle';ctx.fillText('SCRATCH TO REVEAL THE VENUE',width/2,height/2);
  };
  const markCleared=(x,y,r)=>{
   const minX=Math.max(0,Math.floor((x-r)/cellW())),maxX=Math.min(cols-1,Math.floor((x+r)/cellW()));
   const minY=Math.max(0,Math.floor((y-r)/cellH())),maxY=Math.min(rows-1,Math.floor((y+r)/cellH()));
   for(let gy=minY;gy<=maxY;gy++)for(let gx=minX;gx<=maxX;gx++){
    const cx=(gx+.5)*cellW(),cy=(gy+.5)*cellH();
    if((cx-x)**2+(cy-y)**2<=r*r)cleared.add(gy*cols+gx);
   }
   if(!completed.current&&cleared.size/(cols*rows)>.43){
    completed.current=true;setDone(true);
   }
  };
  const point=e=>{
   const r=c.getBoundingClientRect();
   return {x:e.clientX-r.left,y:e.clientY-r.top};
  };
  const scratchTo=p=>{
   const radius=27;
   ctx.globalCompositeOperation='destination-out';
   ctx.lineWidth=radius*2;ctx.lineCap='round';ctx.lineJoin='round';
   ctx.beginPath();
   if(last){
    ctx.moveTo(last.x,last.y);ctx.lineTo(p.x,p.y);
    const distance=Math.hypot(p.x-last.x,p.y-last.y);
    const steps=Math.max(1,Math.ceil(distance/(radius*.45)));
    for(let i=1;i<=steps;i++){
     const t=i/steps;
     markCleared(last.x+(p.x-last.x)*t,last.y+(p.y-last.y)*t,radius);
    }
   }else{
    ctx.moveTo(p.x,p.y);ctx.lineTo(p.x+.1,p.y+.1);
    markCleared(p.x,p.y,radius);
   }
   ctx.stroke();
   ctx.beginPath();ctx.arc(p.x,p.y,radius,0,Math.PI*2);ctx.fill();
   last=p;
  };
  const down=e=>{
   if(completed.current)return;
   drawing=true;last=null;
   c.setPointerCapture?.(e.pointerId);
   scratchTo(point(e));e.preventDefault();
  };
  const move=e=>{
   if(!drawing||completed.current)return;
   scratchTo(point(e));e.preventDefault();
  };
  const up=()=>{drawing=false;last=null};
  paintCover();
  c.addEventListener('pointerdown',down);
  c.addEventListener('pointermove',move);
  c.addEventListener('pointerup',up);
  c.addEventListener('pointercancel',up);
  const resize=()=>{if(!completed.current){cleared.clear();paintCover()}};
  window.addEventListener('resize',resize,{passive:true});
  return ()=>{
   c.removeEventListener('pointerdown',down);c.removeEventListener('pointermove',move);
   c.removeEventListener('pointerup',up);c.removeEventListener('pointercancel',up);
   window.removeEventListener('resize',resize);
  };
 },[]);
 return <div className="scratch"><div className="addr"><b>Ornate Banquet</b><span>Vadodara, Gujarat</span><a href="https://share.google/D4SOpAoMsU625MWE1" target="_blank" rel="noreferrer">Open in Maps →</a></div>
  <canvas ref={cv} aria-label="Scratch to reveal the venue" style={{opacity:done?0:1,pointerEvents:done?'none':'auto'}}/></div>
}function Countdown(){const [t,setT]=useState(EVENT-Date.now());useEffect(()=>{const i=setInterval(()=>setT(EVENT-Date.now()),1000);return()=>clearInterval(i)},[]);
 const v=Math.max(t,0);const u=[['days',Math.floor(v/864e5)],['hours',Math.floor(v/36e5)%24],['min',Math.floor(v/6e4)%60],['sec',Math.floor(v/1e3)%60]];
 return <div className="cd">{u.map(([l,n])=><div key={l}><b>{String(n).padStart(2,'0')}</b><span>{l}</span></div>)}</div>}

const ADV=['Never go to bed angry','Travel more, together','Always share the chai (and the food)','Laugh at every inside joke'];
function Advice(){const [f,setF]=useState({name:'',advice:'',note:''});const [s,setS]=useState('');const [h,setH]=useState(false);const t=useRef();
 const send=async()=>{setH(false);if(!f.name.trim())return setS('Tell us your name first ✍️');if(!f.advice&&!f.note.trim())return setS('Pick one or write your own 💛');
  try{const r=await fetch('/api/rsvp',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...f,attending:true,guests:1})});setS(r.ok?'Sealed. Thank you 💌':'Could not send, try again')}catch{setS('Could not send, try again')}};
 return <div className="rsvp"><input placeholder="Your name" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/>
  <select value={f.advice} onChange={e=>setF({...f,advice:e.target.value})}><option value="">Pick a piece of advice…</option>{ADV.map(x=><option key={x}>{x}</option>)}</select>
  <textarea rows="3" placeholder="Or write your own: a cute note for us" value={f.note} onChange={e=>setF({...f,note:e.target.value})}/>
  <button className={'seal'+(h?' h':'')} onPointerDown={()=>{setH(true);t.current=setTimeout(send,900)}} onPointerUp={()=>{setH(false);clearTimeout(t.current)}} onPointerLeave={()=>{setH(false);clearTimeout(t.current)}}>T♥K</button>
  <small>{s||'press and hold the seal to send'}</small></div>}

const EV={title:'Tirth & Krisha: Engagement',loc:'Ornate Banquet, Vadodara, Gujarat',desc:'Ring exchange 11:30 AM. Lunch & celebration 12:00 PM. See you there!'};
const gcal=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(EV.title)}&dates=20270131T053000Z/20270131T093000Z&details=${encodeURIComponent(EV.desc)}&location=${encodeURIComponent(EV.loc)}`;
const ics=()=>{const t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Tirth and Krisha//EN','BEGIN:VEVENT','UID:engagement-2027@tirth-krisha','DTSTAMP:20261217T000000Z','DTSTART:20270131T053000Z','DTEND:20270131T093000Z',`SUMMARY:${EV.title}`,`LOCATION:${EV.loc}`,`DESCRIPTION:${EV.desc}`,'BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:Engagement tomorrow!','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
 const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));l.download='tirth-krisha-engagement.ics';l.click()};
const SaveDate=()=><div className="save"><a href={gcal} target="_blank" rel="noreferrer">+ Google Calendar</a><button onClick={ics}>+ Apple / Outlook</button></div>;


function BrandBar(){
 return <header className="brand-bar" aria-label="TK — Surprise">
  <div className="brand-lockup">
   <a className="tk-mark" href="#top" aria-label="TK home"><span>T</span><i>♥</i><span>K</span></a>
   <span className="brand-wordmark"><strong>TK</strong><span>— Surprise</span></span>
  </div>
  <MusicPlayer/>
 </header>
}
function MusicPlayer(){
 const audioRef=useRef(null);
 const [playing,setPlaying]=useState(false);
 const togglePlayback=async()=>{
  const audio=audioRef.current;
  if(!audio)return;
  if(audio.paused){
   try{await audio.play()}catch{setPlaying(false)}
  }else{
   audio.pause();
  }
 };
 return <div className="music-control">
  <button
   type="button"
   className={playing?'is-playing':''}
   onClick={togglePlayback}
   aria-label={playing?'Pause music':'Play music'}
   aria-pressed={playing}
  >
   <span aria-hidden="true">{playing?'Ⅱ':'▶'}</span>
   {playing?'Pause music':'Play music'}
  </button>
  <audio
   ref={audioRef}
   className="music-audio-hidden"
   preload="metadata"
   loop
   onPlay={()=>setPlaying(true)}
   onPause={()=>setPlaying(false)}
  >
   <source src="/music/friends-theme-instrumental.mp3" type="audio/mpeg"/>
   Your browser does not support audio playback.
  </audio>
 </div>
}
function AdviceAdmin(){
 const [key,setKey]=useState('');
 const [rows,setRows]=useState([]);
 const [status,setStatus]=useState('');
 const [loading,setLoading]=useState(false);
 const load=async(e)=>{
  e?.preventDefault();setLoading(true);setStatus('');
  try{
   const r=await fetch('/api/advice',{headers:{'x-admin-key':key}});
   if(!r.ok)throw new Error(r.status===401?'Incorrect admin key.':'Could not load advice.');
   setRows(await r.json());setStatus(''); 
  }catch(err){setRows([]);setStatus(err.message)}
  finally{setLoading(false)}
 };
 return <main className="admin-page">
  <div className="admin-card">
   <a className="tk-mark admin-logo" href="/"><span>T</span><i>♥</i><span>K</span></a>
   <p className="lab">Private couple dashboard</p><h1>Advice & notes</h1>
   <form onSubmit={load} className="admin-login">
    <input type="password" value={key} onChange={e=>setKey(e.target.value)} placeholder="Admin key" autoComplete="current-password"/>
    <button disabled={loading||!key}>{loading?'Loading…':'View advice'}</button>
   </form>
   {status&&<p className="admin-status">{status}</p>}
   {rows.length>0&&<p className="admin-count">{rows.length} message{rows.length===1?'':'s'} received</p>}
   <div className="advice-list">{rows.map((r)=><article className="advice-entry" key={r.id}>
    <div><strong>{r.name}</strong><time>{r.created_at}</time></div>
    {r.advice&&<p className="picked-advice">{r.advice}</p>}
    {r.note&&<p>{r.note}</p>}
   </article>)}</div>
   {rows.length===0&&!status&&key&&<p className="admin-empty">No advice submissions yet.</p>}
  </div>
 </main>
}

function Invite(){
 const [hold,setHold]=useState(false),[stage,setStage]=useState('hero'),[word,setWord]=useState('Tirth & Krisha'),[pct,setPct]=useState(0);
 const prog=useRef(0),holding=useRef(false),done=useRef(false);
 useEffect(()=>{if(stage!=='hero')return;let last=performance.now(),raf;
  const tick=t=>{const dt=Math.min((t-last)/1000,.1);last=t;
   if(!done.current){prog.current=Math.max(0,Math.min(1,prog.current+(holding.current?dt/2.4:-dt/1.5)));setPct(prog.current);
    if(prog.current>=1){done.current=true;navigator.vibrate?.(80);setTimeout(()=>setWord('31 · 01 · 2027'),1800);
     setTimeout(()=>{setStage('out');gsap.to('.hero',{opacity:0,duration:1.4,onComplete:()=>setStage('main')})},7200)}}
   raf=requestAnimationFrame(tick)};raf=requestAnimationFrame(tick);return()=>cancelAnimationFrame(raf)},[stage]);
 useEffect(()=>{
  if(stage==='hero')return;
  const items=Array.from(document.querySelectorAll('.rv'));
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window)){
   items.forEach(el=>el.classList.add('is-visible'));
   return;
  }
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){
     entry.target.classList.add('is-visible');
     observer.unobserve(entry.target);
    }
   });
  },{threshold:0.12,rootMargin:'0px 0px -7% 0px'});
  items.forEach(el=>observer.observe(el));
  return()=>{observer.disconnect()};
 },[stage==='hero']);
 const on=hold&&pct<1,yt=160-80*pct,hw=40-15*(yt-80)/80,d2=word.startsWith('31');
 return <div className="root">
  {stage!=='hero'&&<><BrandBar/><main className="snap-main" id="top">
   <section className="s p-cocoa hero2 snap"><p className="lab rv">Sunday · 31 January 2027 · Vadodara</p><h1 className="rv">Tirth <i>&</i> Krisha</h1><p className="script rv">are getting engaged</p><span className="cue rv">scroll ↓</span></section>
   {story.map(([y,p,ep,t,r],n)=><section className={`s st p-${p}${r?' long':''} snap`} key={y+ep}>{DECOS[n](n)}<small className="lab rv">{ep}</small><div className="yr rv">{y}</div><p className="big rv">{t}</p>{r&&<div className="rv"><Route/></div>}</section>)}
   <section className="s p-cream"><h2 className="rv">Moments we kept</h2><div className="rv"><Reel/></div></section>
   <section className="s p-blush"><p className="lab rv">with the blessings of</p><div className="cards rv">{['Shah','Patel'].map(f=><div className="flip" key={f} tabIndex="0"><div className="in"><div className="front"><small>the</small>{f}<small>family</small></div><div className="back">joyfully invite you to bless the engagement of their Tirth &amp; Krisha</div></div></div>)}</div></section>
   <section className="s p-cocoa"><h2 className="rv">Where it happens</h2><div className="rv"><Scratch/></div></section>
   <section className="s p-wine"><h2 className="rv">Could it BE any closer?</h2><p className="script rv">31 January. Be there.</p><div className="rv"><Countdown/></div><div className="rv"><SaveDate/></div></section>
   <section className="s p-cream"><h2 className="rv">The day</h2><div className="when rv"><div><b>11:30</b><span>AM · ring exchange</span></div><div className="ln"/><div><b>12:00</b><span>PM · lunch &amp; celebration</span></div></div></section>
   <section className="s p-blush"><h2 className="rv">Advice for the couple</h2><p className="script rv">Tell us what you wish someone had told you.</p><div className="rv"><Advice/></div></section>
   <footer className="s p-cocoa"><h1 className="rv">See you there.</h1><p className="script rv">We'll be there for you, like you've always been there for us.</p><p className="lab rv">with love, Tirth &amp; Krisha</p></footer></main></>}
  {stage!=='main'&&<div className="hero" onPointerDown={()=>{holding.current=true;setHold(true)}} onPointerUp={()=>{holding.current=false;setHold(false)}} onPointerLeave={()=>{holding.current=false;setHold(false)}}>
   <div className="tt"><div className="names1">{[...'Tirth & Krisha'].map((ch,i,arr)=>{const o=Math.max(0,Math.min(1,(pct*1.25-i/arr.length)*5));return <span key={i} className={ch==='&'?'amp':''} style={{opacity:o,transform:`translateY(${(1-o)*16}px)`,filter:`blur(${(1-o)*5}px)`}}>{ch===' '?'\u00A0':ch}</span>})}</div>
    <div className={'date1'+(d2?' on':'')}>31 · 01 · 2027</div><div className={'tea1'+(d2?' on':'')}><span>are getting engaged</span><span className="t2">…and that's the tea.</span></div></div>
   <p className="hint" style={{opacity:1-pct*3}}>psst… we've got some tea.<br/><b>press &amp; hold to spill it</b></p>
   <svg className="cup" viewBox="0 0 160 190"><defs><clipPath id="cc"><path d="M40 80H120L105 160H55Z"/></clipPath><linearGradient id="tea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9A066"/><stop offset="1" stopColor="#7B3E1D"/></linearGradient><linearGradient id="st" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="60"><stop offset="0" stopColor="#C98A4B" stopOpacity="0"/><stop offset="1" stopColor="#C98A4B"/></linearGradient></defs>
    <g style={{opacity:.35+.65*pct}}><path className="wisp" d="M60 74c7-9-7-16 0-25s-7-16 0-25"/><path className="wisp" style={{animationDelay:'1.5s'}} d="M100 74c7-9-7-16 0-25s-7-16 0-25"/></g>
    <g style={{opacity:on?0:1,transition:'opacity .8s'}}><path className="wisp" style={{animationDelay:'2.8s'}} d="M80 74c7-9-7-16 0-25s-7-16 0-25"/></g>
    <path d={`M80 0V${yt}`} stroke="url(#st)" strokeWidth="2.5" fill="none" style={{opacity:on?1:0,transition:'opacity .3s'}}/>
    <g clipPath="url(#cc)"><rect x="0" y={yt} width="160" height="100" fill="url(#tea)"/><ellipse cx="80" cy={yt} rx={hw} ry="2.5" fill="#E8C9A0"/></g>
    <path d="M40 80H120L105 160H55Z" fill="#FAF0E4" fillOpacity=".06" stroke="#F0A53C" strokeWidth="2" strokeLinejoin="round"/><ellipse cx="80" cy="164" rx="50" ry="6" fill="none" stroke="#F0A53C" strokeWidth="1.6"/></svg></div>}
 </div>}

export default function App(){return window.location.pathname==='/admin'?<AdviceAdmin/>:<Invite/>;}

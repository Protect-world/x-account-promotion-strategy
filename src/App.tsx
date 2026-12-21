import { useState, useRef } from 'react'
import { ArrowRight, ArrowLeft, ArrowUpRight, Clipboard, Link2, Copy, Check, Bell, LockOpen } from 'lucide-react'

const handle = '@codeandcandles'
const profile = 'https://x.com/codeandcandles'
const destination = 'https://arena.ai/code/direct'
const external = {target:'_blank', rel:'noopener noreferrer'}

function Candle(){return <svg width="35" height="42" viewBox="0 0 30 36" aria-hidden="true" shapeRendering="crispEdges">
  <path fill="#14231d" d="M14 0h4v4h3v5h2v5h-3v3h-3v2h7v13h-3v2H8v-2H5V19h8v-2h-3v-3H7V9h3V6h4z"/>
  <path fill="#39dc87" d="M15 4h2v3h2v4h1v3H10v-4h3V8h2z"/><path fill="#fff48c" d="M14 10h3v5h-4v-3h1z"/>
  <path fill="#fff" d="M8 21h13v10H8z"/><path fill="#a5eac6" d="M18 22h3v9H8v-2h10z"/><path fill="#14231d" d="M10 24h2v3h-2zm6 0h2v3h-2zM2 32h25v2h-2v2H4v-2H2z"/>
</svg>}
function XIcon(){return <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.9 2H22l-7.6 8.7L23.3 22h-7l-5.5-7.2L4.4 22H1.2l8.1-9.3L.8 2H8l5 6.6zm-1.5 18h2L6.9 3.9H4.8z"/></svg>}
function valid(value:string){try{
 const url = new URL(value.trim().replace(/^(?!https?:\/\/)/i,'https://'))
 return /^(?:(?:www|mobile)\.)?(x|twitter)\.com$/i.test(url.hostname) && /^\/codeandcandles\/status\/\d+(?:\/(?:photo|video)\/\d+)?\/?$/i.test(url.pathname)
}catch{return false}}

export default function App(){
 const [step,setStep]=useState(1)
 const [link,setLink]=useState('')
 const [error,setError]=useState('')
 const [visited,setVisited]=useState(false)
 const [copied,setCopied]=useState(false)
 const input=useRef<HTMLInputElement>(null)
 async function paste(){try{setLink(await navigator.clipboard.readText()); setError('')}catch{input.current?.focus();setError('Clipboard access is blocked. Paste the link manually.')}}
 async function copy(){try{await navigator.clipboard.writeText(destination);setCopied(true);setTimeout(()=>setCopied(false),2200)}catch{input.current?.select();setError('Select and copy the link manually.')}}
 function change(n:number){setError('');setStep(n)}
 return <div className="page min-h-screen flex flex-col">
 <header className="flex items-center justify-between"><div className="brand flex items-center gap-2"><Candle/>Code & Candles</div><a className="profile flex items-center gap-2" href={profile} {...external}><XIcon/>{handle}<ArrowUpRight size={15}/></a></header>
 <main className="flex flex-col items-center">
 <h1>Unlock <em>Arena Code<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M6 16L12 2M16 23L32 10M21 33L37 31" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/></svg></em></h1>
 <p className="sub">Get the direct link to Arena Code in 3 quick steps.</p>
 <section className="card w-full" aria-live="polite">
 <div className="art"><img src="/valley.png" alt=""/>{step===3 && <span><LockOpen size={42} strokeWidth={2.5}/></span>}</div>
 <div className="body">
 <div className="progress flex items-center justify-between"><div className="flex items-center gap-2">{step===2&&<button aria-label="Back" onClick={()=>change(1)}><ArrowLeft size={16}/></button>}Step {step} of 3</div><div className="flex gap-1.5">{[1,2,3].map(i=><i key={i} className={step>=i?'done':''}/>)}</div></div>
 {step===1?<form onSubmit={e=>{e.preventDefault();if(valid(link))change(2);else {setError('Enter a valid X post link from @codeandcandles.'); input.current?.focus()}}}>
 <h2>Drop a post link</h2><p>Paste any post link from <a {...external} href={profile}>{handle}</a> on X below.</p>
 <div className={'field '+(error?'bad':'')}><Link2 size={21}/><input ref={input} aria-label="Post link" value={link} onChange={e=>{setLink(e.target.value);setError('')}} placeholder="https://x.com/codeandcandles/status/..." inputMode="url" autoComplete="off"/><button type="button" onClick={paste}><Clipboard size={15}/>Paste</button></div>
 {error&&<small role="alert">{error}</small>}
 <button className="primary">Continue <ArrowRight size={20}/></button></form>:step===2?<>
 <h2>Follow on X</h2><p>Follow <a href={profile} {...external}>{handle}</a>, then tap the bell <Bell size={16} className="inline"/> and choose “All posts”. Return here to confirm.</p>
 <a className="primary" href={profile} {...external} onClick={()=>setVisited(true)}><XIcon/>Open {handle}<ArrowUpRight size={18}/></a>
 <button className="confirm" disabled={!visited} onClick={()=>change(3)}>I’ve followed & enabled notifications <ArrowRight size={17}/></button>
 </>:<><h2>You’re unlocked!</h2><p>Open Arena Code Direct and choose an available model.</p><div className="field"><input ref={input} readOnly aria-label="Arena Code Direct link" value={destination} onClick={e=>e.currentTarget.select()}/><button onClick={copy}>{copied?<Check size={15}/>:<Copy size={15}/>}{copied?'Copied':'Copy'}</button></div>{error&&<small>{error}</small>}<a className="primary" href={destination} {...external}>Open Arena Code Direct <ArrowUpRight size={20}/></a></>}
 </div></section>
 </main>
 <footer>Made by <a href={profile} {...external}>{handle}</a> <b>·</b> Not affiliated with Arena</footer>
 </div>
}

'use client'
import {useState,useEffect,useRef} from 'react'
import dynamic from 'next/dynamic'
import {ArrowUpRight,ArrowDown,Menu,X,Plus,Sun,Moon,ArrowRight,ArrowLeft} from 'lucide-react'
import {motion,useReducedMotion} from 'framer-motion'
import {Calculator,Quote,services} from './Forms'
const Model=dynamic(()=>import('./Model'),{ssr:false})
const links=['Solutions','How it works','Savings','Projects','About']
function Switch({night,toggle}:{night:boolean,toggle:()=>void}){
 return <button className="switch" aria-label="Night mode" aria-pressed={night} onClick={toggle}><span><Sun size={17}/> Day</span><span><Moon size={17}/> Night</span></button>
}
function Hero(){
 const [open,menu]=useState(false),[night,set]=useState(false),[tip,show]=useState(-1)
 return <div className={'hero '+(night?'night':'')}>
 <div className="photo"/>
 <header><a className="logo" href="#top"><svg width="44" height="44" viewBox="-24 -24 48 48" aria-hidden>{Array.from({length:18},(_,i)=><path key={i} transform={'rotate('+i*20+')'} d="M0 -11L4 -22" stroke="#ffdb35" strokeWidth="3.6"/>)}</svg>Sunlogics</a>
 <nav className={open?'open':''}>{links.map(l=><a key={l} onClick={()=>menu(false)} href={'#'+l.split(' ')[0].toLowerCase()}>{l}</a>)}</nav>
 <a href="#quote" className="cta">Get a Free Quote <ArrowUpRight/></a><button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>menu(!open)}>{open?<X/>:<Menu/>}</button></header>
 <div className="copy"><small><i/> Brisbane, Australia</small>
 <h1>Power Your<br/>Home. Empower<br/>Your <em>Future.</em></h1>
 <p>Smarter solar, battery storage and electrical solutions for homes and businesses across Brisbane.</p>
 <div className="flex gap-3 flex-wrap"><a className="cta" href="#quote">Get a Free Quote <ArrowUpRight/></a><a className="cta glass" href="#solutions">Explore Solar Solutions <ArrowDown/></a></div></div>
 {['Rooftop solar','Home battery','EV charging'].map((name,i)=><button aria-label={name} aria-expanded={tip===i} key={name} className={'pin pin'+i} onClick={()=>show(tip===i?-1:i)}>{tip===i?<X/>:<Plus/>}{tip===i&&<b>{name}<br/>{(night?['Generation paused','Supplying the home','Schedule overnight charging']:['Converting sunlight','Storing surplus power','Charge with solar'])[i]}</b>}</button>)}
 <div className="bottom"><a href="#how" className="flex items-center gap-3"><ArrowDown className="rounded-full border p-2" size={39}/>Scroll to explore</a><Switch night={night} toggle={()=>set(!night)}/></div></div>
}
const stages=['A solar-powered home','Sunlight hits the roof','From light to current','Inside the inverter','Save the surplus','Power after sunset']
function Tour(){
 const ref=useRef<HTMLDivElement>(null),progress=useRef(0)
 const [stage,set]=useState(0),[override,change]=useState<boolean|null>(null),[ready,mark]=useState(false)
 const reduce=useReducedMotion()
 useEffect(()=>{
 let disposed=false,cleanup=()=>{}
 Promise.all([import('gsap'),import('gsap/ScrollTrigger')]).then(([{gsap},{ScrollTrigger}])=>{
 if(disposed)return
 gsap.registerPlugin(ScrollTrigger)
 const trigger=ScrollTrigger.create({trigger:ref.current,start:'top top',end:'bottom bottom',onUpdate:t=>{progress.current=t.progress;set(Math.round(t.progress*5))}})
 cleanup=()=>trigger.kill()
 })
 return ()=>{disposed=true;cleanup()}
 },[])
 useEffect(()=>change(null),[stage])
 const night=override??stage===5
 return <div ref={ref} id="how"><div className="tour dark split"><div><small>How it works / 0{stage+1}</small><h2>{night?stages[5]:stages[Math.min(stage,4)]}</h2><p className="mb-6">{night?'Solar production stops. The battery releases stored energy to run lights and appliances.':['Follow the yellow line to see how rooftop solar powers a home and charges a battery.','A roof array collects sunlight. Orientation and shade affect how much light reaches each panel.','Solar cells convert light into direct current (DC). Follow the pulse down to the inverter.','The inverter converts DC into alternating current (AC) for household appliances.','Once the home’s demand is covered, excess solar energy charges the battery for tonight.'][Math.min(stage,4)]}</p><Switch night={night} toggle={()=>change(!night)}/></div>
 <div className="relative h-full">{!ready&&<img src="/home.webp" alt="Solar home" className="absolute inset-0 w-full h-full object-cover"/>}<Model progress={progress} night={night} reduce={!!reduce} mark={mark}/></div></div></div>
}
function Gallery({projects=false}){
 const [index,set]=useState(0),count=projects?3:4
 return <section id={projects?'projects':'solutions'} className="split">
 <div><small>{projects?'Project concepts':'Our solutions'}</small><h2>{projects?'Installation gallery':'Solar & electrical'}</h2>
 {services.slice(0,count).map((name,i)=><button key={name} aria-pressed={index===i} className="row" onClick={()=>set(i)}>{name}<ArrowUpRight/></button>)}
 <p className="mt-6">{projects?'Original concept images. These are not completed Sunlogics installations.':['Match a rooftop system to your roof orientation and daytime electricity use.','Plan a larger array around operating hours and peak business demand.','Store excess solar production to cover evening consumption.','Keep your installation running with electrical maintenance and repairs.'][index]}</p></div>
 <div className="relative"><motion.img key={index} initial={{opacity:.7}} animate={{opacity:1}} loading="lazy" className="rounded-3xl w-full aspect-[5/4] object-cover" src={'/'+index+'.webp'} alt={services[index]+' concept'}/>
 <div className="absolute flex gap-2 bottom-5 right-5">{[ArrowLeft,ArrowRight].map((Icon,i)=><button key={i} className="dark p-3 rounded-full" aria-label={i?'Next':'Previous'} onClick={()=>set((index+count+i*2-1)%count)}><Icon/></button>)}</div></div></section>
}
export default function Home(){
 return <main id="top"><Hero/><Tour/><Gallery/><Calculator/><Gallery projects/>
 <section id="about" className="split"><h2>About Sunlogics</h2><p>Founded by an electrical tradesperson, Brisbane’s Sunlogics Solar & Electrical describes an in-house team of electricians and apprentices supporting residential and commercial installations, maintenance and after-sales care.<br/><a className="underline" href="https://sunlogics.com.au/">Visit the official Sunlogics website ↗</a></p></section>
 <Quote/><footer className="dark text-center p-5">Independent, unofficial redesign concept · No affiliation with Sunlogics Solar & Electrical</footer></main>
}


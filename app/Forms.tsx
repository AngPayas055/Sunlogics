import {useState} from 'react'
export const services=['Residential Solar','Commercial Solar','Battery Storage','Electrical Services']
export function Calculator(){
 const [values,set]=useState([240,22,6.6,10,0.32])
 const [bill,use,size,capacity,rate]=values
 const solar=size*4.2, direct=Math.min(use*.4,solar)
 const stored=Math.min(capacity,solar-direct,(use-direct)/.9)
 const savings=Math.min(bill*12,365*((direct+stored*.9)*rate+(solar-direct-stored)*.05))
 return <section id="savings" className="split"><div><small>Solar calculator</small><h2>What could you save?</h2>
 {['Monthly bill (AUD)','Daily use (kWh)','Solar size (kW)','Battery (kWh)','Tariff (AUD/kWh)'].map((label,i)=><label key={label} className="flex items-center justify-between border-b border-black/20 py-2">{label}<input className="w-28" type="number" min="0" step={[10,1,.1,1,.01][i]} value={values[i]||''} onChange={e=>set(values.map((v,j)=>i===j?Math.max(0,+e.target.value):v))}/></label>)}</div>
 <div className="dark rounded-3xl p-8"><small>Illustrative annual savings</small><h2 className="text-yellow-300">${Math.round(savings).toLocaleString('en-AU')}</h2>
 <p>{Math.round(solar*365)} kWh generated annually<br/>{bill?Math.round(savings/(bill*12)*100):0}% bill reduction<br/>Simple payback · {savings?((size*1000+capacity*900)/savings).toFixed(1)+' years':'Unavailable'}</p>
 <details className="my-6"><summary>Calculation assumptions</summary>4.2 kWh per kW daily. Daytime demand is 40% of use. Surplus charges the battery once a day at 90% round-trip efficiency before export at $0.05/kWh. Savings capped at the bill. Model costs are $1,000/kW plus $900/kWh storage. Excludes fixed fees, incentives, finance, shading and degradation.</details>
 <a className="cta" href="#quote">Request a personalised quote ↗</a></div></section>
}
export function Quote(){
 const [done,set]=useState(false)
 return <section className="dark split" id="quote"><div><small>Independent concept</small><h2>Get a free quote.</h2>Demo only. No details are saved or sent to Sunlogics.</div>
 {done?<div role="status">Demo complete. No enquiry was sent.<br/><button className="cta mt-6" onClick={()=>set(false)}>Start again</button></div>:<form className="grid gap-4 sm:grid-cols-2" onSubmit={e=>{e.preventDefault();set(true)}}>
 {['Full name','Email','Phone number','Suburb or postcode','Monthly bill (AUD)'].map((l,i)=><label key={l}>{l}<input required type={['text','email','tel','text','number'][i]} min="0" step="any" pattern={i===2?'[+0-9 \\x28\\x29\\x2d]{8,20}':undefined}/></label>)}
 <label>Property type<select><option>Residential</option><option>Commercial</option></select></label>
 <fieldset className="col-span-full"><legend>Interested services</legend>{services.map(s=><label className="inline-block mr-5" key={s}><input type="checkbox" defaultChecked={s===services[0]}/> {s}</label>)}</fieldset>
 <button className="cta col-span-full">Submit demo request ↗</button></form>}</section>
}


'use client'
import { useState } from 'react'
import clsx from 'clsx'
type Q={id:string;question:string;options:string[]}
const qs:Q[]=[
{id:'q1',question:'Where is the constraint?',options:['Demand','Pricing','Execution','Capital','Talent']},
{id:'q2',question:'Time horizon for impact?',options:['< 4 weeks','1 quarter','2–4 quarters','> 1 year']},
{id:'q3',question:'Decision risk tolerance?',options:['Low','Moderate','High']},
{id:'q4',question:'Primary outcome to maximize?',options:['Gross Profit','Free Cash Flow','Market Share','Survival Probability']},
]
function classify(a:Record<string,string>){const m=`${a.q1}-${a.q2}-${a.q3}-${a.q4}`
if(m.includes('Pricing')) return {name:'Pricing Power Leak',brief:'Elasticity and packaging misaligned with value. Re‑tier SKUs and reset discount policy.'}
if(m.includes('Execution')) return {name:'Execution Drag',brief:'Decision latency and unclear owners. Install cadence and decision rights.'}
if(m.includes('Demand')) return {name:'Demand Mirage',brief:'Top‑of‑funnel vanity over intent. Rebuild ICP and offer clarity.'}
if(m.includes('Capital')) return {name:'Capital Starvation',brief:'Runway misaligned to objectives. Sequence cash events with ruthless prioritization.'}
return {name:'Ambiguity Tax',brief:'Ambiguous objectives wasting cycles. Define the single decisive outcome and align execution.'}}
export default function Diagnostic(){const [a,setA]=useState<Record<string,string>>({});const [r,setR]=useState<{name:string,brief:string}|null>(null);const done=Object.keys(a).length===qs.length
return (<div className="card"><h3 className="text-xl font-display mb-3">60‑Second Diagnostic</h3><div className="space-y-6">
{qs.map(q=>(<div key={q.id}><div className="mb-2">{q.question}</div><div className="flex flex-wrap gap-2">{q.options.map(opt=>{const active=a[q.id]===opt;return(<button key={opt} onClick={()=>setA(s=>({...s,[q.id]:opt}))} className={clsx('kbd kbd',active&&'bg-white text-black border-white')}>{opt}</button>)})}</div></div>))}
<button className={clsx('btn btn-primary',!done&&'opacity-50 pointer-events-none')} onClick={()=>setR(classify(a))}>Get My Strategy Brief</button>
{r&&(<div className="mt-6 p-4 rounded-xl border border-white/10 bg-white/5"><div className="text-lg font-display">{r.name}</div><p className="text-white/80 mt-2">{r.brief}</p><p className="text-sm text-white/60 mt-4">Next: <span className="font-medium">Request a Strategy Brief</span> and paste these answers.</p></div>)}
</div></div>)}

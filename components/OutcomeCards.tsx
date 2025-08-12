'use client'
import { useEffect, useRef, useState } from 'react'
type Card={label:string,value:number,prefix?:string,suffix?:string}
const items:Card[]=[{label:'Gross profit unlocked',value:412,prefix:'$',suffix:'M'},{label:'Average turnaround',value:13,suffix:' weeks'},{label:'NPS lift',value:41,suffix:' pts'}]
function useInView(ref:React.RefObject<Element>){const [v,setV]=useState(false);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>e.isIntersecting&&setV(true),{threshold:0.5});o.observe(el);return()=>o.disconnect()},[ref]);return v}
export default function OutcomeCards(){const ref=useRef<HTMLDivElement>(null);const visible=useInView(ref);const [c,setC]=useState([0,0,0])
useEffect(()=>{if(!visible)return;const t=items.map(i=>i.value),s=performance.now(),d=1200;const tick=(x:number)=>{const p=Math.min(1,(x-s)/d);setC(t.map(v=>Math.round(v*p)));if(p<1)requestAnimationFrame(tick)};const r=requestAnimationFrame(tick);return()=>cancelAnimationFrame(r)},[visible])
return (<div ref={ref} className="grid md:grid-cols-3 gap-4">
  {items.map((item,i)=>(<div key={item.label} className="card"><div className="text-4xl font-display">{item.prefix}{c[i]}{item.suffix}</div><div className="text-white/70 mt-2">{item.label}</div></div>))}
</div>)}

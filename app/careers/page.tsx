const roles=[
{title:'Engagement Manager (Principal Track)',blurb:'Own outcomes. Lead offensives. Proof over slides.'},
{title:'Research Lead (Quant & Causality)',blurb:'Build models that survive contact with reality.'},
{title:'Operator‑in‑Residence',blurb:'Short‑term embeds to unblock execution.'}
]
export const metadata={title:'Careers — Moriarty Global Consulting'}
export default function Page(){return (<div><h1 className="text-3xl font-display mb-6">Careers</h1><p className="text-white/80 mb-4">We hire slowly. The bar is rigorous. If you’re extraordinary, you’ll know.</p><div className="grid md:grid-cols-2 gap-4">{roles.map(r=>(<div key={r.title} className="card"><h3 className="text-xl font-display">{r.title}</h3><p className="text-white/80 mt-2">{r.blurb}</p><button className="btn btn-ghost mt-4">Register interest</button></div>))}</div></div>)}

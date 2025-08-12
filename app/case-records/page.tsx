const items=[
{title:'PE‑backed SaaS turnaround',industry:'Software',outcome:'$38M ARR stabilized; CF positive in 13 weeks'},
{title:'Pricing architecture overhaul',industry:'Consumer',outcome:'+420bps gross margin; churn −18%'},
{title:'PMO for M&A value capture',industry:'Industrial',outcome:'$120M synergy realized ahead of plan'},
{title:'Market re‑positioning',industry:'Fintech',outcome:'+31% sales velocity; CAC payback −2.5 months'},
{title:'Supply chain de‑risk',industry:'D2C',outcome:'Stock‑outs −67%; on‑time delivery +19%'},
{title:'Expansion thesis kill',industry:'Marketplace',outcome:'$14M cost avoided; capital redeployed'},
]
export const metadata={title:'Case Records — Moriarty Global Consulting'}
export default function Page(){return (<div><h1 className="text-3xl font-display mb-6">Case Records</h1><p className="text-white/80 mb-6">Anonymized, outcome‑forward records. We publish counterfactuals and proof artifacts.</p><div className="grid md:grid-cols-3 gap-4">{items.map(i=>(<a key={i.title} href="#" className="card no-underline block"><div className="text-sm text-white/60">{i.industry}</div><h3 className="mt-1 text-xl font-display">{i.title}</h3><p className="mt-2 text-white/80">{i.outcome}</p><div className="mt-4 text-sm text-white/60">Constraint → Intervention → Outcome → Counterfactual</div></a>))}</div></div>)}

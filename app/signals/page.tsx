const posts=[
{title:'Counterfactuals: the only honest KPI',excerpt:'If you can’t state what would’ve happened without your intervention, you’re storytelling—not measuring.',tag:'Memo'},
{title:'The 13‑Week Offensive',excerpt:'Reverse momentum with visible cadence and zero sacred cows.',tag:'Briefing'},
{title:'Pricing Power without Discounts',excerpt:'Elasticity mapping, WTP tiers, and policy discipline.',tag:'Essay'},
]
export const metadata={title:'Signals — Moriarty Global Consulting'}
export default function Page(){return (<div><h1 className="text-3xl font-display mb-6">Signals</h1><div className="grid md:grid-cols-3 gap-4">{posts.map(p=>(<a key={p.title} href="#" className="card no-underline block"><div className="badge">{p.tag}</div><h3 className="mt-2 text-xl font-display">{p.title}</h3><p className="mt-2 text-white/80">{p.excerpt}</p><div className="mt-4 text-sm text-white/60">Read →</div></a>))}</div></div>)}

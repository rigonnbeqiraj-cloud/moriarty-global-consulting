const caps=[
{title:'Strategy Under Duress',when:'Reversal needed. Runway limited.',deliver:'13‑week offensive with visible cadence.',impact:'Stabilize vital signs.'},
{title:'Pricing Power',when:'Margins thin; discounting rampant.',deliver:'Elasticity map, WTP tiers, policy reset.',impact:'+300–600bps GM.'},
{title:'Go‑To‑Market Overhauls',when:'High TOFU; weak intent.',deliver:'ICP rebuild, message clarity, channel discipline.',impact:'Higher conversion.'},
{title:'Turnarounds',when:'CF negative; credibility slipping.',deliver:'Owner‑led PMO, ruthless prioritization.',impact:'CF positive trajectory.'},
{title:'M&A Value Capture',when:'Integration drag.',deliver:'Decision rights, synergy tracking.',impact:'Pull‑forward value.'},
]
export const metadata={title:'Capabilities — Moriarty Global Consulting'}
export default function Page(){return (<div><h1 className="text-3xl font-display mb-6">Capabilities</h1><div className="grid md:grid-cols-2 gap-4">{caps.map(c=>(<div key={c.title} className="card"><h3 className="text-xl font-display">{c.title}</h3><p className="text-white/80 mt-2"><strong>When:</strong> {c.when}</p><p className="text-white/80"><strong>What we deliver:</strong> {c.deliver}</p><p className="text-white/80"><strong>Time‑to‑impact:</strong> {c.impact}</p></div>))}</div></div>)}

import Link from 'next/link'
import OutcomeCards from '@/components/OutcomeCards'
import Diagnostic from '@/components/Diagnostic'
export default function Page(){
  return (<div className="space-y-12">
    <section className="text-center pt-6">
      <h1 className="text-4xl md:text-6xl font-display leading-tight">When the cost of being wrong is intolerable.</h1>
      <p className="mt-4 text-white/80 max-w-2xl mx-auto">We resolve high‑stakes problems with precision, speed, and proof. Used by founders, PE operators, and boards when correctness must be guaranteed.</p>
      <div className="mt-6 flex items-center justify-center gap-3">
        <Link href="/engage" className="btn btn-primary no-underline">Run the 60‑Second Diagnostic</Link>
        <Link href="/case-records" className="btn btn-ghost no-underline">See Case Records</Link>
      </div>
    </section>
    <OutcomeCards />
    <hr className="divider" />
    <section className="grid md:grid-cols-2 gap-4">
      <div className="card"><h2 className="text-2xl font-display">Outcomes, not adjectives.</h2><p className="text-white/80 mt-2">We publish counterfactuals for every engagement: what would have happened without us.</p></div>
      <div className="card"><h2 className="text-2xl font-display">Speed with rigor.</h2><p className="text-white/80 mt-2">Small‑surface, high‑leverage moves that move the P&L in weeks, not years.</p></div>
    </section>
    <Diagnostic />
  </div>)
}

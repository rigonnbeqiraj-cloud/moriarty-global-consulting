'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

const nav=[
  {href:'/',label:'Home'},{href:'/approach',label:'Approach'},{href:'/capabilities',label:'Capabilities'},
  {href:'/case-records',label:'Case Records'},{href:'/signals',label:'Signals'},{href:'/leaders',label:'Leaders'},
  {href:'/engage',label:'Engage'},{href:'/careers',label:'Careers'}
]

export default function Header(){
  const pathname=usePathname()
  return (
    <header className="border-b border-white/10 sticky top-0 z-50 backdrop-blur bg-ink/80">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <Image src="/logo.svg" alt="MGC" width={200} height={24} priority />
        </Link>
        <nav className="hidden md:flex gap-6">
          {nav.map(item=>(
            <Link key={item.href} href={item.href} className={clsx('no-underline hover:opacity-80', pathname===item.href && 'opacity-60')}>{item.label}</Link>
          ))}
        </nav>
        <Link href="/engage" className="btn btn-primary no-underline">Run the Diagnostic</Link>
      </div>
    </header>
  )
}

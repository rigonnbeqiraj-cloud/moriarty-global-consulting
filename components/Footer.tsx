export default function Footer(){
  return (
    <footer className="mt-24 border-t border-white/10 py-10">
      <div className="container flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
        <p className="text-sm text-white/70">© {new Date().getFullYear()} Moriarty Global Consulting.</p>
        <div className="flex gap-6 text-sm">
          <a href="/privacy">Privacy</a><a href="/terms">Terms</a>
        </div>
      </div>
    </footer>
  )
}

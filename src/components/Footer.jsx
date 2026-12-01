const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 py-8 dark:border-stone-800">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-sm text-stone-500">
        <p className="font-serif text-xl font-bold text-stone-900 dark:text-white">
          Olivo<span className="text-gold-500">.</span>
        </p>
        <p>© {YEAR} Olivo. Demo project — not a real restaurant.</p>
        <a href="#top" className="hover:text-gold-500">Back to top ↑</a>
      </div>
    </footer>
  )
}

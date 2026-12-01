export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-stone-950 text-white"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(132,161,74,0.35),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(201,162,77,0.25),transparent_50%)]" />
      <OliveBranch className="absolute -right-24 top-24 -z-10 w-[520px] rotate-12 opacity-20 md:opacity-40" />

      <div className="mx-auto w-full max-w-6xl px-5 pt-28 pb-20">
        <p className="animate-fade-up mb-6 text-sm font-bold uppercase tracking-[0.3em] text-gold-400">
          Mediterranean kitchen · since 2014
        </p>
        <h1
          className="animate-fade-up max-w-3xl font-serif text-5xl leading-[1.05] md:text-7xl"
          style={{ animationDelay: '120ms' }}
        >
          Slow food, <em className="text-gold-400">warm</em> evenings & olive trees
        </h1>
        <p
          className="animate-fade-up mt-6 max-w-xl text-lg text-stone-300"
          style={{ animationDelay: '240ms' }}
        >
          Seasonal dishes from Italy, Greece and Spain, cooked over an open fire and served with
          wine from small family vineyards.
        </p>
        <div className="animate-fade-up mt-10 flex flex-wrap gap-4" style={{ animationDelay: '360ms' }}>
          <a
            href="#booking"
            className="rounded-full bg-gold-500 px-8 py-4 font-bold text-stone-900 transition hover:-translate-y-0.5 hover:bg-gold-400"
          >
            Book a table
          </a>
          <a
            href="#menu"
            className="rounded-full border border-white/30 px-8 py-4 font-bold transition hover:-translate-y-0.5 hover:bg-white hover:text-stone-900"
          >
            View menu
          </a>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-2xl text-stone-400"
      >
        ↓
      </a>
    </section>
  )
}

function OliveBranch({ className }) {
  const leaves = [
    [60, 40, -30], [110, 70, 30], [150, 110, -25], [200, 140, 35],
    [240, 185, -20], [290, 210, 40], [330, 255, -15],
  ]
  return (
    <svg viewBox="0 0 400 320" className={className} aria-hidden="true">
      <path d="M20 10 C 120 80, 230 150, 380 300" stroke="#c9a24d" strokeWidth="4" fill="none" />
      {leaves.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx="38" ry="12" fill="#84a14a" transform={`rotate(${r} ${x} ${y})`} />
      ))}
      <circle cx="170" cy="150" r="13" fill="#3f4b23" />
      <circle cx="275" cy="235" r="11" fill="#3f4b23" />
    </svg>
  )
}

import Reveal from './Reveal'
import { stats } from '../data/content'

export default function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-gold-500">Our story</p>
          <h2 className="font-serif text-4xl leading-tight text-stone-900 md:text-5xl dark:text-white">
            A family table, open to everyone
          </h2>
          <p className="mt-6 text-lg text-stone-600 dark:text-stone-400">
            Olivo started as a small trattoria with six tables. Today we still cook the same way:
            fresh produce from local farms every morning, bread baked in-house and recipes passed
            down from our grandmothers.
          </p>
          <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">
            Come for a quick lunch or stay for a long dinner — there is always a seat for you.
          </p>
        </Reveal>

        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 120}
              className="rounded-3xl bg-white p-6 text-center shadow-sm ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-800"
            >
              <p className="font-serif text-4xl font-bold text-olive-600 md:text-5xl dark:text-olive-500">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">{stat.label}</p>
            </Reveal>
          ))}
          <Reveal
            delay={360}
            className="col-span-3 rounded-3xl bg-olive-600 p-8 text-white dark:bg-olive-700"
          >
            <p className="font-serif text-2xl italic">
              “Cook with patience, serve with love.”
            </p>
            <p className="mt-3 text-sm text-olive-100">— Chef Nikos Andreou</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

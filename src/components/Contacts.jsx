import Reveal from './Reveal'
import { hours } from '../data/content'

export default function Contacts() {
  return (
    <section id="contacts" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 md:grid-cols-3">
        <Reveal className="rounded-3xl bg-white p-8 ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-800">
          <h3 className="font-serif text-2xl text-stone-900 dark:text-white">Find us</h3>
          <address className="mt-4 not-italic text-stone-600 dark:text-stone-400">
            24 Olive Grove Street<br />Old Town, Demo City
          </address>
          <a href="#contacts" className="mt-4 inline-block font-bold text-olive-600 hover:underline dark:text-olive-500">
            Open in maps →
          </a>
        </Reveal>

        <Reveal delay={120} className="rounded-3xl bg-white p-8 ring-1 ring-stone-200 dark:bg-stone-900 dark:ring-stone-800">
          <h3 className="font-serif text-2xl text-stone-900 dark:text-white">Opening hours</h3>
          <dl className="mt-4 space-y-2">
            {hours.map((h) => (
              <div key={h.days} className="flex justify-between text-stone-600 dark:text-stone-400">
                <dt>{h.days}</dt>
                <dd className="font-bold text-stone-900 dark:text-white">{h.time}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={240} className="rounded-3xl bg-olive-600 p-8 text-white dark:bg-olive-700">
          <h3 className="font-serif text-2xl">Contact</h3>
          <p className="mt-4"><a href="tel:+10000000000" className="hover:underline">+1 (000) 000-0000</a></p>
          <p className="mt-1"><a href="mailto:hello@olivo.example" className="hover:underline">hello@olivo.example</a></p>
          <p className="mt-6 text-sm text-olive-100">Private events and catering for up to 60 guests.</p>
        </Reveal>
      </div>
    </section>
  )
}

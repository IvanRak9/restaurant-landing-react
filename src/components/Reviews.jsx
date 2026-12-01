import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { reviews } from '../data/content'

export default function Reviews() {
  return (
    <section id="reviews" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Reviews" title="What our guests say" text="Sample reviews for this demo project." />

        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review, i) => (
            <Reveal
              as="figure"
              key={review.id}
              delay={i * 120}
              className="flex flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-1 hover:shadow-xl dark:bg-stone-900 dark:ring-stone-800"
            >
              <div className="text-gold-500" aria-label={`${review.rating} out of 5 stars`}>
                {'★'.repeat(review.rating)}
                <span className="text-stone-300 dark:text-stone-700">{'★'.repeat(5 - review.rating)}</span>
              </div>
              <blockquote className="mt-4 flex-1 text-lg text-stone-700 dark:text-stone-300">
                “{review.text}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-olive-100 font-bold text-olive-700 dark:bg-olive-700/30 dark:text-olive-100">
                  {review.name[0]}
                </span>
                <span className="font-bold text-stone-900 dark:text-white">{review.name}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

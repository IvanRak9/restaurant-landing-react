import Reveal from './Reveal'

export default function SectionHeading({ eyebrow, title, text, light = false }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-gold-500">{eyebrow}</p>
      <h2
        className={`font-serif text-4xl leading-tight md:text-5xl ${
          light ? 'text-white' : 'text-stone-900 dark:text-white'
        }`}
      >
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-lg ${light ? 'text-stone-300' : 'text-stone-500 dark:text-stone-400'}`}>
          {text}
        </p>
      )}
    </Reveal>
  )
}

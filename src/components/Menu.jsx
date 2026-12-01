import { useMemo, useState } from 'react'
import SectionHeading from './SectionHeading'
import { menu, menuCategories, tagLabels } from '../data/content'

export default function Menu() {
  const [category, setCategory] = useState(menuCategories[0])
  const [vegOnly, setVegOnly] = useState(false)

  // Recalculate only when filters change
  const items = useMemo(
    () => menu.filter((item) => item.category === category && (!vegOnly || item.tags.includes('veg'))),
    [category, vegOnly],
  )

  return (
    <section id="menu" className="bg-white py-24 dark:bg-stone-900">
      <div className="mx-auto max-w-4xl px-5">
        <SectionHeading
          eyebrow="Menu"
          title="Made fresh every day"
          text="Our menu changes with the seasons. Ask your waiter about today's specials."
        />

        {/* Category tabs */}
        <div role="tablist" aria-label="Menu categories" className="mb-6 flex flex-wrap justify-center gap-2">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={cat === category}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition ${
                cat === category
                  ? 'bg-stone-900 text-white dark:bg-gold-500 dark:text-stone-900'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-300 dark:hover:bg-stone-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="mb-10 flex cursor-pointer items-center justify-center gap-3 text-sm text-stone-600 dark:text-stone-300">
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => setVegOnly(e.target.checked)}
            className="h-4 w-4 accent-olive-600"
          />
          Vegetarian only
        </label>

        {/* Items */}
        <ul className="grid gap-x-12 gap-y-8 md:grid-cols-2" key={category + vegOnly}>
          {items.map((item, i) => (
            <li key={item.id} className="animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
              <div className="flex items-baseline gap-3">
                <h3 className="font-serif text-xl text-stone-900 dark:text-white">{item.name}</h3>
                <span className="flex-1 border-b-2 border-dotted border-stone-300 dark:border-stone-700" />
                <span className="font-serif text-xl font-bold text-gold-500">${item.price}</span>
              </div>
              <p className="mt-1 text-stone-500 dark:text-stone-400">{item.description}</p>
              {item.tags.length > 0 && (
                <div className="mt-2 flex gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${tagLabels[tag].className}`}>
                      {tagLabels[tag].label}
                    </span>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        {items.length === 0 && (
          <p className="text-center text-stone-500">No vegetarian dishes in this category yet.</p>
        )}
      </div>
    </section>
  )
}

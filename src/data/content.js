// All page content lives here, so the components stay clean
// and texts can be edited without touching JSX.

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#menu', label: 'Menu' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#booking', label: 'Book a table' },
  { href: '#contacts', label: 'Contacts' },
]

export const stats = [
  { value: '12', label: 'years of cooking' },
  { value: '4.9', label: 'average rating' },
  { value: '60+', label: 'seasonal dishes' },
]

export const menuCategories = ['Starters', 'Mains', 'Desserts', 'Drinks']

export const menu = [
  { id: 1, category: 'Starters', name: 'Burrata & heirloom tomatoes', description: 'Basil oil, sea salt, toasted sourdough', price: 14, tags: ['veg'] },
  { id: 2, category: 'Starters', name: 'Grilled octopus', description: 'Smoked paprika, potato cream, capers', price: 18, tags: ['chef'] },
  { id: 3, category: 'Starters', name: 'Mezze board', description: 'Hummus, baba ganoush, olives, warm pita', price: 16, tags: ['veg', 'share'] },
  { id: 4, category: 'Starters', name: 'Tuna crudo', description: 'Blood orange, fennel, chili, olive oil', price: 17, tags: [] },

  { id: 5, category: 'Mains', name: 'Lamb shoulder', description: 'Slow-cooked 8 hours, rosemary jus, polenta', price: 32, tags: ['chef'] },
  { id: 6, category: 'Mains', name: 'Sea bass al cartoccio', description: 'Baked in parchment with lemon and herbs', price: 29, tags: [] },
  { id: 7, category: 'Mains', name: 'Wild mushroom risotto', description: 'Carnaroli rice, parmesan, truffle oil', price: 24, tags: ['veg'] },
  { id: 8, category: 'Mains', name: 'Pappardelle ragù', description: 'Hand-made pasta, beef & pork ragù', price: 22, tags: [] },

  { id: 9, category: 'Desserts', name: 'Pistachio tiramisu', description: 'Mascarpone, espresso, Bronte pistachio', price: 11, tags: ['chef'] },
  { id: 10, category: 'Desserts', name: 'Olive oil cake', description: 'Citrus glaze, crème fraîche', price: 9, tags: ['veg'] },
  { id: 11, category: 'Desserts', name: 'Baklava', description: 'Walnuts, honey syrup, cardamom ice cream', price: 10, tags: ['veg'] },

  { id: 12, category: 'Drinks', name: 'House lemonade', description: 'Lemon, mint, sparkling water', price: 5, tags: ['veg'] },
  { id: 13, category: 'Drinks', name: 'Aperol spritz', description: 'Aperol, prosecco, orange', price: 10, tags: [] },
  { id: 14, category: 'Drinks', name: 'Greek coffee', description: 'Traditional, served with lokum', price: 4, tags: [] },
]

export const tagLabels = {
  veg: { label: 'Vegetarian', className: 'bg-olive-100 text-olive-700 dark:bg-olive-700/30 dark:text-olive-100' },
  chef: { label: "Chef's pick", className: 'bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200' },
  share: { label: 'To share', className: 'bg-sky-100 text-sky-800 dark:bg-sky-500/20 dark:text-sky-200' },
}

// Sample reviews for this demo project
export const reviews = [
  { id: 1, name: 'Marta L.', text: 'The lamb shoulder is the best I have ever had. Cozy place, warm staff, perfect for a date night.', rating: 5 },
  { id: 2, name: 'James P.', text: 'We booked for a birthday dinner of 8 people — everything was flawless, from mezze to tiramisu.', rating: 5 },
  { id: 3, name: 'Elena S.', text: 'Great vegetarian options and the risotto is outstanding. Will definitely come back.', rating: 4 },
]

export const hours = [
  { days: 'Mon – Thu', time: '12:00 – 22:00' },
  { days: 'Fri – Sat', time: '12:00 – 23:30' },
  { days: 'Sunday', time: '11:00 – 21:00' },
]

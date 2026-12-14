export interface MenuItem {
  name: string
  description: string
  price: string
}

export interface MenuCategory {
  id: 'coffee' | 'tea' | 'bakery'
  label: string
  subtitle: string
  items: MenuItem[]
}

export interface CafeHours {
  days: string
  time: string
}

export const cafe = {
  name: 'Espresso',
  subtitle: 'The Cafe',
  tagline: 'Small-batch coffee, quiet mornings, and warm pastries.',
  hero: {
    eyebrow: 'Neighborhood Coffee House',
    headline: 'Unhurried coffee, brewed with care.',
    description:
      'A calm corner for seasonal espresso, hand-poured filter coffee, and pastries baked fresh every morning.',
    ctaLabel: 'View the Menu',
    ctaHref: '#menu',
    image: '/images/hero-cafe.jpg',
    imageAlt: 'Freshly poured espresso and cortado resting on a sunlit travertine cafe counter',
  },
  about: {
    eyebrow: 'Our Approach',
    heading: 'Simple ingredients, steady craft, and room to breathe.',
    paragraphs: [
      'Espresso is built around a straightforward idea: good coffee needs very little decoration. We dial in our house espresso each morning, brew single-origin filter coffees to order, and keep the menu focused so every cup receives full attention.',
      'Whether you stop in for a five-minute espresso at the bar or stay an hour by the window with a warm croissant, the pace here stays deliberately unhurried.',
    ],
    highlights: [
      { label: 'House Roast', value: 'Seasonal & small-batch' },
      { label: 'Milk', value: 'Organic dairy & oat' },
      { label: 'Bakery', value: 'Baked every morning' },
    ],
    image: '/images/cafe-interior.jpg',
    imageAlt: 'Sunlit cafe corner with a pale oak table, ceramic pour-over coffee, and a fresh croissant',
  },
  menu: {
    eyebrow: 'Daily Menu',
    heading: 'Served all day.',
    note: 'Oat and almond milk available on request. Decaf espresso pulled to order.',
    categories: [
      {
        id: 'coffee',
        label: 'Coffee',
        subtitle: 'Dialed in daily from seasonal single-origin and house blends.',
        items: [
          {
            name: 'Espresso',
            description: 'Double shot — dark chocolate, toasted hazelnut, clean finish.',
            price: '$3.50',
          },
          {
            name: 'Macchiato',
            description: 'Double espresso marked with a spoonful of steamed milk.',
            price: '$4.00',
          },
          {
            name: 'Cortado',
            description: 'Equal parts espresso and silky steamed milk in a 4 oz glass.',
            price: '$4.50',
          },
          {
            name: 'Cappuccino',
            description: 'Double espresso with velvety textured milk.',
            price: '$4.75',
          },
          {
            name: 'Flat White',
            description: 'Ristretto espresso with fine micro-foam.',
            price: '$5.00',
          },
          {
            name: 'Cafe Latte',
            description: 'Double espresso and steamed milk, hot or over ice.',
            price: '$5.25',
          },
          {
            name: 'Hand Pour-Over',
            description: 'Rotating single-origin filter coffee brewed fresh to order.',
            price: '$5.50',
          },
          {
            name: 'Cold Brew',
            description: 'Steeped 18 hours for a smooth, low-acid cup over clear ice.',
            price: '$5.00',
          },
        ],
      },
      {
        id: 'tea',
        label: 'Tea & Matcha',
        subtitle: 'Whole-leaf teas and ceremonial-grade Japanese matcha.',
        items: [
          {
            name: 'Ceremonial Matcha Latte',
            description: 'Stone-ground Uji matcha whisked to order with milk.',
            price: '$5.75',
          },
          {
            name: 'Hojicha Latte',
            description: 'Roasted green tea with warm caramel and nutty notes.',
            price: '$5.50',
          },
          {
            name: 'House Chai',
            description: 'Black tea simmered with cardamom, ginger, and cinnamon.',
            price: '$5.25',
          },
          {
            name: 'Loose-Leaf Tea',
            description: 'Earl Grey, Sencha, Chamomile, or Peppermint.',
            price: '$4.25',
          },
        ],
      },
      {
        id: 'bakery',
        label: 'Bakery',
        subtitle: 'Small-batch pastries delivered warm each morning.',
        items: [
          {
            name: 'Butter Croissant',
            description: 'Laminated cultured butter pastry with a crisp golden crust.',
            price: '$4.50',
          },
          {
            name: 'Pain au Chocolat',
            description: 'Flaky croissant dough filled with two batons of dark chocolate.',
            price: '$5.00',
          },
          {
            name: 'Cardamom Bun',
            description: 'Soft brioche knot brushed with freshly ground cardamom sugar.',
            price: '$4.75',
          },
          {
            name: 'Almond Financier',
            description: 'Brown-butter almond cake with crisp edges and tender crumb.',
            price: '$4.25',
          },
          {
            name: 'Sourdough Toast',
            description: 'Thick-cut country loaf with cultured butter and flaky sea salt.',
            price: '$5.50',
          },
        ],
      },
    ] as MenuCategory[],
  },
  visit: {
    eyebrow: 'Visit Us',
    heading: 'Stop by for a cup.',
    addressLines: ['214 Maple Street', 'Old Town District', 'Portland, OR 97205'],
    directionsUrl: 'https://maps.google.com/?q=214+Maple+Street+Portland+OR',
    phone: '(503) 555-0194',
    email: 'hello@espressothecafe.com',
    instagram: '@espressothecafe',
    hours: [
      { days: 'Monday – Friday', time: '7:00 AM – 6:00 PM' },
      { days: 'Saturday', time: '8:00 AM – 6:00 PM' },
      { days: 'Sunday', time: '8:00 AM – 4:00 PM' },
    ] as CafeHours[],
    note: 'Walk-ins welcome. Quiet counter seating and outdoor tables available.',
  },
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Visit', href: '#visit' },
  ],
}

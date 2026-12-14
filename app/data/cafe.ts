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
  tagline: 'Roasted every Tuesday on SE Division. Pulled fresh from 7 AM.',
  hero: {
    eyebrow: 'SE Division · Roastery Bar',
    headline: 'Roasted weekly. Pulled to order.',
    description:
      'We roast washed Colombian lots every Tuesday and pull 18g doubles on a Linea PB. Croissants leave the oven at 6:30 AM.',
    ctaLabel: "See Today's Menu",
    ctaHref: '#menu',
    image: '/images/hero-cafe.jpg',
    imageAlt: 'Cortado in a glass and double espresso in stoneware on a travertine bar counter',
  },
  about: {
    eyebrow: 'Behind the Bar',
    heading: 'One house blend. Two filter pours.',
    paragraphs: [
      'We keep the board short on purpose. Every morning at 6:15 AM, we weigh and taste our washed Colombian espresso until a 36g shot pulls sweet in 28 seconds.',
      'Filter coffee brews one cup at a time through a V60 cone. We skip flavored syrups and batch carafes sitting on burners.',
    ],
    highlights: [
      { label: 'Roast Day', value: 'Tuesdays, 12 kg' },
      { label: 'Dairy', value: 'Local whole & oat' },
      { label: 'First Bake', value: '6:30 AM daily' },
    ],
    image: '/images/cafe-interior.jpg',
    imageAlt: 'Oak table by a sunlit window holding a ceramic coffee server, stoneware cup, and butter croissant',
  },
  menu: {
    eyebrow: 'On the Bar',
    heading: 'What we pull today.',
    note: 'Oat milk adds $0.75. Swiss Water decaf pulls on every espresso drink.',
    categories: [
      {
        id: 'coffee',
        label: 'Coffee',
        subtitle: 'Washed Huila house espresso plus rotating single-origin V60 lots.',
        items: [
          {
            name: 'Espresso',
            description: '18g washed Huila double pulled to 36g. Cocoa and roasted almond.',
            price: '$3.50',
          },
          {
            name: 'Macchiato',
            description: 'Double shot topped with 1 oz steamed milk in a 3 oz ceramic cup.',
            price: '$4.00',
          },
          {
            name: 'Cortado',
            description: '2 oz double espresso and 2 oz steamed milk in a Gibraltar glass.',
            price: '$4.50',
          },
          {
            name: 'Cappuccino',
            description: 'Double shot under dense steamed milk in a 6 oz porcelain cup.',
            price: '$4.75',
          },
          {
            name: 'Flat White',
            description: 'Tight 30g ristretto pull with 4 oz lightly steamed milk.',
            price: '$5.00',
          },
          {
            name: 'Cafe Latte',
            description: 'Double shot in 10 oz whole or oat milk, steamed hot or over ice.',
            price: '$5.25',
          },
          {
            name: 'V60 Pour-Over',
            description: 'Washed Ethiopian Yirgacheffe brewed to order. Bergamot and peach.',
            price: '$5.50',
          },
          {
            name: 'Cold Brew',
            description: 'Coarse-ground Guatemalan steep, 18 hours cold, poured over rock ice.',
            price: '$5.00',
          },
        ],
      },
      {
        id: 'tea',
        label: 'Tea & Matcha',
        subtitle: 'First-harvest Uji matcha and loose leaves steeped to temperature.',
        items: [
          {
            name: 'Uji Matcha Latte',
            description: '3g stone-milled Uji matcha hand-whisked in 75C water with milk.',
            price: '$5.75',
          },
          {
            name: 'Hojicha Latte',
            description: 'Charcoal-roasted bancha stems whisked with milk. Low caffeine.',
            price: '$5.50',
          },
          {
            name: 'Spiced Chai',
            description: 'Assam black tea boiled with crushed green cardamom and fresh ginger.',
            price: '$5.25',
          },
          {
            name: 'Loose-Leaf Tea',
            description: '12 oz pot of Sencha, Earl Grey, or whole chamomile blossoms.',
            price: '$4.25',
          },
        ],
      },
      {
        id: 'bakery',
        label: 'Bakery',
        subtitle: 'Baked at 6:30 AM. Once a tray clears, it waits for tomorrow.',
        items: [
          {
            name: 'Butter Croissant',
            description: 'Three-day sourdough dough folded with 84% butterfat cultured butter.',
            price: '$4.50',
          },
          {
            name: 'Pain au Chocolat',
            description: 'Croissant dough wrapped around two 70% dark chocolate batons.',
            price: '$5.00',
          },
          {
            name: 'Cardamom Knot',
            description: 'Twisted brioche rolled with crushed green cardamom and pearl sugar.',
            price: '$4.75',
          },
          {
            name: 'Almond Financier',
            description: 'Brown-butter almond cake baked in a dark cast tin.',
            price: '$4.25',
          },
          {
            name: 'Country Toast',
            description: 'Two thick slices of house miche with salted butter and sea salt.',
            price: '$5.50',
          },
        ],
      },
    ] as MenuCategory[],
  },
  visit: {
    eyebrow: 'Find the Bar',
    heading: 'Pull up a stool.',
    addressLines: ['3418 SE Division St', 'Richmond', 'Portland, OR 97202'],
    directionsUrl: 'https://maps.google.com/?q=3418+SE+Division+St+Portland+OR+97202',
    phone: '(503) 239-4810',
    email: 'bar@espressodivision.com',
    instagram: '@espresso.division',
    hours: [
      { days: 'Mon to Fri', time: '7 AM to 6 PM' },
      { days: 'Saturday', time: '8 AM to 5 PM' },
      { days: 'Sunday', time: '8 AM to 3 PM' },
    ] as CafeHours[],
    note: 'Counter seats only, no reservations. Laptops stay closed on weekends.',
  },
  nav: [
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Visit', href: '#visit' },
  ],
}

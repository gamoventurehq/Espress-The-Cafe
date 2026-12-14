export interface BrewSpec {
  dose: string
  yield: string
  origin: string
  note: string
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: string
  spec: BrewSpec
}

export interface MenuCategory {
  id: 'coffee' | 'tea' | 'bakery'
  label: string
  subtitle: string
  items: MenuItem[]
}

export interface RitualStep {
  id: string
  index: string
  time: string
  title: string
  kicker: string
  summary: string
  spec: string
  image: string
  imageAlt: string
  width: number
  height: number
}

export interface CafeHours {
  days: string
  time: string
}

export const cafe = {
  name: 'Espresso',
  subtitle: 'The Cafe',
  tagline: 'Roasted every Tuesday on SE Division. Pulled fresh from 7 AM.',
  tickerItems: [
    'ROASTED TUESDAYS · 12 KG',
    'WASHED HUILA · 18G TO 36G',
    'LINEA PB · 9 BARS',
    'FIRST BAKE · 6:30 AM',
    'V60 TO ORDER · ETHIOPIA YIRGACHEFFE',
    '3418 SE DIVISION ST · PORTLAND',
  ],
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
    ritual: [
      {
        id: 'dial-in',
        index: '01',
        time: '6:15 AM',
        title: 'Dial-In',
        kicker: 'House Espresso Calibration',
        summary:
          'We weigh 18g of washed Colombian Huila, pull to 36g on the Linea PB, and taste test shots until extraction lands sweet in 28 seconds.',
        spec: '18g in · 36g out · 28s · 9 bars',
        image: '/images/dial-in.jpg',
        imageAlt: 'Double espresso pulling from a bottomless steel portafilter into a stoneware cup on a digital scale',
        width: 864,
        height: 1152,
      },
      {
        id: 'first-bake',
        index: '02',
        time: '6:30 AM',
        title: 'First Bake',
        kicker: 'Laminated Sourdough Tray',
        summary:
          'Three-day sourdough croissants folded with 84% butterfat cultured butter leave the deck oven hot. Once a tray clears, it waits for tomorrow.',
        spec: '84% butterfat · 72h ferment · 6:30 AM bake',
        image: '/images/first-bake.jpg',
        imageAlt: 'Freshly baked sourdough butter croissants cooling on a dark steel tray in early morning window light',
        width: 864,
        height: 1152,
      },
      {
        id: 'first-pour',
        index: '03',
        time: '7:00 AM',
        title: 'First Pour',
        kicker: 'Doors Open on SE Division',
        summary:
          'We unlock the bar and brew V60 filter lots one cup at a time. We skip flavored syrups and batch carafes sitting on burners.',
        spec: 'V60 to order · 3418 SE Division St',
        image: '/images/cafe-interior.jpg',
        imageAlt: 'Oak table by a sunlit window holding a ceramic coffee server, stoneware cup, and butter croissant',
        width: 864,
        height: 1152,
      },
    ] as RitualStep[],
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
            id: 'espresso',
            name: 'Espresso',
            description: '18g washed Huila double pulled to 36g. Cocoa and roasted almond.',
            price: '$3.50',
            spec: {
              dose: '18g dry',
              yield: '36g in 28s',
              origin: 'Huila, Colombia (Washed)',
              note: 'Dark cocoa, roasted almond, clean finish',
            },
          },
          {
            id: 'macchiato',
            name: 'Macchiato',
            description: 'Double shot topped with 1 oz steamed milk in a 3 oz ceramic cup.',
            price: '$4.00',
            spec: {
              dose: '18g double',
              yield: '3 oz ceramic cup',
              origin: 'Huila blend + local whole milk',
              note: 'Punchy espresso softened by sweet foam',
            },
          },
          {
            id: 'cortado',
            name: 'Cortado',
            description: '2 oz double espresso and 2 oz steamed milk in a Gibraltar glass.',
            price: '$4.50',
            spec: {
              dose: '18g double',
              yield: '4 oz Gibraltar (1:1)',
              origin: 'Huila blend + local dairy or oat',
              note: 'Balanced caramel and toasted nut',
            },
          },
          {
            id: 'cappuccino',
            name: 'Cappuccino',
            description: 'Double shot under dense steamed milk in a 6 oz porcelain cup.',
            price: '$4.75',
            spec: {
              dose: '18g double',
              yield: '6 oz porcelain cup',
              origin: 'Huila blend + steamed whole milk',
              note: 'Rich cocoa body, tight micro-foam',
            },
          },
          {
            id: 'flat-white',
            name: 'Flat White',
            description: 'Tight 30g ristretto pull with 4 oz lightly steamed milk.',
            price: '$5.00',
            spec: {
              dose: '18g ristretto',
              yield: '30g shot + 4 oz milk',
              origin: 'Huila, Colombia (Medium-Light)',
              note: 'Concentrated chocolate, glossy milk',
            },
          },
          {
            id: 'cafe-latte',
            name: 'Cafe Latte',
            description: 'Double shot in 10 oz whole or oat milk, steamed hot or over ice.',
            price: '$5.25',
            spec: {
              dose: '18g double',
              yield: '10 oz hot or iced',
              origin: 'Huila blend + whole or oat milk',
              note: 'Mild sweetness, roasted hazelnut',
            },
          },
          {
            id: 'v60-pour-over',
            name: 'V60 Pour-Over',
            description: 'Washed Ethiopian Yirgacheffe brewed to order. Bergamot and peach.',
            price: '$5.50',
            spec: {
              dose: '16g filter',
              yield: '260g in 2:45 (93C)',
              origin: 'Yirgacheffe, Ethiopia (Washed)',
              note: 'Bergamot tea, white peach, crisp citrus',
            },
          },
          {
            id: 'cold-brew',
            name: 'Cold Brew',
            description: 'Coarse-ground Guatemalan steep, 18 hours cold, poured over rock ice.',
            price: '$5.00',
            spec: {
              dose: '1:7 concentrate',
              yield: '12 oz over clear ice',
              origin: 'Huehuetenango, Guatemala',
              note: 'Molasses, dark cherry, low acidity',
            },
          },
        ],
      },
      {
        id: 'tea',
        label: 'Tea & Matcha',
        subtitle: 'First-harvest Uji matcha and loose leaves steeped to temperature.',
        items: [
          {
            id: 'uji-matcha',
            name: 'Uji Matcha Latte',
            description: '3g stone-milled Uji matcha hand-whisked in 75C water with milk.',
            price: '$5.75',
            spec: {
              dose: '3g Uji cultivar',
              yield: '75C chasen whisk + 8 oz milk',
              origin: 'Uji, Kyoto (First Harvest)',
              note: 'Clean vegetal sweetness, zero bitterness',
            },
          },
          {
            id: 'hojicha-latte',
            name: 'Hojicha Latte',
            description: 'Charcoal-roasted bancha stems whisked with milk. Low caffeine.',
            price: '$5.50',
            spec: {
              dose: '3.5g roasted stem',
              yield: '80C whisk + 8 oz milk',
              origin: 'Shizuoka, Japan',
              note: 'Toasted sesame, brown sugar, gentle finish',
            },
          },
          {
            id: 'spiced-chai',
            name: 'Spiced Chai',
            description: 'Assam black tea boiled with crushed green cardamom and fresh ginger.',
            price: '$5.25',
            spec: {
              dose: 'Whole-spice boil',
              yield: '10 oz steamed milk',
              origin: 'Assam CTC + fresh root ginger',
              note: 'Bright cardamom heat, brisk black tea',
            },
          },
          {
            id: 'loose-leaf-tea',
            name: 'Loose-Leaf Tea',
            description: '12 oz pot of Sencha, Earl Grey, or whole chamomile blossoms.',
            price: '$4.25',
            spec: {
              dose: '4g whole leaf',
              yield: '12 oz glass server',
              origin: 'Japan, India, and Egypt lots',
              note: 'Steeped to exact leaf temperature',
            },
          },
        ],
      },
      {
        id: 'bakery',
        label: 'Bakery',
        subtitle: 'Baked at 6:30 AM. Once a tray clears, it waits for tomorrow.',
        items: [
          {
            id: 'butter-croissant',
            name: 'Butter Croissant',
            description: 'Three-day sourdough dough folded with 84% butterfat cultured butter.',
            price: '$4.50',
            spec: {
              dose: '84% butterfat',
              yield: '72h cold ferment',
              origin: 'Deck oven at 6:30 AM',
              note: 'Crisp dark crust, open cultured crumb',
            },
          },
          {
            id: 'pain-au-chocolat',
            name: 'Pain au Chocolat',
            description: 'Croissant dough wrapped around two 70% dark chocolate batons.',
            price: '$5.00',
            spec: {
              dose: '2x 70% dark batons',
              yield: '72h laminated dough',
              origin: 'Deck oven at 6:30 AM',
              note: 'Bitter-sweet cocoa center, flaky layers',
            },
          },
          {
            id: 'cardamom-knot',
            name: 'Cardamom Knot',
            description: 'Twisted brioche rolled with crushed green cardamom and pearl sugar.',
            price: '$4.75',
            spec: {
              dose: 'Mortar-crushed pods',
              yield: 'Enriched brioche knot',
              origin: 'Baked fresh at 6:30 AM',
              note: 'Fragrant green spice, caramelized edges',
            },
          },
          {
            id: 'almond-financier',
            name: 'Almond Financier',
            description: 'Brown-butter almond cake baked in a dark cast tin.',
            price: '$4.25',
            spec: {
              dose: 'Toasted almond flour',
              yield: 'Single cast bar',
              origin: 'Brown-butter batter, 6:30 AM',
              note: 'Crisp toasted perimeter, dense nut center',
            },
          },
          {
            id: 'country-toast',
            name: 'Country Toast',
            description: 'Two thick slices of house miche with salted butter and sea salt.',
            price: '$5.50',
            spec: {
              dose: '2 thick slices',
              yield: 'Naturally leavened miche',
              origin: 'Stone-milled Oregon wheat',
              note: 'Blistered crust, cultured butter, Maldon salt',
            },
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

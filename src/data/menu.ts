export type Item = {
  slug: string
  name: string
  price: number // pence
  desc?: string
  tags?: ('veg' | 'vegan' | 'spicy' | 'new' | 'signature')[]
  status?: 'out' | 'low'
  image?: string
}

export type Category = {
  slug: string
  name: string
  blurb?: string
  items: Item[]
}

export const MENU: Category[] = [
  {
    slug: 'burgers',
    name: 'Burgers',
    items: [
      { slug: 'zeezees-classic-smash', name: 'Zeezees Classic Smash', price: 795, tags: ['signature'], desc: 'Two smash patties, American cheese, lettuce, tomato, ketchup, mustard and mayo.', image: '/images/zeezees/menu/burgers/zeezees-classic-smash.webp' },
      { slug: 'tender-burger', name: 'Tender Burger', price: 895, desc: 'Chicken tenders, American cheese, lettuce, tomato and pepper mayo in a brioche bun.' },
      { slug: 'dorky-porky-smash', name: 'Dorky Porky Smash', price: 995, tags: ['signature'], desc: 'Two smash patties, BBQ pulled pork, crispy streaky bacon and Montgomery cheese.' },
      { slug: 'inferno-fire-smash', name: 'Inferno Fire Smash', price: 995, tags: ['spicy'], desc: 'Two smash patties, Mexican chilli cheese, jalapeños, gherkins and house peri-peri sauce.' },
      { slug: 'chicken-stack', name: 'Chicken Stack', price: 995, desc: 'Chicken tenders, crispy hash brown, Montgomery cheese, lettuce, tomato and house BBQ sauce.' },
      { slug: 'dirty-shroom', name: 'Dirty Shroom', price: 995, desc: 'Two smash patties, smoked streaky bacon, garlic mushrooms, onion ring and truffle mayo.' },
      { slug: 'chilli-dog', name: 'Chilli Dog', price: 995, tags: ['spicy'], desc: 'Pork sausage, chilli con carne, cheese, crispy onion and cool sour cream.' },
      { slug: 'the-black-and-blue', name: 'The Black & Blue', price: 995, desc: 'Two smash patties, blue Stilton cheese, smoked streaky bacon and mayo.' },
      { slug: 'dirty-donner-burger', name: 'Dirty Donner Burger', price: 995, desc: 'Beef burger layered with sliced donner meat, melted cheese, salad and house sauce.' },
      { slug: 'vegan-vixen-meal', name: 'Vegan Vixen Meal', price: 795, tags: ['vegan'], desc: 'Two plant-based patties, vegan cheese, lettuce, pickles, onion and vegan burger sauce.' },
      { slug: 'og-special', name: 'OG Special', price: 1075, desc: 'Three smash patties, triple cheese, bacon, crispy onions, fried onions and house special sauce.' },
      { slug: 'nacho-cheese-burger', name: 'Nacho Cheese Burger', price: 1050, desc: 'Two smashed beef patties, American cheese, bacon and nacho cheese in a brioche bun.' },
      { slug: 'triple-bypass', name: 'Triple Bypass', price: 1150, tags: ['signature'], desc: 'Chicken fillets, one smashed beef patty, American cheese, coleslaw and sriracha mayo in a brioche bun.', image: '/images/zeezees/menu/burgers/triple-bypass.webp' },
      {
        slug: 'bacon-jam-burger',
        name: 'Bacon Jam Burger',
        price: 1150,
        tags: ['signature'],
        desc: 'Two smashed beef patties, American cheese, bacon jam, gherkins and sriracha mayo.',
      },
      { slug: 'philly-cheese-steak', name: 'Philly Cheese Steak', price: 1250, status: 'out', desc: '21-day matured rib-eye steak, fried onion, peppers, house seasoning and creamy Philly cheese sauce in a brioche baguette.' },
    ],
  },
  {
    slug: 'loaded-fries',
    name: 'Loaded Fries',
    items: [
      { slug: 'loaded-cheese-fries', name: 'Loaded Cheese Fries', price: 725, desc: 'Skin-on fries topped with Red Leicester, mature cheddar, mozzarella and your choice of sauce.' },
      { slug: 'dorky-porky-fries', name: 'Dorky Porky Fries', price: 895, status: 'low', desc: 'Skin-on fries topped with slow-cooked pulled pork, BBQ sauce and melted cheese.' },
      { slug: 'dirty-burger-fries', name: 'Dirty Burger Fries', price: 895, desc: 'Skin-on fries topped with chopped smash patties, melted cheese, burger sauce and gherkins.', image: '/images/zeezees/menu/loaded-fries/dirty-burger-fries.webp' },
      { slug: 'loaded-chicken-fries', name: 'Loaded Chicken Fries', price: 895, desc: 'Skin-on fries topped with fried chicken, melted American cheese and sriracha sauce.' },
      { slug: 'loaded-chilli-beef-fries', name: 'Loaded Chilli Beef Fries', price: 895, desc: 'Skin-on fries topped with chilli con carne, melted cheese and cool sour cream.' },
      { slug: 'loaded-mac-and-cheese-fries', name: 'Loaded Mac & Cheese Fries', price: 895, desc: 'Skin-on fries topped with creamy macaroni cheese and a melted cheese finish.' },
      { slug: 'dirty-donner-fries', name: 'Dirty Donner Fries', price: 895, desc: 'Skin-on fries topped with sliced donner meat, melted cheese and house sauce.' },
      { slug: 'steak-loaded-fries', name: 'Steak Loaded Fries', price: 1150, status: 'out', desc: 'Skin-on fries topped with seasoned rib-eye steak, fried onions, peppers and creamy Philly cheese sauce.' },
    ],
  },
  {
    slug: 'smash-boxes',
    name: 'Smash Boxes',
    items: [
      { slug: 'smash-box-for-one', name: 'Smash Box for One', price: 1799, desc: 'One burger, one loaded-fries choice, three selected sides and a dip.' },
      { slug: 'smash-box-for-two', name: 'Smash Box for Two', price: 3199, desc: 'Two burgers, one loaded-fries choice, three selected sides and two dips.' },
      { slug: 'family-smash-box', name: 'Family Smash Box', price: 3800, desc: 'Two adult burgers, two kids smashed burgers, six nuggets, four tenders, onion rings, mozzarella sticks, loaded fries and mac & cheese.' },
    ],
  },
  {
    slug: 'sides',
    name: 'Sides',
    items: [
      { slug: 'coleslaw', name: 'Coleslaw', price: 249, desc: 'Homemade creamy coleslaw with shredded cabbage and carrot.' },
      { slug: 'mac-and-cheese', name: 'Mac & Cheese', price: 449, desc: 'Creamy macaroni pasta in a rich cheese sauce.' },
      { slug: 'chicken-tenders', name: 'Chicken Tenders', price: 449, desc: 'Four seasoned, breaded chicken tenders cooked until crisp.' },
      { slug: 'mozzarella-dippers', name: 'Mozzarella Dippers', price: 449, desc: 'Crispy breaded mozzarella sticks with a molten cheese centre.' },
      { slug: 'potato-tots', name: 'Potato Tots', price: 449, desc: 'Golden bite-sized shredded potato tots.' },
      { slug: 'mac-and-cheese-bites', name: 'Mac & Cheese Bites', price: 449, desc: 'Six breaded bites filled with creamy macaroni cheese.' },
      { slug: 'breaded-garlic-mushrooms', name: 'Breaded Garlic Mushrooms', price: 449, desc: 'Eight breaded garlic mushrooms cooked until crisp.' },
      { slug: 'chilli-cheese-bites', name: 'Chilli Cheese Bites', price: 450, desc: 'Six crispy bites filled with molten chilli cheese.' },
      { slug: 'macaroni-cheese-and-pancetta', name: 'Macaroni Cheese & Pancetta', price: 549, desc: 'Homemade creamy macaroni cheese finished with pancetta.' },
      { slug: 'onion-rings', name: 'Onion Rings', price: 549, desc: 'Thick-cut onion rings in a crisp golden coating.' },
    ],
  },
  {
    slug: 'fries',
    name: 'Fries',
    items: [
      { slug: 'skin-on-fries', name: 'Skin On Fries', price: 299, desc: 'Crispy golden fries served with their natural skin.' },
      { slug: 'sweet-potato-fries', name: 'Sweet Potato Fries', price: 299, desc: 'Crisp sweet-potato fries with a tender centre.' },
      { slug: 'peri-peri-fries', name: 'Peri Peri Fries', price: 349, desc: 'Skin-on fries tossed with zesty peri-peri seasoning.' },
      { slug: 'halloumi-fries', name: 'Halloumi Fries', price: 399, desc: 'Golden breaded halloumi fries with a soft cheese centre.' },
      { slug: 'potato-tots-fries', name: 'Potato Tots', price: 449, desc: 'Golden bite-sized shredded potato tots.' },
    ],
  },
  {
    slug: 'kids-meals',
    name: 'Kids Meals',
    items: [
      { slug: 'kids-nugget-meal', name: 'Kids Nugget Meal', price: 499, desc: 'Four chicken nuggets, skin-on fries and an orange Fruit Shoot.' },
      { slug: 'kids-fish-finger-meal', name: 'Kids Fish Finger Meal', price: 499, desc: 'Crispy fish fingers, skin-on fries and an orange Fruit Shoot.' },
      { slug: 'kids-veggie-bites-meal', name: 'Kids Veggie Bites Meal', price: 499, tags: ['veg'], desc: 'Four veggie bites, skin-on fries and an orange Fruit Shoot.' },
      { slug: 'kids-smashed-burger-meal', name: 'Kids Smashed Burger Meal', price: 549, desc: 'One smashed beef patty, American cheese and tomato sauce with skin-on fries and an orange Fruit Shoot.' },
    ],
  },
  {
    slug: 'drinks-shakes-coolers',
    name: 'Drinks — Shakes & Coolers',
    items: [
      { slug: 'ice-cooler-pineapple', name: 'Ice Cooler Pineapple', price: 350, desc: 'Pineapple-flavoured cooler blended with ice for a bright tropical finish.' },
      { slug: 'ice-cooler-blue-lagoon', name: 'Ice Cooler Blue Lagoon', price: 350, desc: 'Citrus blue-lagoon cooler blended with ice.' },
      { slug: 'vanilla-milkshake', name: 'Vanilla Milkshake', price: 450, desc: 'Thick and creamy classic vanilla milkshake.' },
      { slug: 'chocolate-milkshake', name: 'Chocolate Milkshake', price: 450, desc: 'Thick chocolate milkshake with a rich cocoa flavour.' },
      { slug: 'strawberry-milkshake', name: 'Strawberry Milkshake', price: 450, desc: 'Thick and creamy strawberry-flavoured milkshake.' },
      { slug: 'milkshake-american-soda-455ml', name: 'Milkshake American Soda 455ml', price: 599, desc: 'A 455ml thick shake blended with your selected American soda flavour.' },
    ],
  },
  {
    slug: 'drinks-build-your-own-shake',
    name: 'Drinks — Build Your Own Shake',
    items: [
      { slug: 'byo-shake-oreo', name: 'Oreo', price: 550, desc: 'Thick vanilla shake blended with crushed Oreo biscuit pieces.' },
      { slug: 'byo-shake-aero-mint', name: 'Aero Mint', price: 550, desc: 'Thick vanilla shake blended with mint chocolate pieces.' },
      { slug: 'byo-shake-kinder-bueno', name: 'Kinder Bueno', price: 550, desc: 'Thick vanilla shake blended with hazelnut wafer chocolate.' },
      { slug: 'byo-shake-mars', name: 'Mars', price: 550, desc: 'Thick vanilla shake blended with chocolate, caramel and nougat pieces.' },
    ],
  },
  {
    slug: 'drinks-cans-bottles',
    name: 'Drinks — Cans & Bottles',
    items: [
      { slug: 'fruit-shoot-orange-200ml', name: 'Fruit Shoot Orange 200ml', price: 99 },
      { slug: 'water-500ml', name: 'Water 500ml', price: 99 },
      { slug: 'coca-cola-330ml', name: 'Coca-Cola 330ml', price: 130 },
      { slug: 'diet-coke-330ml', name: 'Diet Coke 330ml', price: 130 },
      { slug: 'dr-pepper-330ml', name: 'Dr Pepper 330ml', price: 130 },
      { slug: 'fanta-orange-330ml', name: 'Fanta Orange 330ml', price: 130 },
      { slug: 'fanta-lemon-330ml', name: 'Fanta Lemon 330ml', price: 130, status: 'out' },
      { slug: 'sprite', name: 'Sprite', price: 130, status: 'out' },
      { slug: 'coca-cola-500ml', name: 'Coca-Cola 500ml', price: 199, status: 'out' },
      { slug: 'diet-coke-500ml', name: 'Diet Coke 500ml', price: 199, status: 'out' },
    ],
  },
  {
    slug: 'desserts',
    name: 'Desserts',
    items: [
      { slug: 'mango-cheesecake', name: 'Mango Cheesecake — Homemade', price: 299, status: 'out', desc: 'Homemade creamy cheesecake with mango topping and a biscuit base.' },
    ],
  },
  {
    slug: 'kitchen-extras',
    name: 'Kitchen Extras',
    items: [
      { slug: 'chicken-curry-with-rice', name: 'Chicken Curry Served With Rice', price: 449, status: 'out', desc: 'Chicken curry in a spiced sauce, served with steamed rice.' },
    ],
  },
  {
    slug: 'sauces',
    name: 'Sauces',
    blurb: 'All 2oz.',
    items: [
      { slug: 'sauce-garlic-mayo', name: 'Garlic Mayo', price: 50, desc: 'Creamy mayonnaise with garlic.' },
      { slug: 'sauce-mayo', name: 'Mayo', price: 50, desc: 'Classic creamy mayonnaise.' },
      { slug: 'sauce-ketchup', name: 'Ketchup', price: 50, desc: 'Classic tomato ketchup.' },
      { slug: 'sauce-hot-chilli', name: 'Hot Chilli', price: 50, desc: 'Sweet and spicy hot chilli sauce.' },
      { slug: 'sauce-peri-peri', name: 'Peri Peri', price: 50, desc: 'Zesty peri-peri chilli sauce.' },
    ],
  },
]

const GENERATED_IMAGE_FOLDERS: Partial<Record<Category['slug'], string>> = {
  burgers: 'burgers',
  'loaded-fries': 'loaded-fries',
  'smash-boxes': 'smash-boxes',
  sides: 'sides',
  fries: 'fries',
  'kids-meals': 'kids',
  'drinks-shakes-coolers': 'shakes',
  'drinks-build-your-own-shake': 'shakes',
  'drinks-cans-bottles': 'drinks',
  desserts: 'desserts',
  'kitchen-extras': 'extras',
  sauces: 'sauces',
}

for (const category of MENU) {
  const folder = GENERATED_IMAGE_FOLDERS[category.slug]
  if (!folder) continue

  for (const item of category.items) {
    item.image ??= `/images/zeezees/menu/${folder}/${item.slug}.webp`
  }
}

// Core recipes were reconciled against current Zeezees aggregator listings.
// Confirm allergens and any house-recipe changes with the client before launch.

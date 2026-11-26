export interface MenuItem {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  align: 'left' | 'right';
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'appetizer',
    category: 'Appetizer',
    title: 'Charred Wings & Herb Glaze',
    description:
      'Start with our fire-kissed wings glazed in aged soy, fresh lime, and garden herbs, served with house-made smoky dipping jus.',
    image: '/images/wings-plate-black.png',
    align: 'left',
  },
  {
    id: 'main-course',
    category: 'Main Course',
    title: 'Prime Sliced Ribeye',
    description:
      'Our juicy fresh grilled steak is seared over white oak and served with caramelized onions, cracked tellicherry pepper, and rosemary.',
    image: '/images/steak-plate-black.png',
    align: 'right',
  },
  {
    id: 'signature-cut',
    category: 'Signature Cut',
    title: 'Filet Mignon & Asparagus',
    description:
      'Center-cut tenderloin rested in Normandy butter, paired with whipped Yukon gold mash, charred asparagus, and red wine reduction.',
    image: '/images/filet-asparagus-plate.png',
    align: 'left',
  },
  {
    id: 'steak-frites',
    category: 'Chef’s Classic',
    title: 'New York Strip & Frites',
    description:
      'Dry-aged 35 days for deep nutty complexity, accompanied by hand-cut triple-cooked fries, roasted portobello, and wild arugula.',
    image: '/images/steak-fries-plate.png',
    align: 'right',
  },
];

export const INGREDIENTS = [
  {
    id: 'peppercorns',
    name: 'Tellicherry Peppercorns',
    label: 'Tellicherry pepper',
    image: '/images/peppercorns-bowl.png',
    alt: 'Whole peppercorns spilling from a small bowl',
    imageClassName: 'h-36 sm:h-44 lg:h-52',
    anchorClassName: 'left-0 top-[7%] sm:left-[4%] lg:left-[1%] lg:top-[8%]',
    initial: { x: -28, y: -18, rotation: -12, scale: 0.9 },
  },
  {
    id: 'sauce',
    name: 'House Steak Jus',
    label: 'House steak jus',
    image: '/images/steak-sauce-bowl.png',
    alt: 'A bowl of house steak jus',
    imageClassName: 'h-32 sm:h-40 lg:h-44',
    anchorClassName: 'right-0 top-[8%] sm:right-[5%] lg:right-[3%] lg:top-[5%]',
    initial: { x: 28, y: -18, rotation: 10, scale: 0.9 },
  },
  {
    id: 'center-steak',
    name: 'Prime Marbled Cut',
    label: 'Prime cut',
    image: '/images/steak-plate-black.png',
    alt: 'Sliced grilled steak with onion garnish on a black plate',
    imageClassName: 'h-[300px] sm:h-[370px] lg:h-[520px]',
    anchorClassName: 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
    initial: { x: 0, y: 20, rotation: -2, scale: 0.95 },
  },
  {
    id: 'rosemary',
    name: 'Fresh Rosemary',
    label: 'Fresh rosemary',
    image: '/images/rosemary.png',
    alt: 'Fresh rosemary sprigs',
    imageClassName: 'h-32 sm:h-40 lg:h-44',
    anchorClassName: 'right-[4%] bottom-[1%] sm:right-[10%] lg:right-[8%] lg:bottom-[2%]',
    initial: { x: 26, y: 20, rotation: 14, scale: 0.9 },
  },
  {
    id: 'carving-fork',
    name: 'Artisan Carving Fork',
    label: 'Carving fork',
    image: '/images/carving-fork.png',
    alt: 'An artisan carving fork',
    imageClassName: 'h-36 sm:h-44 lg:h-48',
    anchorClassName: 'left-[3%] bottom-[3%] sm:left-[12%] lg:left-[5%] lg:bottom-[3%]',
    initial: { x: -26, y: 18, rotation: -12, scale: 0.9 },
  },
];

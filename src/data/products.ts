export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 'grid-notebook',
    categoryId: 'stationery',
    name: 'A5 Grid Notebook',
    price: 120,
    quantity: '1 notebook',
    image:
      'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'pen-set',
    categoryId: 'stationery',
    name: 'Blue Gel Pen Set',
    price: 85,
    quantity: 'Pack of 5',
    image:
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'trail-mix',
    categoryId: 'snacks',
    name: 'Campus Trail Mix',
    price: 60,
    quantity: '150 g pack',
    image:
      'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'granola-bar',
    categoryId: 'snacks',
    name: 'Oats & Honey Bar',
    price: 35,
    quantity: 'Pack of 2',
    image:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'desk-lamp',
    categoryId: 'study-gear',
    name: 'Compact Desk Lamp',
    price: 499,
    quantity: '1 lamp',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'sticky-notes',
    categoryId: 'study-gear',
    name: 'Pastel Sticky Notes',
    price: 75,
    quantity: 'Pack of 4 pads',
    image:
      'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'steel-bottle',
    categoryId: 'bottles',
    name: 'Insulated Steel Bottle',
    price: 599,
    quantity: '750 ml',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'sports-bottle',
    categoryId: 'bottles',
    name: 'Everyday Sports Bottle',
    price: 249,
    quantity: '1 litre',
    image:
      'https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80',
  },
];

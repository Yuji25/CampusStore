export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  // Stationery
  {
    id: 'p-stat-1',
    categoryId: 'stationery',
    name: 'Spiral A4 Ruled Notebook',
    price: 85,
    quantity: '200 pages',
    image: 'https://images.pexels.com/photos/8058548/pexels-photo-8058548.jpeg?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'p-stat-2',
    categoryId: 'stationery',
    name: 'Smooth Gel Pens Pack',
    price: 60,
    quantity: 'Pack of 5',
    image: 'https://images.pexels.com/photos/6969328/pexels-photo-6969328.jpeg',
  },
  // Hostel Snacks
  {
    id: 'p-snk-1',
    categoryId: 'snacks',
    name: 'Roasted Masala Makhana',
    price: 55,
    quantity: '70 g pack',
    image: 'https://images.unsplash.com/photo-1711963915993-5967d3e64310?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: 'p-snk-2',
    categoryId: 'snacks',
    name: 'Dark Chocolate Granola Bar',
    price: 45,
    quantity: '40 g bar',
    image: 'https://images.pexels.com/photos/6167332/pexels-photo-6167332.jpeg',
  },
  // Bottles & Flasks
  {
    id: 'p-bot-1',
    categoryId: 'bottles',
    name: 'Insulated Steel Water Bottle',
    price: 399,
    quantity: '750 ml',
    image: 'https://images.pexels.com/photos/12115341/pexels-photo-12115341.jpeg',
  },
  {
    id: 'p-bot-2',
    categoryId: 'bottles',
    name: 'Leakproof Sports Sipper',
    price: 249,
    quantity: '1 Litre',
    image: 'https://images.pexels.com/photos/7690201/pexels-photo-7690201.jpeg',
  },
  // Study Gear
  {
    id: 'p-gear-1',
    categoryId: 'study-gear',
    name: 'Foldable LED Desk Lamp',
    price: 549,
    quantity: '1 unit',
    image: 'https://images.unsplash.com/photo-1605984522226-1b840e9c1de2?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: 'p-gear-2',
    categoryId: 'study-gear',
    name: 'Aluminum Laptop Stand',
    price: 699,
    quantity: '1 unit',
    image: 'https://plus.unsplash.com/premium_photo-1683736986821-e4662912a70d?q=80&w=1029&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  // Room Essentials
  {
    id: 'p-room-1',
    categoryId: 'room-essentials',
    name: '4-Socket Extension Board',
    price: 349,
    quantity: '2 m cord',
    image: 'https://plus.unsplash.com/premium_photo-1760531797870-fbd18197dd07?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  {
    id: 'p-room-2',
    categoryId: 'room-essentials',
    name: 'Microfiber Bath Towel',
    price: 299,
    quantity: '140 x 70 cm',
    image: 'https://images.unsplash.com/photo-1648735256048-841d8c931aa1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  },
  // Coffee & Tea
  {
    id: 'p-cof-1',
    categoryId: 'coffee-tea',
    name: 'Classic Instant Coffee Jar',
    price: 165,
    quantity: '50 g jar',
    image: 'https://images.pexels.com/photos/7507580/pexels-photo-7507580.jpeg',
  },
  {
    id: 'p-cof-2',
    categoryId: 'coffee-tea',
    name: 'Cardamom Chai Premix Sachets',
    price: 120,
    quantity: '10 sachets',
    image: 'https://images.pexels.com/photos/34956431/pexels-photo-34956431.jpeg',
  },
];

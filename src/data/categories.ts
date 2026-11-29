export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery',
    image: 'https://images.unsplash.com/photo-1774878488110-a1da46f5dc5b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'snacks',
    name: 'Hostel Snacks',
    image: 'https://images.unsplash.com/photo-1788519036479-4745805551e2?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'bottles',
    name: 'Bottles & Flasks',
    image: 'https://images.unsplash.com/photo-1604404894987-d97fa80a84b4?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://picsum.photos/seed/campus-studygear/400/300',
  },
  {
    id: 'room-essentials',
    name: 'Room Essentials',
    image: 'https://plus.unsplash.com/premium_photo-1679134541173-e55c8c919152?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'coffee-tea',
    name: 'Coffee & Tea',
    image: 'https://images.unsplash.com/photo-1674459722194-65a6bac94354?auto=format&fit=crop&w=600&q=80',
  },
];

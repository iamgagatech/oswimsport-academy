import { GalleryImage } from '../types';

export const galleryData: GalleryImage[] = [
  {
    id: 'gallery-1',
    src: '/images/gallery/gallery-1.jpg',
    alt: 'Coach Olumide teaching swimming techniques',
    category: 'coaching',
    featured: true,
  },
  {
    id: 'gallery-2',
    src: '/images/gallery/gallery-2.jpg',
    alt: 'Kids swimming lesson in progress',
    category: 'kids',
    featured: true,
  },
  {
    id: 'gallery-3',
    src: '/images/gallery/gallery-3.jpg',
    alt: 'Adult beginner learning to swim',
    category: 'adults',
    featured: false,
  },
  {
    id: 'gallery-4',
    src: '/images/gallery/gallery-4.jpg',
    alt: 'Pelican Hotel swimming pool',
    category: 'pool',
    featured: true,
  },
  {
    id: 'gallery-5',
    src: '/images/gallery/gallery-5.jpg',
    alt: 'Aquagym fitness session',
    category: 'aquagym',
    featured: false,
  },
  {
    id: 'gallery-6',
    src: '/images/gallery/gallery-6.jpg',
    alt: 'Group swimming class',
    category: 'group',
    featured: true,
  },
  {
    id: 'gallery-7',
    src: '/images/gallery/gallery-7.jpg',
    alt: 'Coach demonstrating stroke technique',
    category: 'coaching',
    featured: false,
  },
  {
    id: 'gallery-8',
    src: '/images/gallery/gallery-8.jpg',
    alt: 'Children enjoying swimming lesson',
    category: 'kids',
    featured: false,
  },
  {
    id: 'gallery-9',
    src: '/images/gallery/gallery-9.jpg',
    alt: 'Adult swimmer practicing laps',
    category: 'adults',
    featured: false,
  },
  {
    id: 'gallery-10',
    src: '/images/gallery/gallery-10.jpg',
    alt: 'Pool facilities at Oswimsport Academy',
    category: 'pool',
    featured: false,
  },
  {
    id: 'gallery-11',
    src: '/images/gallery/gallery-11.jpg',
    alt: 'Student receiving certificate',
    category: 'coaching',
    featured: true,
  },
  {
    id: 'gallery-12',
    src: '/images/gallery/gallery-12.jpg',
    alt: 'Family learning to swim together',
    category: 'group',
    featured: true,
  },
];

export const getGalleryByCategory = (category: GalleryImage['category']) => {
  if (category === 'all') return galleryData;
  return galleryData.filter((img) => img.category === category);
};

export const getFeaturedGallery = () => galleryData.filter((img) => img.featured);

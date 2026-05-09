export interface Project {
  id: number;
  name: string;
  category: string;
  cover: string;
  gallery: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    name: 'Corporate Office Rebrand',
    category: 'Office Signage',
    cover: '/images/signage/sign.png',
    gallery: ['/images/signage/sign.png', '/images/signage/outdoor.png', '/images/signage/vynil.png', '/images/signage/vehicle.png', '/images/signage/window.png'],
  },
  {
    id: 2,
    name: 'Retail Rollout',
    category: 'Retail Signage',
    cover: '/images/signage/outdoor.png',
    gallery: ['/images/signage/outdoor.png', '/images/signage/sign.png', '/images/signage/window.png', '/images/signage/vehicle.png', '/images/signage/vynil.png'],
  },
  {
    id: 3,
    name: 'Wayfinding System',
    category: 'Wayfinding',
    cover: '/images/signage/window.png',
    gallery: ['/images/signage/window.png', '/images/signage/sign.png', '/images/signage/outdoor.png', '/images/signage/vynil.png', '/images/signage/vehicle.png'],
  },
  {
    id: 4,
    name: 'Brand Launch',
    category: 'Brand Signage',
    cover: '/images/signage/vehicle.png',
    gallery: ['/images/signage/vehicle.png', '/images/signage/outdoor.png', '/images/signage/sign.png', '/images/signage/window.png', '/images/signage/vynil.png'],
  },
  {
    id: 5,
    name: 'Hospitality Branding',
    category: 'Hospitality',
    cover: '/images/signage/vynil.png',
    gallery: ['/images/signage/vynil.png', '/images/signage/vehicle.png', '/images/signage/sign.png', '/images/signage/outdoor.png', '/images/signage/window.png'],
  },
  {
    id: 6,
    name: 'Educational Campus',
    category: 'Campus Signage',
    cover: '/images/signage/vehicle.png',
    gallery: ['/images/signage/vehicle.png', '/images/signage/window.png', '/images/signage/vynil.png', '/images/signage/sign.png', '/images/signage/outdoor.png'],
  },
];

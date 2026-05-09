import type { ImageMetadata } from 'astro';

import outdoorImg from '../assets/images/signage/outdoor.png';
import signImg from '../assets/images/signage/sign.png';
import vynilImg from '../assets/images/signage/vynil.png';
import vehicleImg from '../assets/images/signage/vehicle.png';
import windowImg from '../assets/images/signage/window.png';

export interface Project {
  id: number;
  name: string;
  category: string;
  cover: ImageMetadata;
  gallery: ImageMetadata[];
}

export const projects: Project[] = [
  {
    id: 1,
    name: 'Corporate Office Rebrand',
    category: 'Office Signage',
    cover: signImg,
    gallery: [signImg, outdoorImg, vynilImg, vehicleImg, windowImg],
  },
  {
    id: 2,
    name: 'Retail Rollout',
    category: 'Retail Signage',
    cover: outdoorImg,
    gallery: [outdoorImg, signImg, windowImg, vehicleImg, vynilImg],
  },
  {
    id: 3,
    name: 'Wayfinding System',
    category: 'Wayfinding',
    cover: windowImg,
    gallery: [windowImg, signImg, outdoorImg, vynilImg, vehicleImg],
  },
  {
    id: 4,
    name: 'Brand Launch',
    category: 'Brand Signage',
    cover: vehicleImg,
    gallery: [vehicleImg, outdoorImg, signImg, windowImg, vynilImg],
  },
  {
    id: 5,
    name: 'Hospitality Branding',
    category: 'Hospitality',
    cover: vynilImg,
    gallery: [vynilImg, vehicleImg, signImg, outdoorImg, windowImg],
  },
  {
    id: 6,
    name: 'Educational Campus',
    category: 'Campus Signage',
    cover: vehicleImg,
    gallery: [vehicleImg, windowImg, vynilImg, signImg, outdoorImg],
  },
];

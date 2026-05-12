import type { ImageMetadata } from 'astro';

import outdoorImg from '../assets/images/signage/outdoor.png';
import regendImg from '../assets/images/work/regend-services-van-vehicle-wrap-cape-town.jpg';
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
    name: 'Regend Services Van Wrap',
    category: 'Vehicle Branding',
    cover: regendImg,
    gallery: [regendImg, outdoorImg, vynilImg, vehicleImg, windowImg],
  },
  {
    id: 2,
    name: 'Retail Rollout',
    category: 'Retail Signage',
    cover: outdoorImg,
    gallery: [outdoorImg, regendImg, windowImg, vehicleImg, vynilImg],
  },
  {
    id: 3,
    name: 'Wayfinding System',
    category: 'Wayfinding',
    cover: windowImg,
    gallery: [windowImg, regendImg, outdoorImg, vynilImg, vehicleImg],
  },
  {
    id: 4,
    name: 'Brand Launch',
    category: 'Brand Signage',
    cover: vehicleImg,
    gallery: [vehicleImg, outdoorImg, regendImg, windowImg, vynilImg],
  },
  {
    id: 5,
    name: 'Hospitality Branding',
    category: 'Hospitality',
    cover: vynilImg,
    gallery: [vynilImg, vehicleImg, regendImg, outdoorImg, windowImg],
  },
  {
    id: 6,
    name: 'Educational Campus',
    category: 'Campus Signage',
    cover: vehicleImg,
    gallery: [vehicleImg, windowImg, vynilImg, regendImg, outdoorImg],
  },
];

import type { ImageMetadata } from 'astro';

import brandImg from '../assets/images/services/brand.png';
import signageImg from '../assets/images/services/signage.png';
import fabricationImg from '../assets/images/services/fabrication.png';
import installImg from '../assets/images/services/install.png';

export const services = [
  {
    id: 'brand-translation',
    title: 'Brand Translation & Design',
    previewTitle: 'Brand Design',
    description: 'We ensure your brand identity is handled with precision before anything gets built. Colour, typography, proportion — all considered.',
    shortDescription: 'Brand fidelity before anything gets made.',
    icon: 'palette',
    image: brandImg as ImageMetadata,
  },
  {
    id: 'signage-systems',
    title: 'Signage Systems & Wayfinding',
    previewTitle: 'Signage Systems',
    description: 'Clear, confident signage that guides people and reinforces your brand at every touchpoint.',
    shortDescription: 'Directional systems with brand discipline.',
    icon: 'signpost',
    image: signageImg as ImageMetadata,
  },
  {
    id: 'fabrication',
    title: 'Fabrication',
    previewTitle: 'Fabrication',
    description: 'Clean finishes and strong builds using quality materials chosen to match your brand standards.',
    shortDescription: 'Quality materials, precise finishes.',
    icon: 'wrench',
    image: fabricationImg as ImageMetadata,
  },
  {
    id: 'installation',
    title: 'Installation',
    previewTitle: 'Installation',
    description: 'Precise and professional execution. Done properly, with care and attention.',
    shortDescription: 'Professional execution on site.',
    icon: 'settings',
    image: installImg as ImageMetadata,
  },
  {
    id: 'consultation',
    title: 'Consultation & Planning',
    previewTitle: 'Consultation',
    description: 'We help you think through the full scope before any production begins.',
    shortDescription: 'A clear plan before production starts.',
    icon: 'notes',
    image: undefined as ImageMetadata | undefined,
  },
];

import images from '../../public/images/field.json';
import type { Destination } from './destinations';

export interface FieldImage {
  file: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  artist: string;
  source: string;
  license: string;
  url: string;
}
export const field: Record<string, FieldImage> = images;
export function stops(d: Destination) {
  return d.places.map((place, i) => {
    const art = field[d.slug + '-' + i];
    if (!art) throw new Error('Missing stop photograph for ' + place.name);
    return {
      ...place,
      file: art.file,
      alt: art.alt,
      src: '/images/field/' + art.file + '.webp',
      thumb: '/images/field/' + art.file + '-sm.webp',
      width: art.width,
      height: art.height,
    };
  });
}
export const artistPalette: Record<string, string[]> = {
  coast: [
    'kerala',
    'goa',
    'andaman-and-nicobar-islands',
    'puducherry',
    'lakshadweep',
    'andhra-pradesh',
    'dadra-and-nagar-haveli-and-daman-and-diu',
  ],
  ridge: [
    'himachal-pradesh',
    'jammu-and-kashmir',
    'ladakh',
    'sikkim',
    'arunachal-pradesh',
    'uttarakhand',
    'mizoram',
    'nagaland',
    'meghalaya',
    'manipur',
    'west-bengal',
  ],
  grove: ['assam', 'jharkhand', 'chhattisgarh', 'tripura', 'karnataka', 'chandigarh', 'haryana'],
};
export const landscape = (slug: string) =>
  Object.entries(artistPalette).find(([, list]) => list.includes(slug))?.[0] || 'palace';

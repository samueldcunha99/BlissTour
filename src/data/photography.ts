import plates from '../../public/images/plates.json';

export function plate(key: string) {
  const photo = plates[key as keyof typeof plates];
  if (!photo) throw new Error('Missing licensed photograph for ' + key);
  return photo;
}

export function photograph(key: string, sizes = '100vw') {
  const p = plate(key);
  const url = (width: number) => '/images/plates/' + key + '-' + width + '.webp';
  return {
    src: url(1920),
    srcset: p.widths.map((width) => url(width) + ' ' + width + 'w').join(', '),
    sizes,
    width: p.width,
    height: p.height,
    alt: p.alt,
  };
}

// Percentage of the unused image area trimmed off the left and top edges.
const focus: Record<string, string> = {
  kerala: '62% 100%',
  'arunachal-pradesh': '62% 74%',
  goa: '42% 73%',
  telangana: '50% 9%',
  rajasthan: '50% 9%',
  assam: '22% 96%',
  delhi: '50% 0%',
  'jammu-and-kashmir': '50% 66%',
  'uttar-pradesh': '50% 26%',
  'west-bengal': '73% 96%',
  punjab: '50% 0%',
  'andaman-and-nicobar-islands': '50% 72%',
  manipur: '50% 55%',
  chhattisgarh: '65% 0%',
  'madhya-pradesh': '48% 12%',
  odisha: '42% 6%',
  maharashtra: '50% 98%',
  chandigarh: '45% 94%',
  bihar: '55% 43%',
  karnataka: '44% 47%',
  'dadra-and-nagar-haveli-and-daman-and-diu': '50% 71%',
};
export const focalPoint = (slug: string) => focus[slug] || '50% 50%';

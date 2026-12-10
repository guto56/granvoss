import lqip from '@/content/lqip.json';

const map = lqip as Record<string, string>;
export const productImg = (slug: string, n: 1 | 2) => ({
  src: `/products/${slug}-${n}-820.webp`,
  srcSet: `/products/${slug}-${n}-480.webp 480w, /products/${slug}-${n}-820.webp 820w`,
  lqip: map[`${slug}-${n}`],
  width: 820,
  height: 1025,
});
export const sectionImg = (name: string) => ({
  src: `/sections/${name}-1280.webp`,
  srcSet: `/sections/${name}-640.webp 640w, /sections/${name}-1280.webp 1280w`,
  lqip: map[name],
  width: 1280,
  height: 896,
});

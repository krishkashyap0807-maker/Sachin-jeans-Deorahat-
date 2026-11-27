import heroShowroomImg from '../assets/images/hero_showroom_interior_1794551335043.jpg';
import mensFashionImg from '../assets/images/cat_mens_fashion_1794551335253.jpg';
import womensFashionImg from '../assets/images/cat_womens_fashion_1794551335354.jpg';
import watchesImg from '../assets/images/cat_watches_1794551336180.jpg';
import perfumesImg from '../assets/images/cat_perfumes_1794551336001.jpg';
import accessoriesImg from '../assets/images/cat_accessories_1794551337004.jpg';
import furnitureImg from '../assets/images/cat_furniture_1794551336508.jpg';
import electronicsImg from '../assets/images/cat_electronics_1794551338094.jpg';

import { resolveAssetUrl } from '../utils/catalogueLogic';

export const BRAND_LOGO_URL = resolveAssetUrl(
  'assets/aistudio/Screenshot_2026_1113_115602_2a6be01e.png',
  import.meta.env.BASE_URL
);

export const SHOWROOM_MEDIA = {
  heroShowroom: heroShowroomImg,
  mensFashion: mensFashionImg,
  womensFashion: womensFashionImg,
  watches: watchesImg,
  perfumes: perfumesImg,
  accessories: accessoriesImg,
  furniture: furnitureImg,
  electronics: electronicsImg,
} as const;

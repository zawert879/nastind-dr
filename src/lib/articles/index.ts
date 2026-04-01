import welcomeMd from './welcome.md?raw';
import interiorDesignMd from './interior-design.md?raw';
import fashionMd from './fashion.md?raw';

export const articleFiles: Record<string, string> = {
  'welcome-to-our-luxury-magazine': welcomeMd,
  'art-of-luxury-interior-design': interiorDesignMd,
  'timeless-fashion-luxury-wardrobe': fashionMd,
};

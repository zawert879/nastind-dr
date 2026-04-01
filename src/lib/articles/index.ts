import welcomeMd from './welcome.md?raw';
import interiorDesignMd from './interior-design.md?raw';
import fashionMd from './fashion.md?raw';
import glebMd from './gleb.md?raw';
import igorRozhkovMd from './igor-rozhkov.md?raw';

export const articleFiles: Record<string, string> = {
  'welcome-to-our-luxury-magazine': welcomeMd,
  'art-of-luxury-interior-design': interiorDesignMd,
  'timeless-fashion-luxury-wardrobe': fashionMd,
  'gleb-mantulov': glebMd,
  'igor-rozhkov': igorRozhkovMd,
};

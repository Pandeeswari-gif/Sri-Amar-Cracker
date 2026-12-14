import { productsData } from '../data/productsData';

const CATEGORY_FALLBACK_IMAGES = {
  'ONE SOUND CRACKERS': '/images/ground-spinners.jpg',
  'SPARKLERS': '/images/sparklers.jpg',
  'GIANT CRACKERS': '/images/ground-spinners.jpg',
  'DELUXE CRACKERS': '/images/ground-spinners.jpg',
  'GROUND CHAKKAR': '/images/ground-spinners.jpg',
  'FLOWER POTS': '/images/fountains.jpg',
  'TWINKLING STAR': '/images/sparklers.jpg',
  'BIJILI': '/images/ground-spinners.jpg',
  'KIDS SPECIAL': '/images/sparklers.jpg',
  'MEGA FANCY SPECIAL FOUNTAIN': '/images/fountains.jpg',
  'NIGHT FANCY SPECIAL FOUNTAIN': '/images/fountains.jpg',
  'ROCKETS': '/images/aerial-shots.jpg',
  'BOMBS': '/images/ground-spinners.jpg',
  'GARLANDS (WALA)': '/images/ground-spinners.jpg',
  'MULTIPLE MULTI COLOUR SHOT': '/images/aerial-shots.jpg',
  'SINGLE OUT PIPE': '/images/aerial-shots.jpg',
  'PAPER BOMB': '/images/ground-spinners.jpg',
  'SPECIAL FOUNTAIN': '/images/fountains.jpg',
  'SPECIAL GIFT BOX': '/images/gift-boxes.jpg',
  'COMBO PACKS': '/images/gift-boxes.jpg'
};

export const getCategoryFallbackImage = (category) => {
  return CATEGORY_FALLBACK_IMAGES[category?.toUpperCase()] || '/images/hero-fireworks.jpg';
};

export const getProductImage = (product) => {
  if (!product) return '/images/hero-fireworks.jpg';

  const rawUrl = (product.images && product.images[0]) || product.image || '';

  // Use custom or R2-hosted product images directly
  if (
    rawUrl &&
    !rawUrl.includes('unsplash.com') &&
    !rawUrl.includes('sriaaryacrackers.com') &&
    !rawUrl.includes('placeholder')
  ) {
    return rawUrl;
  }

  // If backend returned an old placeholder, check local catalog for an R2 image
  if (product.productNumber) {
    const localMatch = productsData.find(p => p.productNumber === product.productNumber);
    const localUrl = localMatch?.images?.[0];
    if (
      localUrl &&
      !localUrl.includes('unsplash.com') &&
      !localUrl.includes('sriaaryacrackers.com') &&
      !localUrl.includes('placeholder')
    ) {
      return localUrl;
    }
  }

  return getCategoryFallbackImage(product.category);
};

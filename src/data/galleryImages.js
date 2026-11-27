import { buildPhotoPath } from '../constants/photoPaths';

const HOME_GALLERY_PREVIEW_IMAGE_COUNT = 4;

export const PORTFOLIO_GALLERY_IMAGES = [
  { imageSource: buildPhotoPath('Gallery/gallery1.webp'), alternativeText: 'Long sleek blonde balayage with soft face-framing highlights' },
  { imageSource: buildPhotoPath('Gallery/gallery2.webp'), alternativeText: 'Elegant textured low chignon updo on honey blonde hair' },
  { imageSource: buildPhotoPath('Gallery/gallery3.webp'), alternativeText: 'Platinum blonde with pastel pink tones styled in long half-up curls' },
  { imageSource: buildPhotoPath('Gallery/gallery4.webp'), alternativeText: 'Golden blonde half-up hairstyle with long voluminous curls' },
  { imageSource: buildPhotoPath('Gallery/gallery5.webp'), alternativeText: 'Vivid red and burgundy hair colour with soft waves' },
  { imageSource: buildPhotoPath('Gallery/gallery6.webp'), alternativeText: 'Bright icy blonde balayage with loose beach waves' },
  { imageSource: buildPhotoPath('Gallery/gallery7.webp'), alternativeText: 'Shoulder-length blonde highlights on a sleek straight cut' },
  { imageSource: buildPhotoPath('Gallery/gallery8.webp'), alternativeText: 'Brunette hair with a copper red peekaboo colour underneath' },
];

export const HOME_GALLERY_PREVIEW_IMAGES = PORTFOLIO_GALLERY_IMAGES.slice(0, HOME_GALLERY_PREVIEW_IMAGE_COUNT);

export const BRIDAL_PORTFOLIO_GALLERY_IMAGES = [
  { imageSource: buildPhotoPath('Gallery/Bridal/Grid/bridal1.webp'), alternativeText: 'Bridal updo of rolled brunette hair accented with small white flowers' },
  { imageSource: buildPhotoPath('Gallery/Bridal/Grid/bridal2.webp'), alternativeText: 'Flower girl half-up hairstyle with twisted sections and loose curls' },
  { imageSource: buildPhotoPath('Gallery/Bridal/Grid/bridal3.webp'), alternativeText: 'Half-up bridal curls with twisted crown and pearl hair pins' },
  { imageSource: buildPhotoPath('Gallery/Bridal/Grid/bridal4.webp'), alternativeText: 'Soft textured bridesmaid updo with face-framing tendrils' },
  { imageSource: buildPhotoPath('Gallery/Bridal/Grid/bridal5.webp'), alternativeText: 'Braided low bun wedding updo on brown hair' },
  { imageSource: buildPhotoPath('Gallery/Bridal/Grid/bridal6.webp'), alternativeText: 'Dark brunette half-up bridal curls with pearl and leaf accessories' },
  { imageSource: buildPhotoPath('Gallery/Bridal/Grid/bridal7.webp'), alternativeText: 'Long textured fishtail-style braid with layered twists for a wedding' },
  { imageSource: buildPhotoPath('Gallery/Bridal/Grid/bridal8.webp'), alternativeText: 'Intricate braided crown updo for a wedding guest' },
];

export const BRIDAL_SLIDER_IMAGE_SOURCES = [
  buildPhotoPath('Gallery/Bridal/bridal1.webp'),
  buildPhotoPath('Gallery/Bridal/bridal2.webp'),
  buildPhotoPath('Gallery/Bridal/bridal3.webp'),
];

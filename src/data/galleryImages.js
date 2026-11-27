import { buildPhotoPath } from '../constants/photoPaths';

const PORTFOLIO_IMAGE_COUNT = 8;
const BRIDAL_PORTFOLIO_IMAGE_COUNT = 8;
const HOME_GALLERY_PREVIEW_IMAGE_COUNT = 4;

function buildNumberedImageList(imageCount, buildImagePathForNumber, alternativeText) {
  return Array.from({ length: imageCount }, (_unused, imageIndex) => ({
    imageSource: buildImagePathForNumber(imageIndex + 1),
    alternativeText,
  }));
}

export const PORTFOLIO_GALLERY_IMAGES = buildNumberedImageList(
  PORTFOLIO_IMAGE_COUNT,
  (imageNumber) => buildPhotoPath(`Gallery/gallery${imageNumber}.png`),
  'Gallery Image',
);

export const HOME_GALLERY_PREVIEW_IMAGES = PORTFOLIO_GALLERY_IMAGES.slice(0, HOME_GALLERY_PREVIEW_IMAGE_COUNT);

export const BRIDAL_PORTFOLIO_GALLERY_IMAGES = buildNumberedImageList(
  BRIDAL_PORTFOLIO_IMAGE_COUNT,
  (imageNumber) => buildPhotoPath(`Gallery/Bridal/Grid/bridal${imageNumber}.jpg`),
  'Bridal Style',
);

export const BRIDAL_SLIDER_IMAGE_SOURCES = [
  buildPhotoPath('Gallery/Bridal/bridal1.jpeg'),
  buildPhotoPath('Gallery/Bridal/bridal2.jpeg'),
  buildPhotoPath('Gallery/Bridal/bridal3.jpeg'),
];

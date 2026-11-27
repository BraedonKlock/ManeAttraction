const PHOTO_DIRECTORY_PATH = `${import.meta.env.BASE_URL}Photos`;

export function buildPhotoPath(relativePhotoPath) {
  return `${PHOTO_DIRECTORY_PATH}/${relativePhotoPath}`;
}

export const BRAND_LOGO_PHOTO_PATH = buildPhotoPath('logoT.webp');

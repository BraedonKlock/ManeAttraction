import { WEBSITE_ORIGIN } from '../constants/businessInformation';
import { SITE_PAGE_PATHS } from '../constants/sitePages';

export function buildAbsoluteUrl(rootRelativePath) {
  return `${WEBSITE_ORIGIN}${rootRelativePath}`;
}

export function buildAbsolutePageUrl(pageName) {
  return buildAbsoluteUrl(SITE_PAGE_PATHS[pageName]);
}

export const SOCIAL_SHARE_IMAGE = {
  imageUrl: buildAbsoluteUrl('/Photos/social-share.jpg'),
  imageWidth: 1200,
  imageHeight: 630,
  alternativeText: 'Inside the Mane Attraction Hair Design studio in Smiths Falls, Ontario',
};

export const BRAND_LOGO_ABSOLUTE_URL = buildAbsoluteUrl('/Photos/logoT.png');

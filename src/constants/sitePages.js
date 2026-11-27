export const SITE_PAGES = Object.freeze({
  HOME: 'Home',
  ABOUT: 'About',
  SERVICES: 'Services',
  BRIDAL: 'Bridal',
  GALLERY: 'Gallery',
  CONTACT: 'Contact',
});

export const SITE_PAGE_PATHS = Object.freeze({
  [SITE_PAGES.HOME]: '/',
  [SITE_PAGES.ABOUT]: '/about/',
  [SITE_PAGES.SERVICES]: '/services/',
  [SITE_PAGES.BRIDAL]: '/bridal/',
  [SITE_PAGES.GALLERY]: '/gallery/',
  [SITE_PAGES.CONTACT]: '/contact/',
});

export const NAVIGATION_MENU_PAGES = [
  SITE_PAGES.HOME,
  SITE_PAGES.ABOUT,
  SITE_PAGES.SERVICES,
  SITE_PAGES.BRIDAL,
  SITE_PAGES.GALLERY,
  SITE_PAGES.CONTACT,
];

export const DEFAULT_SITE_PAGE = SITE_PAGES.HOME;

function normalizePathWithTrailingSlash(pathname) {
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

export function findSitePageByPath(pathname) {
  const normalizedPathname = normalizePathWithTrailingSlash(pathname.toLowerCase());
  const matchingPageEntry = Object.entries(SITE_PAGE_PATHS).find(
    ([, pagePath]) => pagePath === normalizedPathname,
  );

  return matchingPageEntry ? matchingPageEntry[0] : null;
}

export function resolveSitePageFromPath(pathname) {
  return findSitePageByPath(pathname) ?? DEFAULT_SITE_PAGE;
}

export const SITE_PAGES = Object.freeze({
  HOME: 'Home',
  ABOUT: 'About',
  SERVICES: 'Services',
  BRIDAL: 'Bridal',
  GALLERY: 'Gallery',
  CONTACT: 'Contact',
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

export function isKnownSitePage(pageName) {
  return Object.values(SITE_PAGES).includes(pageName);
}

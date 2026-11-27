import { SITE_PAGES } from '../constants/sitePages';
import AboutPage from './AboutPage';
import BridalPage from './BridalPage';
import ContactPage from './ContactPage';
import GalleryPage from './GalleryPage';
import HomePage from './HomePage';
import ServicesPage from './ServicesPage';

export const SITE_PAGE_COMPONENTS = {
  [SITE_PAGES.HOME]: HomePage,
  [SITE_PAGES.ABOUT]: AboutPage,
  [SITE_PAGES.SERVICES]: ServicesPage,
  [SITE_PAGES.BRIDAL]: BridalPage,
  [SITE_PAGES.GALLERY]: GalleryPage,
  [SITE_PAGES.CONTACT]: ContactPage,
};

export const PAGES_WITHOUT_SITE_FOOTER = new Set([SITE_PAGES.CONTACT]);

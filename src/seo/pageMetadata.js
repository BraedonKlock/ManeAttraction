import { SITE_PAGES } from '../constants/sitePages';

export const PAGE_METADATA = {
  [SITE_PAGES.HOME]: {
    documentTitle: 'Mane Attraction Hair Design | Hair Salon in Smiths Falls, ON',
    metaDescription:
      'Mane Attraction Hair Design is a hair salon in Smiths Falls, Ontario offering haircuts, balayage, colour, DevaCurl curly cuts, treatments and bridal styling.',
  },
  [SITE_PAGES.ABOUT]: {
    documentTitle: 'About Kendra | Hairstylist in Smiths Falls | Mane Attraction Hair Design',
    metaDescription:
      'Meet Kendra, a licensed hairstylist since 2016 in Smiths Falls, Ontario. Redken Academy trained and DevaCurl certified in colour, balayage and curly hair.',
  },
  [SITE_PAGES.SERVICES]: {
    documentTitle: 'Hair Services & Prices | Mane Attraction Hair Design, Smiths Falls',
    metaDescription:
      'Haircut, colour, balayage, foils, perm, waxing and treatment prices at Mane Attraction Hair Design in Smiths Falls, Ontario. Book your appointment online.',
  },
  [SITE_PAGES.BRIDAL]: {
    documentTitle: 'Bridal Hair Styling in Smiths Falls, ON | Mane Attraction Hair Design',
    metaDescription:
      'Bridal hair styling in Smiths Falls, Ontario: wedding updos, bridal party styling, trial sessions and hair and makeup packages by Mane Attraction Hair Design.',
  },
  [SITE_PAGES.GALLERY]: {
    documentTitle: 'Hair Gallery | Balayage, Colour & Bridal Styles | Mane Attraction',
    metaDescription:
      'Browse balayage, blonding, vivid colour, haircuts and bridal styles created by Mane Attraction Hair Design in Smiths Falls, Ontario.',
  },
  [SITE_PAGES.CONTACT]: {
    documentTitle: 'Contact & Hours | Mane Attraction Hair Design, Smiths Falls, ON',
    metaDescription:
      'Visit Mane Attraction Hair Design at 10 Maple Avenue, Unit 2, Smiths Falls, ON. Call 613-326-1649, see business hours, and book your appointment online.',
  },
};

export const NOT_FOUND_PAGE_METADATA = {
  documentTitle: 'Page Not Found | Mane Attraction Hair Design',
  metaDescription: PAGE_METADATA[SITE_PAGES.HOME].metaDescription,
};

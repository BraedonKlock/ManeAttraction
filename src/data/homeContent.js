import { CrescentMoonIcon, DropletIcon, HeartIcon, ScissorsIcon } from '../components/icons/SiteIcons';
import { SITE_PAGES } from '../constants/sitePages';

export const HOME_SERVICE_HIGHLIGHTS = [
  {
    title: 'Cuts & Styling',
    description: 'Customized haircuts designed to fit your individual style and enhance your features',
    IconComponent: ScissorsIcon,
    destinationPage: SITE_PAGES.SERVICES,
    buttonLabel: 'View Services',
  },
  {
    title: 'Color Services',
    description: 'Expert color treatments including balayage, highlights, and full color transformations',
    IconComponent: DropletIcon,
    destinationPage: SITE_PAGES.SERVICES,
    buttonLabel: 'View Services',
  },
  {
    title: 'Bridal Styling',
    description: 'Make your special day unforgettable with elegant bridal hair styling',
    IconComponent: HeartIcon,
    destinationPage: SITE_PAGES.BRIDAL,
    buttonLabel: 'Learn More',
  },
  {
    title: 'Treatments',
    description: 'Restore and revitalize your hair with our professional treatment services',
    IconComponent: CrescentMoonIcon,
    destinationPage: SITE_PAGES.SERVICES,
    buttonLabel: 'View Services',
  },
];

export const HOME_STYLIST_CREDENTIALS = [
  'Redken Certified',
  'DevaCurl Specialist',
  'Balayage Expert',
  '10+ Years Experience',
];

import { CalendarIcon, HeartIcon, PeopleGroupIcon, StarIcon } from '../components/icons/SiteIcons';

export const BRIDAL_SERVICE_OFFERINGS = [
  {
    title: 'Bridal Styling',
    description: 'Complete bridal hair styling customized to your vision and dress style',
    priceLabel: '$100+',
    IconComponent: HeartIcon,
  },
  {
    title: 'Bridal Party',
    description: 'Styling for bridesmaids, mothers, and the entire wedding party',
    priceLabel: 'Custom Quote',
    IconComponent: PeopleGroupIcon,
  },
  {
    title: 'Trial Session',
    description: 'Pre-wedding trial to perfect your look before the big day',
    priceLabel: 'Recommended',
    IconComponent: CalendarIcon,
  },
  {
    title: 'Hair & Makeup',
    description: 'Complete beauty package for hair and makeup on your special day',
    priceLabel: '$130+',
    IconComponent: StarIcon,
  },
];

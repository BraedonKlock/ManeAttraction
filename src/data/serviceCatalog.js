import { CrescentMoonIcon, DropletIcon, HeartIcon, ScissorsIcon } from '../components/icons/SiteIcons';

export const SERVICE_CATALOG_CATEGORIES = [
  {
    categoryIdentifier: 'haircuts',
    categoryTitle: 'Haircuts & Styling',
    IconComponent: ScissorsIcon,
    serviceOfferings: [
      { serviceName: "Women's Haircut", serviceDescription: 'A customized haircut designed by your stylist to fit your individual style and preferences.', servicePrice: '$55.00' },
      { serviceName: "Men's Haircut", serviceDescription: 'A customized haircut designed by your stylist to fit your individual style and preferences. This includes clipper cut, fade and finish.', servicePrice: '$36.00' },
      { serviceName: "Women's Wash & Blow-Dry", serviceDescription: 'Professional styling and finishing service using a blow dryer and professional styling brush.', servicePrice: '$45.00' },
      { serviceName: 'Deva Curl Specialty Haircut', serviceDescription: 'Specifically designed for extreme curl hair types.', servicePrice: '$60.00' },
      { serviceName: 'Special Occasions / Up-Dos', serviceDescription: 'An elegant style where the hair is pulled up, customized to your needs using top of the line service.', servicePrice: '$105.00' },
      { serviceName: 'Hair/Makeup Special Event', serviceDescription: 'Complete hair and makeup styling for your special occasion.', servicePrice: '$130.00' },
      { serviceName: 'Extension Installation', serviceDescription: 'Including tape in, integrated, micro weft or sew in.', servicePrice: '$130.00' },
      { serviceName: "Women's Styling with Hot Iron", serviceDescription: 'Professional styling and finishing service using a flat or curling iron.', servicePrice: '$40.00' },
    ],
  },
  {
    categoryIdentifier: 'color',
    categoryTitle: 'Hair Color & Other',
    IconComponent: DropletIcon,
    serviceOfferings: [
      { serviceName: 'Full Color Re-touch / Haircut Included', serviceDescription: 'Using a dye or tint to change the colour of your hair. Includes haircut and up to 4oz of colour. Additional $20 for every 2oz needed.', servicePrice: '$146.00' },
      { serviceName: 'Full Colour Retouch with Foils / Haircut Included', serviceDescription: 'All over permanent or semi permanent colour with foils. Includes haircut, toner and up to 4oz of colour.', servicePrice: '$190.00' },
      { serviceName: 'Full Head Foils / Haircut Included', serviceDescription: 'Creates bright blonde, platinum, or multiple colour style. Includes 30+ foils, haircut, toner, and up to 4oz of colour.', servicePrice: '$164.00' },
      { serviceName: 'Partial Foils / Haircut Included', serviceDescription: 'Creates dimension and natural grow out while adding brightness. Includes haircut, toner and up to 4oz of colour.', servicePrice: '$155.00' },
      { serviceName: 'Colour Correction / Haircut Included', serviceDescription: 'Corrective service to fix hair colour tone. Requires consultation for cost.', servicePrice: '$100.00/h' },
      { serviceName: 'Ombré/Balayage Technique / Haircut Included', serviceDescription: 'Specialized technique creating soft grow out and natural style. Includes haircut, toner, and up to 4oz of colour.', servicePrice: '$180.00' },
      { serviceName: 'Ombré, Balayage with Shadow Root / Haircut Included', serviceDescription: 'Same as above with added shadow root for enhanced depth.', servicePrice: '$200.00' },
      { serviceName: 'Root Touch Up / Haircut Included', serviceDescription: 'Touch up of the root with Demi or Permanent hair colour or lightener to match ends.', servicePrice: '$122.00' },
      { serviceName: 'Root Colour Touch Up with Foils / Haircut Included', serviceDescription: 'Demi or permanent root touchup with foils. Includes haircut, toner and up to 4oz of colour.', servicePrice: '$175.00' },
      { serviceName: 'Perm', serviceDescription: 'Classic perm service for beautiful waves and curls.', servicePrice: '$230.00' },
      { serviceName: 'Toner', serviceDescription: 'Gives a fresh enhanced look while adding shine. Recommended every 4-6 weeks.', servicePrice: '$70.00' },
    ],
  },
  {
    categoryIdentifier: 'waxing',
    categoryTitle: 'Waxing',
    IconComponent: CrescentMoonIcon,
    serviceOfferings: [
      { serviceName: 'Waxing - Full Face', serviceDescription: 'Waxing different parts of the face.', servicePrice: '$40.00' },
      { serviceName: 'Waxing - Eye Brow Shaping', serviceDescription: 'Shaping of the brows.', servicePrice: '$20.00' },
      { serviceName: 'Waxing - Lips', serviceDescription: 'Upper lip waxing service.', servicePrice: '$10.00' },
      { serviceName: 'Waxing - Chin', serviceDescription: 'Chin waxing service.', servicePrice: '$15.00' },
      { serviceName: 'Brow Tint', serviceDescription: 'Brow tint helps to fill the brow making it more pronounced and clean.', servicePrice: '$20.00' },
    ],
  },
  {
    categoryIdentifier: 'treatments',
    categoryTitle: 'Treatments',
    IconComponent: HeartIcon,
    serviceOfferings: [
      { serviceName: 'Olaplex Stand Alone Treatment', serviceDescription: 'Designed to reconnect hair bonds. Provides instant results leaving hair soft, shiny and healthy.', servicePrice: '$40.00' },
      { serviceName: 'Conditioning Treatment', serviceDescription: 'Formula designed to restore moisture in the hair. Client wears a cap under dryer for 10-20 minutes.', servicePrice: '$25.00' },
    ],
  },
];

export const DEFAULT_SERVICE_CATEGORY_IDENTIFIER = SERVICE_CATALOG_CATEGORIES[0].categoryIdentifier;

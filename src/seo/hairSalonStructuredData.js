import {
  BUSINESS_COUNTRY_CODE,
  BUSINESS_EMAIL_ADDRESS,
  BUSINESS_INTERNATIONAL_PHONE_NUMBER,
  BUSINESS_LOCALITY,
  BUSINESS_NAME,
  BUSINESS_POSTAL_CODE,
  BUSINESS_REGION_CODE,
  BUSINESS_STREET_ADDRESS,
  FACEBOOK_PROFILE_URL,
  INSTAGRAM_PROFILE_URL,
  ONLINE_BOOKING_URL,
  STYLIST_FULL_NAME,
  WEBSITE_ORIGIN,
} from '../constants/businessInformation';
import { SITE_PAGES } from '../constants/sitePages';
import { WEEKLY_BUSINESS_HOURS, isClosedAllDay } from '../data/businessHours';
import { SERVICE_CATALOG_CATEGORIES } from '../data/serviceCatalog';
import { buildAbsolutePageUrl, buildAbsoluteUrl, BRAND_LOGO_ABSOLUTE_URL, SOCIAL_SHARE_IMAGE } from './absoluteUrls';
import { PAGE_METADATA } from './pageMetadata';

const SCHEMA_ORG_CONTEXT = 'https://schema.org';
const PRICE_CURRENCY_CODE = 'CAD';
const HOURLY_PRICE_SUFFIX = '/h';
const HOUR_UNIT_CODE = 'HUR';
const BUSINESS_PRICE_RANGE = '$$';

function parseServicePrice(displayedPrice) {
  const isHourlyRate = displayedPrice.endsWith(HOURLY_PRICE_SUFFIX);
  const numericPriceAmount = displayedPrice.replace(HOURLY_PRICE_SUFFIX, '').replace(/[^0-9.]/g, '');

  return { numericPriceAmount, isHourlyRate };
}

function buildServiceOffer({ serviceName, serviceDescription, servicePrice }) {
  const { numericPriceAmount, isHourlyRate } = parseServicePrice(servicePrice);
  const priceSpecification = isHourlyRate
    ? {
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: numericPriceAmount,
          priceCurrency: PRICE_CURRENCY_CODE,
          unitCode: HOUR_UNIT_CODE,
        },
      }
    : {};

  return {
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: serviceName, description: serviceDescription },
    price: numericPriceAmount,
    priceCurrency: PRICE_CURRENCY_CODE,
    ...priceSpecification,
  };
}

function buildServiceOfferCatalog() {
  return {
    '@type': 'OfferCatalog',
    name: 'Hair Salon Services',
    url: buildAbsolutePageUrl(SITE_PAGES.SERVICES),
    itemListElement: SERVICE_CATALOG_CATEGORIES.map(({ categoryTitle, serviceOfferings }) => ({
      '@type': 'OfferCatalog',
      name: categoryTitle,
      itemListElement: serviceOfferings.map(buildServiceOffer),
    })),
  };
}

function buildOpeningHoursSpecification() {
  return WEEKLY_BUSINESS_HOURS.filter((dailyBusinessHours) => !isClosedAllDay(dailyBusinessHours)).map(
    ({ dayOfWeek, opensAt, closesAt }) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `${SCHEMA_ORG_CONTEXT}/${dayOfWeek}`,
      opens: opensAt,
      closes: closesAt,
    }),
  );
}

export function buildHairSalonStructuredData() {
  return {
    '@context': SCHEMA_ORG_CONTEXT,
    '@type': 'HairSalon',
    '@id': `${WEBSITE_ORIGIN}/#hairsalon`,
    name: BUSINESS_NAME,
    description: PAGE_METADATA[SITE_PAGES.HOME].metaDescription,
    url: buildAbsolutePageUrl(SITE_PAGES.HOME),
    logo: BRAND_LOGO_ABSOLUTE_URL,
    image: [SOCIAL_SHARE_IMAGE.imageUrl, buildAbsoluteUrl('/Photos/salon-interior.webp')],
    telephone: BUSINESS_INTERNATIONAL_PHONE_NUMBER,
    email: BUSINESS_EMAIL_ADDRESS,
    priceRange: BUSINESS_PRICE_RANGE,
    currenciesAccepted: PRICE_CURRENCY_CODE,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_STREET_ADDRESS,
      addressLocality: BUSINESS_LOCALITY,
      addressRegion: BUSINESS_REGION_CODE,
      postalCode: BUSINESS_POSTAL_CODE,
      addressCountry: BUSINESS_COUNTRY_CODE,
    },
    areaServed: { '@type': 'City', name: BUSINESS_LOCALITY },
    openingHoursSpecification: buildOpeningHoursSpecification(),
    sameAs: [FACEBOOK_PROFILE_URL, INSTAGRAM_PROFILE_URL],
    employee: { '@type': 'Person', name: STYLIST_FULL_NAME, jobTitle: 'Hairstylist' },
    potentialAction: {
      '@type': 'ReserveAction',
      target: { '@type': 'EntryPoint', urlTemplate: ONLINE_BOOKING_URL },
      name: 'Book an appointment',
    },
    hasOfferCatalog: buildServiceOfferCatalog(),
  };
}

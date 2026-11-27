import { useState } from 'react';
import BookingLinkButton from '../components/common/BookingLinkButton';
import CallToActionButtonGroup from '../components/common/CallToActionButtonGroup';
import CallToActionSection from '../components/common/CallToActionSection';
import PageHeroBanner from '../components/common/PageHeroBanner';
import PageNavigationButton from '../components/common/PageNavigationButton';
import { WHITE_BACKGROUND_STYLE } from '../components/common/sectionBackgroundStyles';
import { SERVICE_LIST_ITEM_ANIMATION_STAGGER_SECONDS } from '../constants/animationTimings';
import { buildPhotoPath } from '../constants/photoPaths';
import { SITE_PAGES } from '../constants/sitePages';
import { DEFAULT_SERVICE_CATEGORY_IDENTIFIER, SERVICE_CATALOG_CATEGORIES } from '../data/serviceCatalog';
import joinClassNames from '../utilities/joinClassNames';

const CATEGORY_HEADER_STYLE = { marginBottom: 'var(--spacing-md)' };
const CATEGORY_ICON_STYLE = { margin: '0 auto var(--spacing-sm)' };
const CATEGORY_TITLE_STYLE = { fontSize: '2rem' };

function ServiceCategoryTabs({ selectedCategoryIdentifier, onCategorySelected }) {
  return (
    <div className="service-tabs reveal" id="serviceTabs">
      {SERVICE_CATALOG_CATEGORIES.map(({ categoryIdentifier, categoryTitle }) => (
        <button
          key={categoryIdentifier}
          type="button"
          className={joinClassNames('service-tab', categoryIdentifier === selectedCategoryIdentifier && 'active')}
          onClick={() => onCategorySelected(categoryIdentifier)}
        >
          {categoryTitle}
        </button>
      ))}
    </div>
  );
}

function ServiceCategoryPriceList({ serviceCategory }) {
  const { categoryIdentifier, categoryTitle, IconComponent, serviceOfferings } = serviceCategory;

  return (
    <div className="service-list-container" id="serviceList">
      <div className="section-header" style={CATEGORY_HEADER_STYLE}>
        <div className="service-icon" style={CATEGORY_ICON_STYLE}>
          <IconComponent />
        </div>
        <h2 className="section-title" style={CATEGORY_TITLE_STYLE}>
          {categoryTitle}
        </h2>
      </div>

      {serviceOfferings.map(({ serviceName, serviceDescription, servicePrice }, serviceIndex) => (
        <div
          key={`${categoryIdentifier}-${serviceName}`}
          className="service-list-item"
          style={{ animationDelay: `${serviceIndex * SERVICE_LIST_ITEM_ANIMATION_STAGGER_SECONDS}s` }}
        >
          <div className="service-list-content">
            <h3 className="service-list-name">{serviceName}</h3>
            <p className="service-list-description">{serviceDescription}</p>
          </div>
          <span className="service-list-price">{servicePrice}</span>
        </div>
      ))}
    </div>
  );
}

export default function ServicesPage() {
  const [selectedCategoryIdentifier, setSelectedCategoryIdentifier] = useState(DEFAULT_SERVICE_CATEGORY_IDENTIFIER);
  const selectedServiceCategory = SERVICE_CATALOG_CATEGORIES.find(
    ({ categoryIdentifier }) => categoryIdentifier === selectedCategoryIdentifier,
  );

  return (
    <>
      <PageHeroBanner
        backgroundImageSource={buildPhotoPath('services.webp')}
        backgroundImageAlternativeText="Services Background"
        minimumHeight="50vh"
        heroLabel="What We Offer"
        heroTitle={
          <>
            Our <span>Services</span>
          </>
        }
        heroDescription="From cuts and color to treatments and styling, discover our full range of professional hair services"
      />

      <section className="section" style={WHITE_BACKGROUND_STYLE}>
        <div className="container">
          <ServiceCategoryTabs
            selectedCategoryIdentifier={selectedCategoryIdentifier}
            onCategorySelected={setSelectedCategoryIdentifier}
          />
          <ServiceCategoryPriceList serviceCategory={selectedServiceCategory} />
        </div>
      </section>

      <CallToActionSection
        sectionLabel="Ready to Book?"
        sectionTitle="Schedule Your Appointment"
        sectionSubtitle="Transform your look today. Book online or contact us for a consultation."
      >
        <CallToActionButtonGroup>
          <BookingLinkButton buttonLabel="Book Now" />
          <PageNavigationButton destinationPage={SITE_PAGES.CONTACT} buttonLabel="Contact Us" />
        </CallToActionButtonGroup>
      </CallToActionSection>
    </>
  );
}

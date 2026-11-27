import BookingLinkButton from '../components/common/BookingLinkButton';
import BridalImageSlider from '../components/common/BridalImageSlider';
import CallToActionButtonGroup from '../components/common/CallToActionButtonGroup';
import CallToActionSection from '../components/common/CallToActionSection';
import FramedPortraitImage from '../components/common/FramedPortraitImage';
import GalleryGrid from '../components/common/GalleryGrid';
import PageNavigationButton from '../components/common/PageNavigationButton';
import SectionHeader from '../components/common/SectionHeader';
import { WHITE_BACKGROUND_STYLE } from '../components/common/sectionBackgroundStyles';
import { BUSINESS_EMAIL_ADDRESS, BUSINESS_PHONE_NUMBER } from '../constants/businessInformation';
import { buildPhotoPath } from '../constants/photoPaths';
import { SITE_PAGES } from '../constants/sitePages';
import { BRIDAL_SERVICE_OFFERINGS } from '../data/bridalContent';
import { BRIDAL_PORTFOLIO_GALLERY_IMAGES, BRIDAL_SLIDER_IMAGE_SOURCES } from '../data/galleryImages';

const BRIDAL_HERO_STYLE = { minHeight: '80vh' };
const SERVICE_OFFERINGS_GRID_STYLE = { maxWidth: '1000px' };
const SMALL_BOTTOM_SPACING_STYLE = { marginBottom: 'var(--spacing-sm)' };
const EXTRA_SMALL_BOTTOM_SPACING_STYLE = { marginBottom: 'var(--spacing-xs)' };
const CONTACT_DETAILS_STYLE = {
  fontFamily: 'var(--font-display)',
  fontSize: '1.5rem',
  marginBottom: 'var(--spacing-md)',
};

function buildFadeInUpEntranceStyle(animationDelaySeconds) {
  const animationDelayDeclaration = animationDelaySeconds > 0 ? ` ${animationDelaySeconds}s` : '';
  return { opacity: 0, animation: `fadeInUp 0.8s ease${animationDelayDeclaration} forwards` };
}

function BridalHeroSection() {
  return (
    <section className="bridal-hero" style={BRIDAL_HERO_STYLE}>
      <BridalImageSlider slideImageSources={BRIDAL_SLIDER_IMAGE_SOURCES} slideAlternativeText="Bridal Hair Styling" />
      <div className="bridal-overlay" />

      <div className="bridal-content">
        <span className="hero-label" style={buildFadeInUpEntranceStyle(0)}>
          Your Perfect Day
        </span>
        <h1 className="bridal-title" style={buildFadeInUpEntranceStyle(0.2)}>
          Bridal Services
        </h1>
        <p className="bridal-text" style={buildFadeInUpEntranceStyle(0.4)}>
          Creating timeless beauty for your most memorable day
        </p>
      </div>
    </section>
  );
}

function BridalPhilosophySection() {
  return (
    <section className="section" style={WHITE_BACKGROUND_STYLE}>
      <div className="about-section">
        <div className="about-content reveal-left">
          <span className="about-label">Bridal Excellence</span>
          <h2 className="about-title">Your Vision, Perfectly Styled</h2>
          <p className="about-text">
            You&apos;ve imagined this day a thousand times — and I am here to make sure every detail feels just right.
          </p>
          <p className="about-text">
            I understand how much care, emotion, and planning goes into a wedding, and I bring that same level of
            dedication to every bridal appointment. My goal is simple: to make sure the bride&apos;s hair is absolutely
            perfect — styled to last, flawless in photos, and true to her vision.
          </p>
          <p className="about-text">
            From elegant updos to soft, romantic waves, I work closely with each bride to ensure the hairstyle enhances
            her features, complements the dress, and reflects her personality.
          </p>
        </div>

        <FramedPortraitImage
          imageSource={buildPhotoPath('kendra-full-length.webp')}
          alternativeText="Kendra Roney, bridal hairstylist"
          revealDirectionClassName="reveal-right"
        />
      </div>
    </section>
  );
}

function BridalServiceOfferingsSection() {
  return (
    <section className="section">
      <SectionHeader sectionLabel="Bridal Services" sectionTitle="What We Offer" />

      <div className="services-grid stagger-children" style={SERVICE_OFFERINGS_GRID_STYLE}>
        {BRIDAL_SERVICE_OFFERINGS.map(({ title, description, priceLabel, IconComponent }) => (
          <div key={title} className="service-card">
            <div className="service-icon">
              <IconComponent />
            </div>
            <h3 className="service-title">{title}</h3>
            <p className="service-description">{description}</p>
            <span className="service-price">{priceLabel}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function BridalPortfolioSection() {
  return (
    <section className="section" style={WHITE_BACKGROUND_STYLE}>
      <SectionHeader
        sectionLabel="Our Portfolio"
        sectionTitle="Bridal Gallery"
        sectionSubtitle="Browse through our beautiful bridal transformations"
      />
      <GalleryGrid galleryImages={BRIDAL_PORTFOLIO_GALLERY_IMAGES} isLightboxEnabled />
    </section>
  );
}

export default function BridalPage() {
  return (
    <>
      <BridalHeroSection />
      <BridalPhilosophySection />
      <BridalServiceOfferingsSection />
      <BridalPortfolioSection />
      <CallToActionSection
        sectionLabel="Ready to Book?"
        sectionTitle="Let's Plan Your Perfect Day"
        sectionSubtitle="For more information or to book your bridal consultation, please reach out:"
        subtitleStyle={SMALL_BOTTOM_SPACING_STYLE}
      >
        <div style={CONTACT_DETAILS_STYLE}>
          <p style={EXTRA_SMALL_BOTTOM_SPACING_STYLE}>
            <strong>{BUSINESS_PHONE_NUMBER}</strong>
          </p>
          <p>{BUSINESS_EMAIL_ADDRESS}</p>
        </div>
        <CallToActionButtonGroup>
          <BookingLinkButton buttonLabel="Book Consultation" />
          <PageNavigationButton destinationPage={SITE_PAGES.CONTACT} buttonLabel="Contact Us" />
        </CallToActionButtonGroup>
      </CallToActionSection>
    </>
  );
}

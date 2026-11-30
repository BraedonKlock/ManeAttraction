import { useRef } from 'react';
import BookingLinkButton from '../components/common/BookingLinkButton';
import BridalImageSlider from '../components/common/BridalImageSlider';
import CallToActionButtonGroup from '../components/common/CallToActionButtonGroup';
import CallToActionSection from '../components/common/CallToActionSection';
import FeatureChecklist from '../components/common/FeatureChecklist';
import FramedPortraitImage from '../components/common/FramedPortraitImage';
import GalleryGrid from '../components/common/GalleryGrid';
import { NAVIGATION_BUTTON_VARIANTS } from '../components/common/navigationButtonVariants';
import PageNavigationButton from '../components/common/PageNavigationButton';
import SectionHeader from '../components/common/SectionHeader';
import { WHITE_BACKGROUND_STYLE } from '../components/common/sectionBackgroundStyles';
import { buildPhotoPath } from '../constants/photoPaths';
import { SITE_PAGES } from '../constants/sitePages';
import { BRIDAL_SLIDER_IMAGE_SOURCES, HOME_GALLERY_PREVIEW_IMAGES } from '../data/galleryImages';
import { HOME_SERVICE_HIGHLIGHTS, HOME_STYLIST_CREDENTIALS } from '../data/homeContent';
import useDyeBrushCanvas from '../hooks/useDyeBrushCanvas';

const PUSH_TO_CARD_BOTTOM_STYLE = { marginTop: 'auto' };
const MEDIUM_TOP_SPACING_STYLE = { marginTop: 'var(--spacing-md)' };
const LARGE_TOP_SPACING_STYLE = { marginTop: 'var(--spacing-lg)' };
const GALLERY_PREVIEW_GRID_STYLE = { maxWidth: '1000px' };

function HomeHeroSection() {
  return (
    <section className="hero">
      <div className="hero-background">
        <img src={buildPhotoPath('salon-interior.webp')} alt="Inside the Mane Attraction Hair Design salon" />
        <div className="hero-overlay" />
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-label">Welcome to</span>
          <h1 className="hero-title">
            Mane Attraction
            <br />
            <span>Hair Design</span>
          </h1>
          <p className="hero-description">
            Where beauty meets artistry. I&apos;m Kendra, a passionate stylist specializing in color, cuts, and styles
            that bring out your natural beauty.
          </p>
          <div className="hero-buttons">
            <BookingLinkButton buttonLabel="Book Appointment" />
            <PageNavigationButton destinationPage={SITE_PAGES.ABOUT} buttonLabel="Meet Kendra" />
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-image-decoration" />
          <div className="hero-image-wrapper">
            <img src={buildPhotoPath('kendra-salon-portrait-hero.webp')} alt="Kendra - Professional Hair Stylist" />
          </div>
          <div className="hero-image-decoration" />
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-line" />
      </div>
    </section>
  );
}

function ServicesPreviewSection() {
  const servicesSectionElementRef = useRef(null);
  const dyeCanvasElementRef = useRef(null);

  useDyeBrushCanvas(servicesSectionElementRef, dyeCanvasElementRef);

  return (
    <section ref={servicesSectionElementRef} id="services-section" className="section dye-section">
      <canvas ref={dyeCanvasElementRef} className="dye-canvas" />
      <SectionHeader
        sectionLabel="What We Offer"
        sectionTitle="Our Services"
        sectionSubtitle="From everyday transformations to special occasions, we bring your hair goals to life"
      />

      <div className="services-grid stagger-children">
        {HOME_SERVICE_HIGHLIGHTS.map(({ title, description, IconComponent, destinationPage, buttonLabel }) => (
          <div key={title} className="service-card">
            <div className="service-icon">
              <IconComponent />
            </div>
            <h3 className="service-title">{title}</h3>
            <p className="service-description">{description}</p>
            <PageNavigationButton
              destinationPage={destinationPage}
              buttonLabel={buttonLabel}
              buttonStyle={PUSH_TO_CARD_BOTTOM_STYLE}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function StylistIntroductionSection() {
  return (
    <section className="section">
      <div className="about-section">
        <FramedPortraitImage
          imageSource={buildPhotoPath('kendra-brick-wall.webp')}
          alternativeText="Kendra Roney"
          revealDirectionClassName="reveal-left"
        />

        <div className="about-content reveal-right">
          <span className="about-label">Meet Your Stylist</span>
          <h2 className="about-title">Hi, I&apos;m Kendra</h2>
          <p className="about-text">
            With a deep passion for hairdressing that began in 2013, I&apos;ve dedicated myself to the art of making
            people feel confident and beautiful. As a licensed hairstylist since 2016, I combine technical expertise
            with creative vision.
          </p>
          <p className="about-text">
            I&apos;ve trained at the Redken Academy in Toronto, expanding my knowledge in color theory, advanced cutting
            techniques, and freehand balayage. I&apos;m also DevaCurl certified, specializing in textured and natural
            curls.
          </p>

          <FeatureChecklist featureLabels={HOME_STYLIST_CREDENTIALS} />

          <PageNavigationButton
            destinationPage={SITE_PAGES.ABOUT}
            buttonLabel="More About Me"
            buttonVariant={NAVIGATION_BUTTON_VARIANTS.PRIMARY}
            buttonStyle={MEDIUM_TOP_SPACING_STYLE}
          />
        </div>
      </div>
    </section>
  );
}

function BridalPreviewSection() {
  return (
    <section className="bridal-hero">
      <BridalImageSlider slideImageSources={BRIDAL_SLIDER_IMAGE_SOURCES} slideAlternativeText="Bridal Styling" />
      <div className="bridal-overlay" />

      <div className="bridal-content reveal">
        <h2 className="bridal-title">Bridal Services</h2>
        <p className="bridal-text">
          Your wedding day is one of the most important days of your life. With over a decade of experience in bridal
          hairstyling, I&apos;ll ensure you feel confident, radiant, and unforgettable.
        </p>
        <PageNavigationButton
          destinationPage={SITE_PAGES.BRIDAL}
          buttonLabel="Explore Bridal"
          buttonVariant={NAVIGATION_BUTTON_VARIANTS.PRIMARY}
        />
      </div>
    </section>
  );
}

function GalleryPreviewSection() {
  return (
    <section className="section" style={WHITE_BACKGROUND_STYLE}>
      <SectionHeader
        sectionLabel="Our Work"
        sectionTitle="Gallery"
        sectionSubtitle="Browse through our portfolio of beautiful transformations"
      />

      <GalleryGrid galleryImages={HOME_GALLERY_PREVIEW_IMAGES} gridStyle={GALLERY_PREVIEW_GRID_STYLE} />

      <div className="text-center reveal" style={LARGE_TOP_SPACING_STYLE}>
        <PageNavigationButton
          destinationPage={SITE_PAGES.GALLERY}
          buttonLabel="View Full Gallery"
          buttonVariant={NAVIGATION_BUTTON_VARIANTS.PRIMARY}
        />
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <ServicesPreviewSection />
      <StylistIntroductionSection />
      <BridalPreviewSection />
      <GalleryPreviewSection />
      <CallToActionSection
        sectionLabel="Ready to Transform?"
        sectionTitle="Book Your Appointment Today"
        sectionSubtitle="Let's create something beautiful together. Book your appointment online or get in touch."
      >
        <CallToActionButtonGroup>
          <BookingLinkButton buttonLabel="Book Now" />
          <PageNavigationButton destinationPage={SITE_PAGES.CONTACT} buttonLabel="Contact Us" />
        </CallToActionButtonGroup>
      </CallToActionSection>
    </>
  );
}

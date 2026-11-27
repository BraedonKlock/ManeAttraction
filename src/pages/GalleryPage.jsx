import BookingLinkButton from '../components/common/BookingLinkButton';
import CallToActionButtonGroup from '../components/common/CallToActionButtonGroup';
import CallToActionSection from '../components/common/CallToActionSection';
import GalleryGrid from '../components/common/GalleryGrid';
import PageHeroBanner from '../components/common/PageHeroBanner';
import PageNavigationButton from '../components/common/PageNavigationButton';
import SocialMediaLinks from '../components/common/SocialMediaLinks';
import { WHITE_BACKGROUND_STYLE } from '../components/common/sectionBackgroundStyles';
import { buildPhotoPath } from '../constants/photoPaths';
import { SITE_PAGES } from '../constants/sitePages';
import { PORTFOLIO_GALLERY_IMAGES } from '../data/galleryImages';

const LARGE_BOTTOM_SPACING_STYLE = { marginBottom: 'var(--spacing-lg)' };
const ENLARGED_SOCIAL_LINKS_CONTAINER_STYLE = { justifyContent: 'center', gap: 'var(--spacing-md)' };
const ENLARGED_SOCIAL_LINK_STYLE = { width: '80px', height: '80px' };
const ENLARGED_SOCIAL_ICON_SIZE = 40;

export default function GalleryPage() {
  return (
    <>
      <PageHeroBanner
        backgroundImageSource={buildPhotoPath('kendra-styling-client.webp')}
        backgroundImageAlternativeText="Kendra styling a client's hair in the salon"
        minimumHeight="50vh"
        heroLabel="Our Work"
        heroTitle={<span>Gallery</span>}
        heroDescription="Browse through our portfolio of beautiful hair transformations"
      />

      <section className="section" style={WHITE_BACKGROUND_STYLE}>
        <GalleryGrid galleryImages={PORTFOLIO_GALLERY_IMAGES} isLightboxEnabled />
      </section>

      <CallToActionSection
        sectionLabel="Follow Our Work"
        sectionTitle="See More on Social"
        sectionSubtitle="Follow us on social media for the latest styles, tips, and transformations"
        subtitleStyle={LARGE_BOTTOM_SPACING_STYLE}
        sectionBackgroundStyle={null}
      >
        <SocialMediaLinks
          containerStyle={ENLARGED_SOCIAL_LINKS_CONTAINER_STYLE}
          linkStyle={ENLARGED_SOCIAL_LINK_STYLE}
          iconSize={ENLARGED_SOCIAL_ICON_SIZE}
        />
      </CallToActionSection>

      <CallToActionSection sectionLabel="Love What You See?" sectionTitle="Let's Create Your Look">
        <CallToActionButtonGroup>
          <BookingLinkButton buttonLabel="Book Appointment" />
          <PageNavigationButton destinationPage={SITE_PAGES.CONTACT} buttonLabel="Contact Us" />
        </CallToActionButtonGroup>
      </CallToActionSection>
    </>
  );
}

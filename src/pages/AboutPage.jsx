import BookingLinkButton from '../components/common/BookingLinkButton';
import CallToActionButtonGroup from '../components/common/CallToActionButtonGroup';
import CallToActionSection from '../components/common/CallToActionSection';
import FeatureChecklist from '../components/common/FeatureChecklist';
import FramedPortraitImage from '../components/common/FramedPortraitImage';
import PageHeroBanner from '../components/common/PageHeroBanner';
import PageNavigationButton from '../components/common/PageNavigationButton';
import {
  ROSE_TO_CREAM_GRADIENT_BACKGROUND_STYLE,
  WHITE_BACKGROUND_STYLE,
} from '../components/common/sectionBackgroundStyles';
import { buildPhotoPath } from '../constants/photoPaths';
import { SITE_PAGES } from '../constants/sitePages';
import { REDKEN_TRAINING_SUBJECTS, STYLIST_CAREER_STATISTICS } from '../data/aboutContent';

const MEDIUM_TOP_SPACING_STYLE = { marginTop: 'var(--spacing-md)' };
const LARGE_TOP_SPACING_STYLE = { marginTop: 'var(--spacing-lg)' };
const COMMITMENT_STATEMENT_STYLE = {
  maxWidth: '700px',
  margin: 'var(--spacing-md) auto',
  fontSize: '1.2rem',
  lineHeight: 1.8,
  color: 'var(--color-gray)',
};
const STATISTICS_GRID_STYLE = { marginTop: 'var(--spacing-lg)', maxWidth: '800px' };
const STATISTIC_VALUE_STYLE = { fontSize: '2.5rem', color: 'var(--color-rose)' };

const HERO_IMAGE_FOCAL_POINT = { desktop: 'center 28%', mobile: '40% center' };

function StylistJourneySection() {
  return (
    <section className="section" style={WHITE_BACKGROUND_STYLE}>
      <div className="about-section">
        <FramedPortraitImage
          imageSource={buildPhotoPath('kendra-brick-wall.webp')}
          alternativeText="Kendra Roney - Professional Hair Stylist"
          revealDirectionClassName="reveal-left"
        />

        <div className="about-content reveal-right">
          <span className="about-label">The Journey</span>
          <h2 className="about-title">A Passion for Hair</h2>
          <p className="about-text">
            Kendra began her hairdressing journey in 2013, completing a three-year apprenticeship that combined
            hands-on salon experience with classroom training. She has been a licensed hairstylist since 2016.
          </p>
          <p className="about-text">
            With a deep love for the craft and a commitment to making others feel their best, Kendra brings skill,
            creativity, and care to every appointment.
          </p>
        </div>
      </div>
    </section>
  );
}

function ContinuedLearningSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-label">Professional Development</span>
          <h2 className="section-title">Continued Learning</h2>
        </div>

        <div className="about-section" style={LARGE_TOP_SPACING_STYLE}>
          <div className="about-content reveal-left">
            <p className="about-text">
              Passionate about continued growth, Kendra trained at the <strong>Redken Academy in Toronto</strong>,
              where she expanded her knowledge in:
            </p>

            <FeatureChecklist featureLabels={REDKEN_TRAINING_SUBJECTS} checklistStyle={MEDIUM_TOP_SPACING_STYLE} />

            <p className="about-text" style={MEDIUM_TOP_SPACING_STYLE}>
              She is also <strong>certified in curly hair through DevaCurl</strong>, allowing her to specialize in
              textured and natural curls.
            </p>

            <p className="about-text">
              In addition to hairstyling, Kendra is currently working toward her makeup certification, further
              expanding her ability to offer complete, personalized beauty services.
            </p>
          </div>

          <FramedPortraitImage
            imageSource={buildPhotoPath('kendra-black-and-white.webp')}
            alternativeText="Kendra Roney, hairstylist and owner of Mane Attraction Hair Design"
            revealDirectionClassName="reveal-right"
          />
        </div>
      </div>
    </section>
  );
}

function CommitmentToExcellenceSection() {
  return (
    <section className="section" style={ROSE_TO_CREAM_GRADIENT_BACKGROUND_STYLE}>
      <div className="container text-center">
        <div className="reveal">
          <span className="section-label">My Promise</span>
          <h2 className="section-title">Commitment to Excellence</h2>
          <p style={COMMITMENT_STATEMENT_STYLE}>
            With a deep love for the craft and a commitment to making others feel their best, Kendra brings skill,
            creativity, and care to every appointment. Whether you&apos;re looking for a subtle change or a complete
            transformation, you&apos;re in expert hands.
          </p>
        </div>

        <div className="services-grid" style={STATISTICS_GRID_STYLE}>
          {STYLIST_CAREER_STATISTICS.map(({ statisticValue, statisticLabel, IconComponent }) => (
            <div key={statisticLabel} className="service-card reveal">
              <div className="service-icon">
                <IconComponent />
              </div>
              <h3 className="service-title" style={STATISTIC_VALUE_STYLE}>
                {statisticValue}
              </h3>
              <p className="service-description">{statisticLabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeroBanner
        backgroundImageSource={buildPhotoPath('kendra-outdoor-portrait.webp')}
        backgroundImageAlternativeText="Kendra Roney smiling outdoors"
        backgroundImageFocalPoint={HERO_IMAGE_FOCAL_POINT}
        minimumHeight="60vh"
        heroLabel="Get to Know"
        heroTitle={
          <>
            About <span>Kendra</span>
          </>
        }
      />
      <StylistJourneySection />
      <ContinuedLearningSection />
      <CommitmentToExcellenceSection />
      <CallToActionSection
        sectionLabel="Ready to Get Started?"
        sectionTitle="Let's Create Something Beautiful"
        sectionBackgroundStyle={WHITE_BACKGROUND_STYLE}
      >
        <CallToActionButtonGroup>
          <BookingLinkButton buttonLabel="Book Appointment" />
          <PageNavigationButton destinationPage={SITE_PAGES.SERVICES} buttonLabel="View Services" />
        </CallToActionButtonGroup>
      </CallToActionSection>
    </>
  );
}

import BookingLinkButton from '../components/common/BookingLinkButton';
import CallToActionSection from '../components/common/CallToActionSection';
import PageHeroBanner from '../components/common/PageHeroBanner';
import SocialMediaLinks from '../components/common/SocialMediaLinks';
import {
  ClockIcon,
  EnvelopeIcon,
  FacebookOutlineIcon,
  MapPinIcon,
  PhoneIcon,
} from '../components/icons/SiteIcons';
import {
  BUSINESS_CITY_AND_PROVINCE,
  BUSINESS_EMAIL_ADDRESS,
  BUSINESS_PHONE_NUMBER,
  BUSINESS_STREET_ADDRESS,
  COPYRIGHT_NOTICE,
  GOOGLE_MAPS_EMBED_URL,
} from '../constants/businessInformation';
import { buildPhotoPath } from '../constants/photoPaths';
import { WEEKLY_BUSINESS_HOURS, formatOpeningHoursForDisplay, isClosedAllDay } from '../data/businessHours';
import joinClassNames from '../utilities/joinClassNames';

const CONTACT_INFO_ICON_SIZE = 24;
const PHONE_LINK_STYLE = { color: 'var(--color-rose)', fontWeight: 600 };
const EMAIL_LINK_STYLE = { color: 'var(--color-rose)' };
const BORDERLESS_INFO_ITEM_STYLE = { borderBottom: 'none' };
const SOCIAL_LINKS_TOP_SPACING_STYLE = { marginTop: 'var(--spacing-xs)' };
const PAGE_FOOTER_BAR_STYLE = {
  background: 'var(--color-cream-light)',
  textAlign: 'center',
  padding: 'var(--spacing-md)',
  borderTop: '1px solid var(--color-rose-light)',
};
const PAGE_FOOTER_TEXT_STYLE = { color: 'var(--color-gray)', fontSize: '0.9rem' };

const HERO_IMAGE_FOCAL_POINT = { desktop: 'center 22%', mobile: '78% center' };

function ContactInformationItem({ IconComponent, itemHeading, itemStyle, children }) {
  return (
    <div className="contact-info-item" style={itemStyle}>
      <div className="contact-info-icon">
        <IconComponent iconSize={CONTACT_INFO_ICON_SIZE} />
      </div>
      <div className="contact-info-content">
        <h4>{itemHeading}</h4>
        {children}
      </div>
    </div>
  );
}

function BusinessHoursTable() {
  return (
    <div className="hours-grid">
      {WEEKLY_BUSINESS_HOURS.map((dailyBusinessHours) => {
        const { dayOfWeek } = dailyBusinessHours;
        const isClosed = isClosedAllDay(dailyBusinessHours);

        return (
          <div key={dayOfWeek} className="hours-row">
            <span className="hours-day">{dayOfWeek}</span>
            <span className={joinClassNames('hours-time', isClosed && 'hours-closed')}>
              {isClosed ? 'CLOSED' : formatOpeningHoursForDisplay(dailyBusinessHours)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function ContactDetailsSection() {
  return (
    <section className="contact-section">
      <div className="contact-grid">
        <div className="contact-info-card reveal-left">
          <ContactInformationItem IconComponent={ClockIcon} itemHeading="Business Hours">
            <BusinessHoursTable />
          </ContactInformationItem>

          <ContactInformationItem IconComponent={PhoneIcon} itemHeading="Phone">
            <p>
              <a href={`tel:${BUSINESS_PHONE_NUMBER}`} style={PHONE_LINK_STYLE}>
                {BUSINESS_PHONE_NUMBER}
              </a>
            </p>
          </ContactInformationItem>

          <ContactInformationItem IconComponent={EnvelopeIcon} itemHeading="Email">
            <p>
              <a href={`mailto:${BUSINESS_EMAIL_ADDRESS}`} style={EMAIL_LINK_STYLE}>
                {BUSINESS_EMAIL_ADDRESS}
              </a>
            </p>
          </ContactInformationItem>

          <ContactInformationItem IconComponent={MapPinIcon} itemHeading="Location">
            <p>
              {BUSINESS_STREET_ADDRESS}
              <br />
              {BUSINESS_CITY_AND_PROVINCE}
            </p>
          </ContactInformationItem>

          <ContactInformationItem
            IconComponent={FacebookOutlineIcon}
            itemHeading="Follow Us"
            itemStyle={BORDERLESS_INFO_ITEM_STYLE}
          >
            <SocialMediaLinks containerStyle={SOCIAL_LINKS_TOP_SPACING_STYLE} />
          </ContactInformationItem>
        </div>

        <div className="contact-map reveal-right">
          <iframe
            src={GOOGLE_MAPS_EMBED_URL}
            title="Mane Attraction Hair Design location map"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeroBanner
        backgroundImageSource={buildPhotoPath('kendra-salon-chair.webp')}
        backgroundImageAlternativeText="Kendra relaxing in a styling chair at the salon"
        backgroundImageFocalPoint={HERO_IMAGE_FOCAL_POINT}
        minimumHeight="50vh"
        heroLabel="Get in Touch"
        heroTitle={
          <>
            Contact <span>Us</span>
          </>
        }
        heroDescription="We'd love to hear from you. Reach out to book an appointment or ask any questions."
      />

      <ContactDetailsSection />

      <CallToActionSection
        sectionLabel="Ready to Visit?"
        sectionTitle="Book Your Appointment"
        sectionSubtitle="Schedule your visit online or give us a call. We can't wait to see you!"
      >
        <BookingLinkButton buttonLabel="Book Online Now" />
      </CallToActionSection>

      <div style={PAGE_FOOTER_BAR_STYLE}>
        <p style={PAGE_FOOTER_TEXT_STYLE}>{COPYRIGHT_NOTICE}</p>
      </div>
    </>
  );
}

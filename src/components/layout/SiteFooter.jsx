import {
  BUSINESS_CITY_AND_PROVINCE,
  BUSINESS_EMAIL_ADDRESS,
  BUSINESS_PHONE_NUMBER,
  BUSINESS_STREET_ADDRESS,
  BUSINESS_TAGLINE,
  COPYRIGHT_NOTICE,
} from '../../constants/businessInformation';
import { BRAND_LOGO_PHOTO_PATH } from '../../constants/photoPaths';
import SocialMediaLinks from '../common/SocialMediaLinks';
import { EnvelopeIcon, MapPinIcon, PhoneIcon } from '../icons/SiteIcons';

const FOOTER_WAVE_PATH =
  'M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z';
const FOOTER_CONTACT_ICON_SIZE = 18;

export default function SiteFooter() {
  return (
    <footer id="footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d={FOOTER_WAVE_PATH} />
        </svg>
      </div>
      <div className="footer-content">
        <div className="footer-section footer-brand">
          <img src={BRAND_LOGO_PHOTO_PATH} alt="Mane Attraction" className="footer-logo" />
          <p className="footer-tagline">{BUSINESS_TAGLINE}</p>
        </div>

        <div className="footer-section footer-contact">
          <h4>Get in Touch</h4>
          <div className="contact-item">
            <PhoneIcon iconSize={FOOTER_CONTACT_ICON_SIZE} />
            <span>
              <a href={`tel:${BUSINESS_PHONE_NUMBER}`}>{BUSINESS_PHONE_NUMBER}</a>
            </span>
          </div>
          <div className="contact-item">
            <EnvelopeIcon iconSize={FOOTER_CONTACT_ICON_SIZE} />
            <span>
              <a href={`mailto:${BUSINESS_EMAIL_ADDRESS}`}>{BUSINESS_EMAIL_ADDRESS}</a>
            </span>
          </div>
          <div className="contact-item">
            <MapPinIcon iconSize={FOOTER_CONTACT_ICON_SIZE} />
            <span>
              {BUSINESS_STREET_ADDRESS}
              <br />
              {BUSINESS_CITY_AND_PROVINCE}
            </span>
          </div>
        </div>

        <div className="footer-section footer-social">
          <h4>Follow Us</h4>
          <SocialMediaLinks />
        </div>
      </div>

      <div className="footer-bottom">
        <p>{COPYRIGHT_NOTICE}</p>
      </div>
    </footer>
  );
}

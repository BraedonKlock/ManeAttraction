import { FACEBOOK_PROFILE_URL, INSTAGRAM_PROFILE_URL } from '../../constants/businessInformation';
import { FacebookFilledIcon, InstagramIcon } from '../icons/SiteIcons';

const SOCIAL_MEDIA_PROFILES = [
  { platformName: 'Facebook', profileUrl: FACEBOOK_PROFILE_URL, IconComponent: FacebookFilledIcon },
  { platformName: 'Instagram', profileUrl: INSTAGRAM_PROFILE_URL, IconComponent: InstagramIcon },
];

export default function SocialMediaLinks({ containerStyle, linkStyle, iconSize = 24 }) {
  return (
    <div className="social-links" style={containerStyle}>
      {SOCIAL_MEDIA_PROFILES.map(({ platformName, profileUrl, IconComponent }) => (
        <a
          key={platformName}
          href={profileUrl}
          className="social-link"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={platformName}
          style={linkStyle}
        >
          <IconComponent iconSize={iconSize} />
        </a>
      ))}
    </div>
  );
}

import { ONLINE_BOOKING_URL } from '../../constants/businessInformation';
import { ArrowRightIcon } from '../icons/SiteIcons';

export default function BookingLinkButton({ buttonLabel }) {
  return (
    <a href={ONLINE_BOOKING_URL} className="btn-primary" target="_blank" rel="noopener noreferrer">
      <span>{buttonLabel}</span>
      <ArrowRightIcon />
    </a>
  );
}

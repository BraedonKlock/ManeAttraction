import StrokeIcon from './StrokeIcon';

export function ArrowRightIcon({ iconSize = 20, hasRoundedStrokes = false }) {
  return (
    <StrokeIcon iconSize={iconSize} hasRoundedStrokes={hasRoundedStrokes}>
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </StrokeIcon>
  );
}

export function PhoneIcon({ iconSize = 24 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </StrokeIcon>
  );
}

export function EnvelopeIcon({ iconSize = 24 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </StrokeIcon>
  );
}

export function MapPinIcon({ iconSize = 24 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </StrokeIcon>
  );
}

export function FacebookFilledIcon({ iconSize = 24 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function FacebookOutlineIcon({ iconSize = 24 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </StrokeIcon>
  );
}

export function InstagramIcon({ iconSize = 24 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </StrokeIcon>
  );
}

export function ScissorsIcon({ iconSize = 32 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <circle cx="6" cy="6" r="3" />
      <path d="M8.12 8.12L12 12" />
      <path d="M20 4L8.12 15.88" />
      <circle cx="6" cy="18" r="3" />
      <path d="M14.8 14.8L20 20" />
    </StrokeIcon>
  );
}

export function DropletIcon({ iconSize = 32 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </StrokeIcon>
  );
}

export function HeartIcon({ iconSize = 32 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </StrokeIcon>
  );
}

export function CrescentMoonIcon({ iconSize = 32 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z" />
    </StrokeIcon>
  );
}

export function CheckmarkIcon({ iconSize = 20 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <polyline points="20 6 9 17 4 12" />
    </StrokeIcon>
  );
}

export function ClockIcon({ iconSize = 32 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </StrokeIcon>
  );
}

export function CircleCheckmarkIcon({ iconSize = 32 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </StrokeIcon>
  );
}

export function StarIcon({ iconSize = 32 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </StrokeIcon>
  );
}

export function PeopleGroupIcon({ iconSize = 32 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </StrokeIcon>
  );
}

export function CalendarIcon({ iconSize = 32 }) {
  return (
    <StrokeIcon iconSize={iconSize}>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </StrokeIcon>
  );
}

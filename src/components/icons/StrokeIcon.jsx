export default function StrokeIcon({ iconSize = 24, hasRoundedStrokes = false, children }) {
  const roundedStrokeAttributes = hasRoundedStrokes
    ? { strokeLinecap: 'round', strokeLinejoin: 'round' }
    : {};

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={iconSize}
      height={iconSize}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      {...roundedStrokeAttributes}
    >
      {children}
    </svg>
  );
}

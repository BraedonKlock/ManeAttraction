import { BRAND_LOGO_PHOTO_PATH } from '../../constants/photoPaths';

const SPINNER_RING_COUNT = 3;

export default function Preloader({ isVisible }) {
  return (
    <div id="preloader" className={isVisible ? undefined : 'hidden'}>
      <div className="preloader-content">
        <div className="preloader-logo">
          <img src={BRAND_LOGO_PHOTO_PATH} alt="Mane Attraction Logo" />
        </div>
        <div className="preloader-spinner">
          {Array.from({ length: SPINNER_RING_COUNT }, (_unused, spinnerRingIndex) => (
            <div key={spinnerRingIndex} className="spinner-ring" />
          ))}
        </div>
      </div>
    </div>
  );
}

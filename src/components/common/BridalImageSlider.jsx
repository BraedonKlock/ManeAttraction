import { BRIDAL_SLIDE_ROTATION_INTERVAL_MILLISECONDS } from '../../constants/animationTimings';
import useRotatingIndex from '../../hooks/useRotatingIndex';
import joinClassNames from '../../utilities/joinClassNames';

export default function BridalImageSlider({ slideImageSources, slideAlternativeText }) {
  const activeSlideIndex = useRotatingIndex(slideImageSources.length, BRIDAL_SLIDE_ROTATION_INTERVAL_MILLISECONDS);

  return (
    <div className="bridal-slider">
      {slideImageSources.map((slideImageSource, slideIndex) => (
        <div key={slideImageSource} className={joinClassNames('bridal-slide', slideIndex === activeSlideIndex && 'active')}>
          <img src={slideImageSource} alt={slideAlternativeText} />
        </div>
      ))}
    </div>
  );
}

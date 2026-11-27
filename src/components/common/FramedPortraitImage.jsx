import joinClassNames from '../../utilities/joinClassNames';

export default function FramedPortraitImage({ imageSource, alternativeText, revealDirectionClassName }) {
  return (
    <div className={joinClassNames('about-image', revealDirectionClassName)}>
      <div className="about-image-wrapper">
        <img src={imageSource} alt={alternativeText} loading="lazy" decoding="async" />
      </div>
      <div className="about-image-frame" />
    </div>
  );
}

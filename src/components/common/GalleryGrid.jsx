import { useLightbox } from '../../context/LightboxContext';

export default function GalleryGrid({ galleryImages, isLightboxEnabled = false, gridStyle }) {
  const { openLightboxWithImage } = useLightbox();

  return (
    <div className="gallery-grid" style={gridStyle}>
      {galleryImages.map(({ imageSource, alternativeText }) => (
        <div
          key={imageSource}
          className="gallery-item reveal-scale"
          onClick={isLightboxEnabled ? () => openLightboxWithImage(imageSource) : undefined}
        >
          <img src={imageSource} alt={alternativeText} loading="lazy" decoding="async" />
          <div className="gallery-overlay">
            <span>View</span>
          </div>
        </div>
      ))}
    </div>
  );
}

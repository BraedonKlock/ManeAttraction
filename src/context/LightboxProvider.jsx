import { useCallback, useEffect, useMemo, useState } from 'react';
import useBodyScrollLock from '../hooks/useBodyScrollLock';
import { LightboxContext } from './LightboxContext';

export default function LightboxProvider({ children }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxImageSource, setLightboxImageSource] = useState('');

  const openLightboxWithImage = useCallback((imageSource) => {
    setLightboxImageSource(imageSource);
    setIsLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => setIsLightboxOpen(false), []);

  useBodyScrollLock(isLightboxOpen);

  useEffect(() => {
    if (!isLightboxOpen) {
      return undefined;
    }

    const handleEscapeKeyPress = (keyboardEvent) => {
      if (keyboardEvent.key === 'Escape') {
        closeLightbox();
      }
    };

    document.addEventListener('keydown', handleEscapeKeyPress);
    return () => document.removeEventListener('keydown', handleEscapeKeyPress);
  }, [isLightboxOpen, closeLightbox]);

  const handleBackdropClick = (mouseEvent) => {
    if (mouseEvent.target === mouseEvent.currentTarget) {
      closeLightbox();
    }
  };

  const lightboxControls = useMemo(() => ({ openLightboxWithImage }), [openLightboxWithImage]);

  return (
    <LightboxContext.Provider value={lightboxControls}>
      {children}
      <div className={`lightbox${isLightboxOpen ? ' active' : ''}`} onClick={handleBackdropClick}>
        <span className="lightbox-close" onClick={closeLightbox}>
          &times;
        </span>
        <div className="lightbox-content">
          {lightboxImageSource && <img src={lightboxImageSource} alt="Gallery Image" />}
        </div>
      </div>
    </LightboxContext.Provider>
  );
}

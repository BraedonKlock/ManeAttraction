import { createContext, useContext } from 'react';

export const LightboxContext = createContext(null);

export function useLightbox() {
  const lightboxControls = useContext(LightboxContext);

  if (!lightboxControls) {
    throw new Error('useLightbox must be used within a LightboxProvider');
  }

  return lightboxControls;
}

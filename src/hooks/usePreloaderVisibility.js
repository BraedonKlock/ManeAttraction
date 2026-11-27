import { useEffect, useState } from 'react';
import {
  PRELOADER_HIDE_DELAY_AFTER_LOAD_MILLISECONDS,
  PRELOADER_MAXIMUM_DISPLAY_MILLISECONDS,
} from '../constants/animationTimings';

export default function usePreloaderVisibility() {
  const [isPreloaderVisible, setIsPreloaderVisible] = useState(true);

  useEffect(() => {
    const pendingTimeoutIdentifiers = [];
    const hidePreloaderAfterDelay = (delayMilliseconds) => {
      pendingTimeoutIdentifiers.push(window.setTimeout(() => setIsPreloaderVisible(false), delayMilliseconds));
    };
    const handleWindowLoaded = () => hidePreloaderAfterDelay(PRELOADER_HIDE_DELAY_AFTER_LOAD_MILLISECONDS);

    if (document.readyState === 'complete') {
      handleWindowLoaded();
    } else {
      window.addEventListener('load', handleWindowLoaded);
    }

    hidePreloaderAfterDelay(PRELOADER_MAXIMUM_DISPLAY_MILLISECONDS);

    return () => {
      window.removeEventListener('load', handleWindowLoaded);
      pendingTimeoutIdentifiers.forEach((timeoutIdentifier) => window.clearTimeout(timeoutIdentifier));
    };
  }, []);

  return isPreloaderVisible;
}

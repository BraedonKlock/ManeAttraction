import { useEffect, useState } from 'react';
import {
  HEADER_AUTO_HIDE_OFFSET_PIXELS,
  HEADER_SCROLLED_STATE_OFFSET_PIXELS,
} from '../constants/animationTimings';

export default function useHeaderScrollState() {
  const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
  const [isHeaderHidden, setIsHeaderHidden] = useState(false);

  useEffect(() => {
    let previousScrollOffset = 0;
    let isAnimationFrameScheduled = false;
    let scheduledAnimationFrameIdentifier = null;

    const updateHeaderStateFromScrollOffset = () => {
      const currentScrollOffset = window.scrollY;
      const isScrollingDown = currentScrollOffset > previousScrollOffset;

      setIsHeaderScrolled(currentScrollOffset > HEADER_SCROLLED_STATE_OFFSET_PIXELS);
      setIsHeaderHidden(isScrollingDown && currentScrollOffset > HEADER_AUTO_HIDE_OFFSET_PIXELS);

      previousScrollOffset = currentScrollOffset;
      isAnimationFrameScheduled = false;
    };

    const handleWindowScroll = () => {
      if (isAnimationFrameScheduled) {
        return;
      }

      isAnimationFrameScheduled = true;
      scheduledAnimationFrameIdentifier = window.requestAnimationFrame(updateHeaderStateFromScrollOffset);
    };

    window.addEventListener('scroll', handleWindowScroll);

    return () => {
      window.removeEventListener('scroll', handleWindowScroll);
      window.cancelAnimationFrame(scheduledAnimationFrameIdentifier);
    };
  }, []);

  return { isHeaderScrolled, isHeaderHidden };
}

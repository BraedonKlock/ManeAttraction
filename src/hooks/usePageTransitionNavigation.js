import { useCallback, useEffect, useRef, useState } from 'react';
import {
  PAGE_TRANSITION_COVER_DURATION_MILLISECONDS,
  PAGE_TRANSITION_EXIT_DURATION_MILLISECONDS,
  PAGE_TRANSITION_EXIT_START_DELAY_MILLISECONDS,
} from '../constants/animationTimings';
import { SITE_PAGE_PATHS, resolveSitePageFromPath } from '../constants/sitePages';

export const PAGE_TRANSITION_PHASES = Object.freeze({
  IDLE: 'idle',
  COVERING: 'covering',
  EXITING: 'exiting',
});

function scrollWindowToTopInstantly() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

export default function usePageTransitionNavigation(initialPageName) {
  const [displayedPageName, setDisplayedPageName] = useState(initialPageName);
  const [highlightedPageName, setHighlightedPageName] = useState(initialPageName);
  const [transitionPhase, setTransitionPhase] = useState(PAGE_TRANSITION_PHASES.IDLE);
  const pendingTransitionTimeoutsRef = useRef([]);

  const clearPendingTransitionTimeouts = useCallback(() => {
    pendingTransitionTimeoutsRef.current.forEach((timeoutIdentifier) => window.clearTimeout(timeoutIdentifier));
    pendingTransitionTimeoutsRef.current = [];
  }, []);

  const scheduleTransitionStep = useCallback((transitionStep, delayMilliseconds) => {
    pendingTransitionTimeoutsRef.current.push(window.setTimeout(transitionStep, delayMilliseconds));
  }, []);

  const transitionToPage = useCallback(
    (destinationPageName) => {
      clearPendingTransitionTimeouts();
      setHighlightedPageName(destinationPageName);
      setTransitionPhase(PAGE_TRANSITION_PHASES.COVERING);

      const contentSwapDelay = PAGE_TRANSITION_COVER_DURATION_MILLISECONDS;
      const exitStartDelay = contentSwapDelay + PAGE_TRANSITION_EXIT_START_DELAY_MILLISECONDS;
      const transitionCompleteDelay = exitStartDelay + PAGE_TRANSITION_EXIT_DURATION_MILLISECONDS;

      scheduleTransitionStep(() => {
        scrollWindowToTopInstantly();
        setDisplayedPageName(destinationPageName);
      }, contentSwapDelay);
      scheduleTransitionStep(() => setTransitionPhase(PAGE_TRANSITION_PHASES.EXITING), exitStartDelay);
      scheduleTransitionStep(() => setTransitionPhase(PAGE_TRANSITION_PHASES.IDLE), transitionCompleteDelay);
    },
    [clearPendingTransitionTimeouts, scheduleTransitionStep],
  );

  const navigateToPage = useCallback(
    (destinationPageName) => {
      const destinationPath = SITE_PAGE_PATHS[destinationPageName];

      if (window.location.pathname !== destinationPath) {
        window.history.pushState({ pageName: destinationPageName }, '', destinationPath);
      }

      transitionToPage(destinationPageName);
    },
    [transitionToPage],
  );

  useEffect(() => {
    const handleBrowserHistoryNavigation = () => {
      transitionToPage(resolveSitePageFromPath(window.location.pathname));
    };

    window.addEventListener('popstate', handleBrowserHistoryNavigation);

    return () => {
      window.removeEventListener('popstate', handleBrowserHistoryNavigation);
      clearPendingTransitionTimeouts();
    };
  }, [transitionToPage, clearPendingTransitionTimeouts]);

  return { displayedPageName, highlightedPageName, transitionPhase, navigateToPage };
}

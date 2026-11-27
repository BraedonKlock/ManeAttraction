import { useCallback, useEffect, useRef, useState } from 'react';
import {
  PAGE_TRANSITION_COVER_DURATION_MILLISECONDS,
  PAGE_TRANSITION_EXIT_DURATION_MILLISECONDS,
  PAGE_TRANSITION_EXIT_START_DELAY_MILLISECONDS,
} from '../constants/animationTimings';
import { DEFAULT_SITE_PAGE } from '../constants/sitePages';
import { loadLastVisitedPage, saveLastVisitedPage } from '../services/lastVisitedPageStorage';

export const PAGE_TRANSITION_PHASES = Object.freeze({
  IDLE: 'idle',
  COVERING: 'covering',
  EXITING: 'exiting',
});

function determineInitialPage() {
  const initialPageName = loadLastVisitedPage() ?? DEFAULT_SITE_PAGE;
  saveLastVisitedPage(initialPageName);
  return initialPageName;
}

function scrollWindowToTopInstantly() {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

export default function usePageTransitionNavigation() {
  const [initialPageName] = useState(determineInitialPage);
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

  const navigateToPage = useCallback(
    (destinationPageName) => {
      clearPendingTransitionTimeouts();
      saveLastVisitedPage(destinationPageName);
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

  useEffect(() => clearPendingTransitionTimeouts, [clearPendingTransitionTimeouts]);

  return { displayedPageName, highlightedPageName, transitionPhase, navigateToPage };
}

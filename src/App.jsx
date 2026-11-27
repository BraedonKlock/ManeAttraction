import { useMemo, useRef } from 'react';
import CursorFollower from './components/layout/CursorFollower';
import PageTransitionOverlay from './components/layout/PageTransitionOverlay';
import Preloader from './components/layout/Preloader';
import SiteFooter from './components/layout/SiteFooter';
import SiteHeader from './components/layout/SiteHeader';
import { DEFAULT_SITE_PAGE } from './constants/sitePages';
import LightboxProvider from './context/LightboxProvider';
import { SiteNavigationContext } from './context/SiteNavigationContext';
import usePageTransitionNavigation from './hooks/usePageTransitionNavigation';
import usePreloaderVisibility from './hooks/usePreloaderVisibility';
import useDocumentHeadTags from './hooks/useDocumentHeadTags';
import useScrollRevealAnimations from './hooks/useScrollRevealAnimations';
import { PAGES_WITHOUT_SITE_FOOTER, SITE_PAGE_COMPONENTS } from './pages/sitePageComponents';

export default function App({ initialPageName }) {
  const isPreloaderVisible = usePreloaderVisibility();
  const { displayedPageName, highlightedPageName, transitionPhase, navigateToPage } = usePageTransitionNavigation(initialPageName);
  const mainContentElementRef = useRef(null);

  useScrollRevealAnimations(mainContentElementRef, displayedPageName);
  useDocumentHeadTags(displayedPageName);

  const siteNavigation = useMemo(
    () => ({ highlightedPageName, navigateToPage }),
    [highlightedPageName, navigateToPage],
  );

  const DisplayedPageComponent = SITE_PAGE_COMPONENTS[displayedPageName] ?? SITE_PAGE_COMPONENTS[DEFAULT_SITE_PAGE];
  const isSiteFooterVisible = !PAGES_WITHOUT_SITE_FOOTER.has(displayedPageName);

  return (
    <SiteNavigationContext.Provider value={siteNavigation}>
      <LightboxProvider>
        <Preloader isVisible={isPreloaderVisible} />
        <CursorFollower />

        <div id="site-content">
          <SiteHeader />
          <PageTransitionOverlay transitionPhase={transitionPhase} />

          <main id="main" ref={mainContentElementRef}>
            <DisplayedPageComponent key={displayedPageName} />
          </main>

          {isSiteFooterVisible && <SiteFooter />}
        </div>
      </LightboxProvider>
    </SiteNavigationContext.Provider>
  );
}

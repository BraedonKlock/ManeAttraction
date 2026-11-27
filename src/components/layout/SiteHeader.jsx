import { useCallback, useEffect, useRef, useState } from 'react';
import { ONLINE_BOOKING_URL } from '../../constants/businessInformation';
import { MOBILE_MENU_CLOSE_ANIMATION_MILLISECONDS } from '../../constants/animationTimings';
import { BRAND_LOGO_PHOTO_PATH } from '../../constants/photoPaths';
import { SITE_PAGES, SITE_PAGE_PATHS } from '../../constants/sitePages';
import { useSiteNavigation } from '../../context/SiteNavigationContext';
import useBodyScrollLock from '../../hooks/useBodyScrollLock';
import useHeaderScrollState from '../../hooks/useHeaderScrollState';
import isPlainPrimaryClick from '../../utilities/isPlainPrimaryClick';
import joinClassNames from '../../utilities/joinClassNames';
import { ArrowRightIcon } from '../icons/SiteIcons';
import DesktopNavigation from './DesktopNavigation';
import MobileNavigation from './MobileNavigation';

const HAMBURGER_LINE_COUNT = 3;

export default function SiteHeader() {
  const { highlightedPageName, navigateToPage } = useSiteNavigation();
  const { isHeaderScrolled, isHeaderHidden } = useHeaderScrollState();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileNavigationElementRef = useRef(null);
  const mobileMenuToggleElementRef = useRef(null);
  const pendingMobileNavigationTimeoutRef = useRef(null);

  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  useBodyScrollLock(isMobileMenuOpen);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return undefined;
    }

    const handleDocumentClick = (clickEvent) => {
      const isClickInsideMobileNavigation = mobileNavigationElementRef.current?.contains(clickEvent.target);
      const isClickOnMenuToggle = mobileMenuToggleElementRef.current?.contains(clickEvent.target);

      if (!isClickInsideMobileNavigation && !isClickOnMenuToggle) {
        closeMobileMenu();
      }
    };

    window.addEventListener('scroll', closeMobileMenu);
    document.addEventListener('click', handleDocumentClick);

    return () => {
      window.removeEventListener('scroll', closeMobileMenu);
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  useEffect(() => () => window.clearTimeout(pendingMobileNavigationTimeoutRef.current), []);

  const handleMobilePageSelected = (pageName) => {
    closeMobileMenu();
    window.clearTimeout(pendingMobileNavigationTimeoutRef.current);
    pendingMobileNavigationTimeoutRef.current = window.setTimeout(
      () => navigateToPage(pageName),
      MOBILE_MENU_CLOSE_ANIMATION_MILLISECONDS,
    );
  };

  const handleLogoClick = (clickEvent) => {
    if (!isPlainPrimaryClick(clickEvent)) {
      return;
    }
    clickEvent.preventDefault();
    navigateToPage(SITE_PAGES.HOME);
  };

  return (
    <header id="header" className={joinClassNames(isHeaderScrolled && 'scrolled', isHeaderHidden && 'hidden') || undefined}>
      <div className="header-container">
        <a href={SITE_PAGE_PATHS[SITE_PAGES.HOME]} className="logo" onClick={handleLogoClick}>
          <img src={BRAND_LOGO_PHOTO_PATH} alt="Mane Attraction Hair Design" />
        </a>

        <DesktopNavigation highlightedPageName={highlightedPageName} onPageSelected={navigateToPage} />

        <a href={ONLINE_BOOKING_URL} className="book-btn" target="_blank" rel="noopener noreferrer">
          <span className="btn-text">Book Now</span>
          <span className="btn-icon">
            <ArrowRightIcon iconSize={16} hasRoundedStrokes />
          </span>
        </a>

        <button
          ref={mobileMenuToggleElementRef}
          className={joinClassNames('mobile-menu-toggle', isMobileMenuOpen && 'active')}
          id="menuToggle"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((wasMobileMenuOpen) => !wasMobileMenuOpen)}
        >
          {Array.from({ length: HAMBURGER_LINE_COUNT }, (_unused, hamburgerLineIndex) => (
            <span key={hamburgerLineIndex} className="hamburger-line" />
          ))}
        </button>
      </div>

      <MobileNavigation
        ref={mobileNavigationElementRef}
        isMenuOpen={isMobileMenuOpen}
        highlightedPageName={highlightedPageName}
        onPageSelected={handleMobilePageSelected}
      />
    </header>
  );
}

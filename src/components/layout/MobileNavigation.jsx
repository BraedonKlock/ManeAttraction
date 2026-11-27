import { ONLINE_BOOKING_URL } from '../../constants/businessInformation';
import { NAVIGATION_MENU_PAGES } from '../../constants/sitePages';
import joinClassNames from '../../utilities/joinClassNames';

export default function MobileNavigation({ ref: mobileNavigationElementRef, isMenuOpen, highlightedPageName, onPageSelected }) {
  return (
    <nav ref={mobileNavigationElementRef} className={joinClassNames('mobile-nav', isMenuOpen && 'active')} id="mobileNav">
      <div className="mobile-nav-content">
        {NAVIGATION_MENU_PAGES.map((pageName) => (
          <a
            key={pageName}
            href="#"
            className={joinClassNames('mobile-nav-link', pageName === highlightedPageName && 'active')}
            onClick={(clickEvent) => {
              clickEvent.preventDefault();
              onPageSelected(pageName);
            }}
          >
            {pageName}
          </a>
        ))}
        <a href={ONLINE_BOOKING_URL} className="mobile-book-btn" target="_blank" rel="noopener noreferrer">
          Book Your Appointment
        </a>
      </div>
    </nav>
  );
}

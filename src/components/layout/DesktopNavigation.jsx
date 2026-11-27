import { NAVIGATION_MENU_PAGES } from '../../constants/sitePages';
import joinClassNames from '../../utilities/joinClassNames';

export default function DesktopNavigation({ highlightedPageName, onPageSelected }) {
  return (
    <nav className="desktop-nav">
      {NAVIGATION_MENU_PAGES.map((pageName) => (
        <a
          key={pageName}
          href="#"
          className={joinClassNames('nav-link', pageName === highlightedPageName && 'active')}
          onClick={(clickEvent) => {
            clickEvent.preventDefault();
            onPageSelected(pageName);
          }}
        >
          <span className="nav-text">{pageName}</span>
          <span className="nav-underline" />
        </a>
      ))}
    </nav>
  );
}

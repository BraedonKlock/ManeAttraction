import { NAVIGATION_MENU_PAGES, SITE_PAGE_PATHS } from '../../constants/sitePages';
import isPlainPrimaryClick from '../../utilities/isPlainPrimaryClick';
import joinClassNames from '../../utilities/joinClassNames';

export default function DesktopNavigation({ highlightedPageName, onPageSelected }) {
  return (
    <nav className="desktop-nav">
      {NAVIGATION_MENU_PAGES.map((pageName) => (
        <a
          key={pageName}
          href={SITE_PAGE_PATHS[pageName]}
          className={joinClassNames('nav-link', pageName === highlightedPageName && 'active')}
          onClick={(clickEvent) => {
            if (!isPlainPrimaryClick(clickEvent)) {
              return;
            }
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

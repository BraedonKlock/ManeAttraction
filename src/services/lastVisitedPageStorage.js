import { isKnownSitePage } from '../constants/sitePages';

const LAST_VISITED_PAGE_STORAGE_KEY = 'lastPage';
const LAST_VISITED_PAGE_EXPIRATION_MILLISECONDS = 5 * 60 * 1000;

export function saveLastVisitedPage(pageName) {
  const expirationTimestamp = Date.now() + LAST_VISITED_PAGE_EXPIRATION_MILLISECONDS;
  const storedRecord = JSON.stringify({ page: pageName, expiresAt: expirationTimestamp });

  try {
    window.localStorage.setItem(LAST_VISITED_PAGE_STORAGE_KEY, storedRecord);
  } catch {
    return;
  }
}

export function loadLastVisitedPage() {
  try {
    const storedRecord = window.localStorage.getItem(LAST_VISITED_PAGE_STORAGE_KEY);

    if (!storedRecord) {
      return null;
    }

    const { page: storedPageName, expiresAt: expirationTimestamp } = JSON.parse(storedRecord);
    const isRecordStillValid = Date.now() < expirationTimestamp && isKnownSitePage(storedPageName);

    if (isRecordStillValid) {
      return storedPageName;
    }

    window.localStorage.removeItem(LAST_VISITED_PAGE_STORAGE_KEY);
    return null;
  } catch {
    return null;
  }
}

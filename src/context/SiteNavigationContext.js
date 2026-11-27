import { createContext, useContext } from 'react';

export const SiteNavigationContext = createContext(null);

export function useSiteNavigation() {
  const siteNavigation = useContext(SiteNavigationContext);

  if (!siteNavigation) {
    throw new Error('useSiteNavigation must be used within a SiteNavigationContext provider');
  }

  return siteNavigation;
}

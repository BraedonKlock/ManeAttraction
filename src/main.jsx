import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { resolveSitePageFromPath } from './constants/sitePages';
import './styles/modern.css';

const rootElement = document.getElementById('root');
const applicationElement = (
  <StrictMode>
    <App initialPageName={resolveSitePageFromPath(window.location.pathname)} />
  </StrictMode>
);

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, applicationElement);
} else {
  createRoot(rootElement).render(applicationElement);
}

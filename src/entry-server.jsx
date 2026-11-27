import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { DEFAULT_SITE_PAGE, NAVIGATION_MENU_PAGES, SITE_PAGE_PATHS } from './constants/sitePages';
import { buildAbsolutePageUrl } from './seo/absoluteUrls';
import { buildNotFoundPageHeadTags, buildPageHeadTags } from './seo/documentHeadTags';
import { buildHairSalonStructuredData } from './seo/hairSalonStructuredData';

const HTML_ESCAPE_REPLACEMENTS = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

function escapeHtml(unescapedText) {
  return String(unescapedText).replace(/[&<>"]/g, (character) => HTML_ESCAPE_REPLACEMENTS[character]);
}

function serializeHeadTag({ tagName, attributes }) {
  const serializedAttributes = Object.entries(attributes)
    .map(([attributeName, attributeValue]) => `${attributeName}="${escapeHtml(attributeValue)}"`)
    .join(' ');

  return `<${tagName} ${serializedAttributes}>`;
}

function serializeStructuredData() {
  const structuredDataJson = JSON.stringify(buildHairSalonStructuredData()).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${structuredDataJson}</script>`;
}

function serializeDocumentHead({ documentTitle, headTags }) {
  return [`<title>${escapeHtml(documentTitle)}</title>`, ...headTags.map(serializeHeadTag), serializeStructuredData()]
    .map((serializedTag) => `    ${serializedTag}`)
    .join('\n');
}

function renderApplicationMarkup(pageName) {
  return renderToString(
    <StrictMode>
      <App initialPageName={pageName} />
    </StrictMode>,
  );
}

export function buildPrerenderedPages() {
  const indexablePages = NAVIGATION_MENU_PAGES.map((pageName) => ({
    outputPath: SITE_PAGE_PATHS[pageName],
    headMarkup: serializeDocumentHead(buildPageHeadTags(pageName)),
    applicationMarkup: renderApplicationMarkup(pageName),
  }));

  const notFoundPage = {
    outputFileName: '404.html',
    headMarkup: serializeDocumentHead(buildNotFoundPageHeadTags(DEFAULT_SITE_PAGE)),
    applicationMarkup: renderApplicationMarkup(DEFAULT_SITE_PAGE),
  };

  return { indexablePages, notFoundPage };
}

export function buildSitemapXml(lastModifiedDate) {
  const sitemapEntries = NAVIGATION_MENU_PAGES.map(
    (pageName) =>
      `  <url>\n    <loc>${buildAbsolutePageUrl(pageName)}</loc>\n    <lastmod>${lastModifiedDate}</lastmod>\n  </url>`,
  ).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
}

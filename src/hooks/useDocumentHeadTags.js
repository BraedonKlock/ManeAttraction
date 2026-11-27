import { useEffect } from 'react';
import { buildPageHeadTags } from '../seo/documentHeadTags';

function findOrCreateHeadElement({ tagName, identifyingAttribute: [attributeName, attributeValue] }) {
  const existingHeadElement = document.head.querySelector(`${tagName}[${attributeName}="${attributeValue}"]`);

  if (existingHeadElement) {
    return existingHeadElement;
  }

  const createdHeadElement = document.createElement(tagName);
  document.head.appendChild(createdHeadElement);
  return createdHeadElement;
}

export default function useDocumentHeadTags(pageName) {
  useEffect(() => {
    const { documentTitle, headTags } = buildPageHeadTags(pageName);

    document.title = documentTitle;
    headTags.forEach((headTag) => {
      const headElement = findOrCreateHeadElement(headTag);
      Object.entries(headTag.attributes).forEach(([attributeName, attributeValue]) =>
        headElement.setAttribute(attributeName, attributeValue),
      );
    });
  }, [pageName]);
}

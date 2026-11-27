import { BUSINESS_NAME } from '../constants/businessInformation';
import { buildAbsolutePageUrl, SOCIAL_SHARE_IMAGE } from './absoluteUrls';
import { NOT_FOUND_PAGE_METADATA, PAGE_METADATA } from './pageMetadata';

const OPEN_GRAPH_LOCALE = 'en_CA';

function createMetaNameTag(metaName, metaContent) {
  return { tagName: 'meta', identifyingAttribute: ['name', metaName], attributes: { name: metaName, content: metaContent } };
}

function createMetaPropertyTag(metaProperty, metaContent) {
  return {
    tagName: 'meta',
    identifyingAttribute: ['property', metaProperty],
    attributes: { property: metaProperty, content: metaContent },
  };
}

function createLinkRelationTag(linkRelation, linkHref) {
  return { tagName: 'link', identifyingAttribute: ['rel', linkRelation], attributes: { rel: linkRelation, href: linkHref } };
}

function buildHeadTagsFromMetadata({ documentTitle, metaDescription }, canonicalUrl) {
  return {
    documentTitle,
    headTags: [
      createMetaNameTag('description', metaDescription),
      createLinkRelationTag('canonical', canonicalUrl),
      createMetaPropertyTag('og:type', 'website'),
      createMetaPropertyTag('og:site_name', BUSINESS_NAME),
      createMetaPropertyTag('og:locale', OPEN_GRAPH_LOCALE),
      createMetaPropertyTag('og:title', documentTitle),
      createMetaPropertyTag('og:description', metaDescription),
      createMetaPropertyTag('og:url', canonicalUrl),
      createMetaPropertyTag('og:image', SOCIAL_SHARE_IMAGE.imageUrl),
      createMetaPropertyTag('og:image:width', String(SOCIAL_SHARE_IMAGE.imageWidth)),
      createMetaPropertyTag('og:image:height', String(SOCIAL_SHARE_IMAGE.imageHeight)),
      createMetaPropertyTag('og:image:alt', SOCIAL_SHARE_IMAGE.alternativeText),
      createMetaNameTag('twitter:card', 'summary_large_image'),
      createMetaNameTag('twitter:title', documentTitle),
      createMetaNameTag('twitter:description', metaDescription),
      createMetaNameTag('twitter:image', SOCIAL_SHARE_IMAGE.imageUrl),
      createMetaNameTag('twitter:image:alt', SOCIAL_SHARE_IMAGE.alternativeText),
    ],
  };
}

export function buildPageHeadTags(pageName) {
  return buildHeadTagsFromMetadata(PAGE_METADATA[pageName], buildAbsolutePageUrl(pageName));
}

export function buildNotFoundPageHeadTags(homePageName) {
  const { documentTitle, headTags } = buildHeadTagsFromMetadata(NOT_FOUND_PAGE_METADATA, buildAbsolutePageUrl(homePageName));
  return { documentTitle, headTags: [createMetaNameTag('robots', 'noindex'), ...headTags] };
}

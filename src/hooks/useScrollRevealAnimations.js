import { useEffect } from 'react';
import {
  GALLERY_ITEM_REVEAL_STAGGER_SECONDS,
  SCROLL_REVEAL_INITIALIZATION_DELAY_MILLISECONDS,
  SCROLL_REVEAL_VISIBILITY_THRESHOLD,
} from '../constants/animationTimings';

const REVEAL_ELEMENT_SELECTOR = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children';
const GALLERY_ITEM_SELECTOR = '.gallery-item';
const REVEALED_CLASS_NAME = 'active';

export default function useScrollRevealAnimations(containerElementRef, revealContentKey) {
  useEffect(() => {
    const containerElement = containerElementRef.current;

    if (!containerElement) {
      return undefined;
    }

    const revealObserver = new IntersectionObserver(
      (observedEntries) => {
        observedEntries
          .filter((observedEntry) => observedEntry.isIntersecting)
          .forEach((observedEntry) => observedEntry.target.classList.add(REVEALED_CLASS_NAME));
      },
      { root: null, rootMargin: '0px', threshold: SCROLL_REVEAL_VISIBILITY_THRESHOLD },
    );

    const initializationTimeoutIdentifier = window.setTimeout(() => {
      containerElement
        .querySelectorAll(REVEAL_ELEMENT_SELECTOR)
        .forEach((revealElement) => revealObserver.observe(revealElement));

      containerElement.querySelectorAll(GALLERY_ITEM_SELECTOR).forEach((galleryItemElement, galleryItemIndex) => {
        galleryItemElement.style.transitionDelay = `${galleryItemIndex * GALLERY_ITEM_REVEAL_STAGGER_SECONDS}s`;
        revealObserver.observe(galleryItemElement);
      });
    }, SCROLL_REVEAL_INITIALIZATION_DELAY_MILLISECONDS);

    return () => {
      window.clearTimeout(initializationTimeoutIdentifier);
      revealObserver.disconnect();
    };
  }, [containerElementRef, revealContentKey]);
}

import { useEffect, useState } from 'react';
import { CURSOR_FOLLOWER_EASING_FACTOR } from '../constants/animationTimings';

const FINE_POINTER_MEDIA_QUERY = '(hover: hover) and (pointer: fine)';
const INTERACTIVE_ELEMENT_SELECTOR = 'a, button, .service-card, .gallery-item, .card';
const CURSOR_HOVER_REGION_SELECTOR = '#header, #footer';

function isInteractiveElementInHoverRegion(eventTarget) {
  if (!(eventTarget instanceof Element)) {
    return false;
  }

  const hoveredInteractiveElement = eventTarget.closest(INTERACTIVE_ELEMENT_SELECTOR);
  return Boolean(hoveredInteractiveElement?.closest(CURSOR_HOVER_REGION_SELECTOR));
}

export default function useCursorFollower(cursorFollowerElementRef) {
  const [isCursorFollowerSupported] = useState(() => window.matchMedia(FINE_POINTER_MEDIA_QUERY).matches);
  const [isHoveringInteractiveElement, setIsHoveringInteractiveElement] = useState(false);

  useEffect(() => {
    const cursorFollowerElement = cursorFollowerElementRef.current;

    if (!isCursorFollowerSupported || !cursorFollowerElement) {
      return undefined;
    }

    const pointerPosition = { horizontal: 0, vertical: 0 };
    const followerPosition = { horizontal: 0, vertical: 0 };
    let animationFrameIdentifier = null;

    const handleMouseMove = (mouseEvent) => {
      pointerPosition.horizontal = mouseEvent.clientX;
      pointerPosition.vertical = mouseEvent.clientY;
    };

    const handleMouseOver = (mouseEvent) => {
      setIsHoveringInteractiveElement(isInteractiveElementInHoverRegion(mouseEvent.target));
    };

    const moveFollowerTowardsPointer = () => {
      followerPosition.horizontal += (pointerPosition.horizontal - followerPosition.horizontal) * CURSOR_FOLLOWER_EASING_FACTOR;
      followerPosition.vertical += (pointerPosition.vertical - followerPosition.vertical) * CURSOR_FOLLOWER_EASING_FACTOR;

      cursorFollowerElement.style.left = `${followerPosition.horizontal}px`;
      cursorFollowerElement.style.top = `${followerPosition.vertical}px`;

      animationFrameIdentifier = window.requestAnimationFrame(moveFollowerTowardsPointer);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);
    moveFollowerTowardsPointer();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      window.cancelAnimationFrame(animationFrameIdentifier);
    };
  }, [cursorFollowerElementRef, isCursorFollowerSupported]);

  return { isCursorFollowerSupported, isHoveringInteractiveElement };
}

import { useRef } from 'react';
import useCursorFollower from '../../hooks/useCursorFollower';
import joinClassNames from '../../utilities/joinClassNames';

export default function CursorFollower() {
  const cursorFollowerElementRef = useRef(null);
  const { isCursorFollowerSupported, isHoveringInteractiveElement } = useCursorFollower(cursorFollowerElementRef);

  return (
    <div
      ref={cursorFollowerElementRef}
      className={joinClassNames('cursor-follower', isHoveringInteractiveElement && 'active')}
      style={isCursorFollowerSupported ? undefined : { display: 'none' }}
    />
  );
}

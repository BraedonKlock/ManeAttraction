import { useEffect } from 'react';

export default function useBodyScrollLock(isScrollLocked) {
  useEffect(() => {
    if (!isScrollLocked) {
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isScrollLocked]);
}

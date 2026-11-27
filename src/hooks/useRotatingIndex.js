import { useEffect, useState } from 'react';

export default function useRotatingIndex(itemCount, rotationIntervalMilliseconds) {
  const [activeItemIndex, setActiveItemIndex] = useState(0);

  useEffect(() => {
    if (itemCount === 0) {
      return undefined;
    }

    const rotationIntervalIdentifier = window.setInterval(() => {
      setActiveItemIndex((previousItemIndex) => (previousItemIndex + 1) % itemCount);
    }, rotationIntervalMilliseconds);

    return () => window.clearInterval(rotationIntervalIdentifier);
  }, [itemCount, rotationIntervalMilliseconds]);

  return activeItemIndex;
}

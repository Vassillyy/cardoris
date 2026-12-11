import { useState } from 'react';

import { HOME_IMAGES, SKY_KINGDOM } from './config';

export function useHomeImages() {
  const [settledImages, setSettledImages] = useState<ReadonlySet<number>>(() => new Set());

  function settleImage(source: number) {
    setSettledImages((current) => (
      current.has(source) ? current : new Set([...current, source])
    ));
  }

  return {
    backgroundReady: settledImages.has(SKY_KINGDOM),
    loading: [...HOME_IMAGES].some((source) => !settledImages.has(source)),
    settleImage,
  };
}

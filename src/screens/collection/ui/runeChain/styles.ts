import { StyleSheet } from 'react-native';

export const STAR_CHAIN = require('../../../../../assets/collection/golden-runes.png');

const RAYS = [68, 319, 591, 862, 1127, 1401];

const LINKS = [0, 1, 2, 4];
export const TOP_CAP = RAYS[0] / (RAYS[1] - RAYS[0]);
export const BOTTOM_CAP = (1496 - RAYS[5]) / (RAYS[5] - RAYS[4]);

export function getRuneChainLayout(step: number) {
  const links = LINKS.map((link, index) => {
    const from = RAYS[link];
    const yScale = step / (RAYS[link + 1] - from);
    const before = index === 0 ? TOP_CAP * step : 0;
    const after = index === LINKS.length - 1 ? BOTTOM_CAP * step : 0;

    return {
      id: link,
      clip: { height: step + before + after },
      image: { height: 1496 * yScale, top: before - from * yScale },
    };
  });

  return { chain: { width: 262 * step / 270, top: -TOP_CAP * step }, links };
}

export const styles = StyleSheet.create({
  chain: { position: 'absolute' },
  clip: { overflow: 'hidden' },
  image: { width: '100%' },
});

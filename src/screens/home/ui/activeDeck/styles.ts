import { StyleSheet } from 'react-native';

import { captionFont, colors } from '@/theme/design';

export function getActiveDeckLayout(width: number) {
  const titleSize = Math.min(45, width * 0.043);
  const cardHeight = width * 0.109 + 2;
  const cardWidth = width * 0.109 * (186 / 200) + 2;
  const gap = width * 0.004;
  const rowWidth = 6 * cardWidth + 5 * gap;

  return {
    caption: { right: rowWidth + width * 0.04 },
    title: { fontSize: titleSize * 0.62 - 1 },
    name: { fontSize: titleSize },
    points: { fontSize: titleSize * 0.65 },
    gap: { gap },
    card: { height: cardHeight, width: cardWidth, borderRadius: cardHeight * 0.14 },
  };
}

export const styles = StyleSheet.create({
  activeDeck: {
    width: '100%',
    marginTop: 5,
    aspectRatio: 3,
    overflow: 'hidden',
  },
  activeDeckCaption: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '4%',
    justifyContent: 'center',
  },
  activeDeckTitle: {
    color: colors.secondaryGoldText,
    fontFamily: captionFont,
  },
  activeDeckName: {
    color: colors.menuText,
    fontFamily: captionFont,
    textShadowColor: '#342517',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  activeDeckPoints: {
    color: colors.secondaryGoldText,
    fontFamily: captionFont,
    marginTop: 3,
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  deckPreview: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: '2.5%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deckPreviewRow: { flexDirection: 'row' },
});

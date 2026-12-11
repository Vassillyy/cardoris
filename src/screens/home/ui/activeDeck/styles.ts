import { StyleSheet } from 'react-native';

import { captionFont, colors } from '@/theme/design';

export function getActiveDeckLayout(width: number) {
  const titleSize = Math.min(45, width * 0.043);
  const cardHeight = width * 0.109;

  return {
    title: { fontSize: titleSize * 0.62 },
    name: { fontSize: titleSize },
    points: { fontSize: titleSize * 0.65 },
    gap: { gap: width * 0.004 },
    card: { height: cardHeight, width: cardHeight * (186 / 200) },
  };
}

export const styles = StyleSheet.create({
  activeDeck: {
    marginTop: 5,
    aspectRatio: 3,
  },
  activeDeckCaption: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '4%',
    width: '30%',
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
    left: '34.5%',
    right: '2.5%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deckPreviewRow: { flexDirection: 'row' },
});

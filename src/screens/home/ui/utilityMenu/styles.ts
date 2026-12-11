import { StyleSheet } from 'react-native';

import { captionFont, colors } from '@/theme/design';

const GAP = 5;

export function getUtilityTitleStyle(width: number) {
  return { fontSize: Math.max(10, Math.min(21, ((width - 3 * GAP) / 4) * 0.16)) };
}

export const styles = StyleSheet.create({
  utilityMenu: {
    flexDirection: 'row',
    gap: GAP,
    marginTop: 5,
  },
  utilityButton: {
    flex: 1,
    aspectRatio: 1,
    alignItems: 'center',
  },
  utilityIcon: {
    position: 'absolute',
    top: '10%',
    width: '68%',
    height: '56%',
  },
  utilityTitle: {
    position: 'absolute',
    bottom: '16%',
    maxWidth: '84%',
    color: '#f2d59a',
    fontFamily: captionFont,
    fontWeight: '500',
    textAlign: 'center',
    textShadowColor: colors.textShadow,
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
});

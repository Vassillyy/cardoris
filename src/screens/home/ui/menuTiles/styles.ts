import { StyleSheet } from 'react-native';

import { captionFont, colors } from '@/theme/design';

const GAP = 10;

export const DIVIDER_GRADIENT = {
  colors: ['transparent', '#78603b80', '#c4a575', '#c4a575', '#78603b80', 'transparent'],
  locations: [0, 0.2, 0.48, 0.52, 0.8, 1],
  start: { x: 0, y: 0.5 },
  end: { x: 1, y: 0.5 },
} as const;

export const DIAMOND_GRADIENT = {
  colors: ['#f9dfad', '#c3a16b', '#856239', '#48321b'],
  locations: [0, 0.35, 0.65, 1],
} as const;

export function getMenuTilesLayout(width: number) {
  const tileWidth = (width - 2 * GAP) / 3;
  const scale = (tileWidth / 270) * 1.06;
  const iconSize = Math.min(200, tileWidth * (0.55 / 0.81));
  const diamondSize = 5 * scale;

  return {
    icon: { width: iconSize, height: iconSize },
    title: { fontSize: 25 * scale, lineHeight: 28 * scale },
    subtitle: { fontSize: 22 * scale, lineHeight: 25 * scale },
    divider: { height: 8 * scale, marginVertical: 2 * scale },
    diamond: { width: diamondSize, height: diamondSize },
  };
}

export const styles = StyleSheet.create({
  menu: {
    flexDirection: 'row',
    gap: GAP,
  },
  button: {
    flex: 1,
    aspectRatio: 0.81,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconArea: {
    position: 'absolute',
    top: '15%',
    left: '15%',
    right: '15%',
    bottom: '30%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: { position: 'absolute', top: '70%', bottom: '10%', width: '70%', alignItems: 'center', justifyContent: 'center' },
  title: {
    color: colors.menuText,
    fontFamily: captionFont,
    letterSpacing: 0.3,
    textAlign: 'center',
    textShadowColor: colors.textShadow,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    color: colors.secondaryGoldText,
    fontFamily: captionFont,
    fontWeight: '500',
    textAlign: 'center',
    textShadowColor: colors.textShadow,
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3,
  },
  divider: { width: '82%', alignItems: 'center', justifyContent: 'center' },
  dividerLine: { position: 'absolute', width: '100%', height: 1, boxShadow: '0 1px 1px #0009' },
  diamond: { transform: [{ rotate: '45deg' }], borderWidth: 0.5, borderColor: '#c6a16b' },
});

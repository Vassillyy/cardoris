import { StyleSheet } from 'react-native';

import { getMenuColumnWidth } from '@/shared/ui';
import { captionFont, colors } from '@/theme';
import { BOTTOM_CAP, TOP_CAP } from './runeChain';

export const STARRY_CANYON = require('../../../../assets/collection/starry-canyon.png');
export const HEADER_COLORS = ['#050b20eb', '#050b20ac', 'transparent'] as const;
export const MAX_VISIBLE_ROWS = 4;
const BUTTON_RATIO = 1000 / 1148;
const TARGET_GLOBE_RATIO = 975 / 1254;

export function getCollectionLayout(
  width: number, height: number, top: number, bottom: number,
  viewport: { width: number; height: number },
) {
  const titleWidth = Math.max(144, Math.min(440, getMenuColumnWidth(width, height) - 112, width - 152));
  const titleSize = Math.min(width * 0.073, titleWidth * 0.125);
  const step = (viewport.height - bottom) / (MAX_VISIBLE_ROWS + TOP_CAP + BOTTOM_CAP);
  const buttonHeight = Math.min(step, viewport.width * 0.45 / BUTTON_RATIO);
  const buttonWidth = buttonHeight * BUTTON_RATIO;
  const labelSize = Math.min(24, buttonWidth * 0.125);
  const gridWidth = Math.min(viewport.width, buttonWidth * 2.55);
  const gridHeight = MAX_VISIBLE_ROWS * step;

  return {
    step,
    header: { paddingTop: top + 14 },
    heading: { width: titleWidth },
    title: { fontSize: titleSize },
    progress: { fontSize: Math.max(14, titleSize * 0.5) },
    worlds: { paddingTop: TOP_CAP * step },
    grid: { height: gridHeight },
    row: { width: gridWidth, height: step },
    button: (column: number) => ({ width: buttonWidth, height: buttonHeight, left: column === 0 ? 4 : -4 }),
    worldName: { fontSize: labelSize, letterSpacing: labelSize * 0.04 },
    worldCount: { fontSize: labelSize * 0.8 },
  };
}

export function getPlanetStyle(globeRatio: number) {
  return { transform: [{ scale: TARGET_GLOBE_RATIO / globeRatio }] };
}

export const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', overflow: 'hidden', backgroundColor: '#050e2b' },
  background: { position: 'absolute', width: '100%', height: '100%' },
  header: { width: '100%', alignItems: 'center', paddingBottom: 8 },
  heading: { alignItems: 'center' },
  title: {
    flexShrink: 1, fontFamily: captionFont, fontWeight: 'bold', color: '#ffe1a0',
    textShadowColor: '#743902', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 2,
  },
  progress: {
    marginTop: 2, fontFamily: captionFont, color: colors.headerText,
    textShadowColor: '#000', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 3,
  },
  worlds: { flex: 1, width: '100%', alignItems: 'center', overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  scroll: { flex: 1, width: '100%' },
  grid: { width: '100%', alignItems: 'center' },
  content: { alignItems: 'center' },
  planet: { position: 'absolute', width: '103%', left: '-1.5%', height: '90%', top: '5%' },
  worldLabel: {
    ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'space-between',
  },
  worldName: {
    fontFamily: captionFont, fontWeight: 'bold', color: '#ffe4a6', textAlign: 'center',
    textShadowColor: '#130905', textShadowOffset: { width: 0, height: 1.5 }, textShadowRadius: 2,
    includeFontPadding: false,
  },
  worldCount: {
    fontFamily: captionFont, fontWeight: 'bold', color: '#fff5d9',
    textShadowColor: '#000', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 3,
    fontVariant: ['tabular-nums'], includeFontPadding: false,
  },
  slash: { color: '#c39354' },
  limit: { color: '#efcf95' },
});

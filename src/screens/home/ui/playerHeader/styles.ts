import { StyleSheet } from 'react-native';

import { captionFont as fontFamily, colors } from '@/theme/design';


export const PROFILE_GRADIENT = {
  colors: ['#1b2735', '#0a111b', '#141a23'],
  locations: [0, 0.55, 1],
} as const;

export const PROGRESS_GRADIENT = {
  colors: ['#fff1b9', '#f4a743', '#ba681e'],
} as const;

export function getHeaderWidthStyle(width: number) {
  return { width };
}

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-between',
    alignSelf: 'center',
    marginBottom: 12,
    gap: 6,
  },
  profile: {
    width: '52%',
    maxWidth: 260,
    flexShrink: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
    gap: 4,
  },
  profilePlate: {
    position: 'absolute',
    top: 2,
    bottom: 0,
    left: '15%',
    right: 2,
    borderColor: '#6d5638',
    borderBottomColor: colors.goldBorder,
    borderWidth: 1,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 5,
    transform: [{ skewX: '-22deg' }],
  },
  profileText: { flex: 1, minWidth: 0 },
  avatar: { width: '32.4%', maxWidth: 82, aspectRatio: 1 },
  image: { width: '100%', height: '100%' },
  name: { color: colors.headerText, fontFamily, fontSize: 19, lineHeight: 22, includeFontPadding: false },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.mutedGoldDivider,
  },
  level: { color: colors.headerText, fontFamily, fontSize: 13, lineHeight: 16, includeFontPadding: false },
  progressTrack: {
    flex: 1,
    maxWidth: 76,
    height: 5,
    overflow: 'hidden',
    backgroundColor: '#201a15',
    borderRadius: 3,
    borderColor: colors.bronzeBorder,
    borderWidth: 0.5,
  },
  progressFill: { width: '80%', height: '100%' },
  currencyPanel: {
    width: '30%',
    minWidth: 104,
    maxWidth: 144,
    paddingHorizontal: 4,
    paddingVertical: 2,
    backgroundColor: '#101725ed',
    borderColor: colors.goldBorder,
    borderWidth: 1,
    borderRadius: 9,
  },
  currency: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 22,
    paddingVertical: 2,
    gap: 2,
  },
  currencyDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.mutedGoldDivider },
  currencyIcon: { width: '21%', maxWidth: 21, aspectRatio: 1 },
  amount: {
    flex: 1,
    minWidth: 0,
    color: colors.headerText,
    fontFamily,
    fontSize: 13,
    lineHeight: 16,
    includeFontPadding: false,
    fontVariant: ['tabular-nums'],
    textAlign: 'center',
  },
  plus: {
    width: '21%',
    maxWidth: 21,
    aspectRatio: 1,
    backgroundColor: '#242e3b',
    borderColor: colors.bronzeBorder,
    borderWidth: 1,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusPressed: { backgroundColor: '#4b3b24' },
  plusMark: { width: '52%', height: '52%', alignItems: 'center', justifyContent: 'center' },
  plusBar: { position: 'absolute', borderRadius: 1, backgroundColor: '#ffd897' },
  plusHorizontal: { width: '100%', height: '18%' },
  plusVertical: { width: '18%', height: '100%' },
});

import { StyleSheet } from 'react-native';

import { captionFont as fontFamily, colors } from '@/theme/design';

const PLATE_ANGLE = 22;
const panelBorder = { borderWidth: 1, borderColor: colors.goldBorder };

export const PROFILE_GRADIENT = {
  colors: ['#1b2735', '#0a111b', '#141a23'],
  locations: [0, 0.55, 1],
} as const;

export const PROGRESS_GRADIENT = {
  colors: ['#fff1b9', '#f4a743', '#ba681e'],
} as const;

export function getPlayerHeaderLayout(width: number) {
  const scale = Math.min(1, width / 380);
  const avatarSize = (Math.min(width * 0.52, 260) - 10 * scale) * 0.324;
  const avatarWidth = avatarSize * (186 / 200);
  // The 186 × 200 portrait has 18 px diagonal corners. A rotated square clips all four.
  const corner = avatarSize * (18 / 200);
  const clipSize = (avatarWidth + avatarSize - 2 * corner) / Math.SQRT2;
  const slope = Math.tan((PLATE_ANGLE * Math.PI) / 180);
  const centerInset = Math.max(avatarSize, 72 * scale) * 0.5 * slope;

  return {
    header: { width, gap: 10, marginBottom: 12 * scale },
    profile: { paddingRight: centerInset + 7 * scale, gap: 4 * scale },
    profilePlateClip: { left: (avatarSize + avatarWidth) / 2 - corner, height: avatarSize - 4 },
    avatar: { width: avatarSize },
    avatarClip: { width: clipSize, height: clipSize },
    avatarImage: { width: avatarWidth, height: avatarSize },
    nickname: { fontSize: 19 * scale, lineHeight: 22 * scale },
    levelRow: { gap: 5 * scale, top: 4 * scale, marginRight: 18 * scale * slope },
    level: { fontSize: 13 * scale, lineHeight: 16 * scale },
    progressTrack: { height: 5 * scale },
    currencyPanel: { minWidth: 104 * scale, paddingHorizontal: 4 * scale, paddingVertical: 2 * scale },
    currencyRow: { minHeight: 22 * scale, paddingVertical: 2 * scale, gap: 2 * scale },
    currencyControl: { maxWidth: 21 * scale },
    amount: { fontSize: 13 * scale, lineHeight: 16 * scale },
  };
}

export const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'stretch',
    justifyContent: 'space-between',
    alignSelf: 'center',
  },
  profile: {
    flexShrink: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
  },
  profilePlateClip: {
    position: 'absolute',
    alignSelf: 'center',
    right: 0,
    overflow: 'hidden',
  },
  profilePlate: {
    ...StyleSheet.absoluteFill,
    ...panelBorder,
    left: -2,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 5,
    transformOrigin: 'right top',
    transform: [{ skewX: `-${PLATE_ANGLE}deg` }],
  },
  profileText: { flexShrink: 1, minWidth: 0 },
  avatar: { aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  avatarClip: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    transform: [{ rotate: '45deg' }],
  },
  avatarImage: { transform: [{ rotate: '-45deg' }] },
  image: { width: '100%', height: '100%' },
  name: { color: colors.headerText, fontFamily, includeFontPadding: false },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  level: { color: colors.headerText, fontFamily, includeFontPadding: false },
  progressTrack: {
    width: 76,
    flexShrink: 1,
    overflow: 'hidden',
    backgroundColor: '#201a15',
    borderRadius: 3,
    borderColor: colors.bronzeBorder,
    borderWidth: 0.5,
  },
  progressFill: { width: '80%', height: '100%' },
  currencyPanel: {
    ...panelBorder,
    width: '30%',
    maxWidth: 144,
    backgroundColor: '#101725ed',
    borderRadius: 9,
  },
  currency: {
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencyDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.mutedGoldDivider },
  currencyIcon: { width: '21%', aspectRatio: 1 },
  amount: {
    flex: 1,
    minWidth: 0,
    color: colors.headerText,
    fontFamily,
    includeFontPadding: false,
    fontVariant: ['tabular-nums'],
    textAlign: 'center',
  },
  plus: {
    width: '21%',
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

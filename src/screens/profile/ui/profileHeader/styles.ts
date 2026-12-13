import { StyleSheet, type DimensionValue } from 'react-native';

import { captionFont, colors } from '@/theme';

export const EDIT_NICKNAME = require('../../../../../assets/profile/edit-nickname.png');
export const EXPERIENCE_GRADIENT = ['#fff8be', '#ffe078', '#d89637'] as const;
export const NICKNAME_SELECTION_COLOR = colors.bronzeBorder;

export function getHeaderStyles(width: number, height: number, progress: number) {
  const scale = Math.max(0, Math.min(width / 288, height / 90));
  const avatarSize = Math.min(width * 0.33, Math.max(0, height - 8));

  return {
    avatar: { width: avatarSize, height: avatarSize },
    nickname: { fontSize: 21 * scale, lineHeight: 24 * scale },
    nicknameSlot: { height: 24 * scale },
    level: { fontSize: 16 * scale, lineHeight: 19 * scale },
    track: { height: 10 * scale },
    fill: { width: `${Math.max(0, Math.min(1, progress)) * 100}%` as DimensionValue },
    experience: { fontSize: 12 * scale, lineHeight: 15 * scale },
    editButton: { width: width * 0.088, height: width * 0.088 },
  };
}

export const styles = StyleSheet.create({
  header: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: '5%' },
  avatarFrame: {
    borderWidth: 1.5,
    borderColor: '#f6c473',
    borderRadius: 8,
    padding: 2,
    backgroundColor: '#231708',
  },
  avatarClip: { flex: 1, overflow: 'hidden', borderRadius: 5 },
  avatarImage: { width: '100%', height: '100%', transform: [{ scale: 1.1 }] },
  details: { flex: 1, minWidth: 0, justifyContent: 'center' },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingBottom: 2,
  },
  nicknameSlot: { flex: 1, flexBasis: 0, minWidth: 0, justifyContent: 'center' },
  nickname: { color: colors.headerText, fontFamily: captionFont, fontWeight: '600', includeFontPadding: false },
  nicknameInput: {
    width: '100%',
    height: '100%',
    minWidth: 0,
    padding: 0,
    borderWidth: 0,
    borderColor: 'transparent',
    outlineWidth: 0,
    outlineStyle: 'solid',
    outlineColor: 'transparent',
    boxShadow: 'none',
    backgroundColor: 'transparent',
  },
  editButton: { flexShrink: 0 },
  level: { color: colors.headerText, fontFamily: captionFont, includeFontPadding: false },
  experienceTrack: {
    overflow: 'hidden',
    backgroundColor: '#070e19',
    borderColor: '#e6b866',
    borderWidth: 1,
    borderRadius: 9,
  },
  experienceFill: { height: '100%', borderRadius: 9 },
  experience: {
    color: colors.headerText,
    fontFamily: captionFont,
    textAlign: 'center',
    includeFontPadding: false,
  },
});

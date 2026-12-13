import { StyleSheet } from 'react-native';

import { getMenuColumnWidth } from '@/shared/ui/menuLayout';

const BACKGROUND_ASPECT_RATIO = 1448 / 1086;
const PROFILE_FRAME_ASPECT_RATIO = 1094 / 2316;
const COLLECTION_PANEL_ASPECT_RATIO = 1374 / 1202;
// Keep the header and battles panel anchored while the collection extends downward.
const COLLECTION_ANCHOR_RATIO = 1145 / 1374;
const BATTLES_PANEL_ASPECT_RATIO = 1704 / 923;
const PROFILE_INNER_WIDTH_RATIO = 0.9;
const COLLECTION_SIDE_GAP = 8;
const PANEL_GAP = 8;

export function getProfileLayout(width: number, height: number, topInset: number, leftInset: number, bottomInset: number) {
  const imageWidth = height * BACKGROUND_ASPECT_RATIO;
  const availableHeight = Math.max(0, height - topInset - bottomInset - 20);
  const frameWidth = Math.min(getMenuColumnWidth(width, height), availableHeight * PROFILE_FRAME_ASPECT_RATIO);
  const frameHeight = frameWidth / PROFILE_FRAME_ASPECT_RATIO;
  const backButtonSize = Math.min(48, Math.max(25, frameWidth * 0.14));
  const frameTop = topInset + 10 + (availableHeight - frameHeight) / 2;
  const collectionWidth = Math.max(0, frameWidth * PROFILE_INNER_WIDTH_RATIO - 2 * COLLECTION_SIDE_GAP);
  const collectionHeight = collectionWidth / COLLECTION_PANEL_ASPECT_RATIO + 10;
  const collectionTop = frameTop + frameHeight * 0.85 - collectionWidth * COLLECTION_ANCHOR_RATIO;
  const battlesHeight = collectionWidth / BATTLES_PANEL_ASPECT_RATIO;
  const battlesTop = collectionTop - PANEL_GAP - battlesHeight;
  const headerTop = frameTop + frameHeight * 0.175;

  return {
    background: { width: imageWidth, height },
    frame: { top: frameTop, width: frameWidth, height: frameHeight },
    header: {
      top: headerTop,
      width: frameWidth * 0.76,
      height: Math.max(0, battlesTop - headerTop - PANEL_GAP),
    },
    collectionPanel: {
      top: collectionTop,
      width: collectionWidth,
      height: collectionHeight,
    },
    battlesPanel: {
      top: battlesTop,
      width: collectionWidth,
      height: battlesHeight,
    },
    backButton: {
      top: topInset + 20,
      left: Math.max(leftInset + 20, (width - frameWidth) / 2),
      width: backButtonSize,
      height: backButtonSize,
    },
    backButtonHitSlop: Math.max(0, (44 - backButtonSize) / 2),
  };
}

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    overflow: 'hidden',
  },
  backButton: { position: 'absolute' },
  panelRails: { flex: 1, width: '100%', height: 0 },
  profileFrame: { position: 'absolute', alignSelf: 'center' },
});

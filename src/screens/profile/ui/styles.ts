import { StyleSheet } from 'react-native';

import { getMenuColumnWidth } from '@/shared/ui';

export const SKY_CASTLE = require('../../../../assets/profile/sky-castle.png');
export const PROFILE_FRAME = require('../../../../assets/profile/profile-frame.png');
export const PROFILE_AVATAR = require('../../../../assets/home-menu/deck-preview/hero-1.png');

export const PANEL_HEADER = require('../../../../assets/profile/panel-header.png');
export const PANEL_RAILS = require('../../../../assets/profile/panel-rails.png');
export const PANEL_FOOTER = require('../../../../assets/profile/panel-footer.png');
export const PANEL_TITLES = {
  battles: require('../../../../assets/profile/battles-title.png'),
  collection: require('../../../../assets/profile/collection-title.png'),
};

const BACKGROUND_ASPECT_RATIO = 1448 / 1086;
const PROFILE_FRAME_ASPECT_RATIO = 1094 / 2316;
const COLLECTION_PANEL_ASPECT_RATIO = 1374 / 1202;
const COLLECTION_ANCHOR_RATIO = 1145 / 1374;
const BATTLES_PANEL_ASPECT_RATIO = 1704 / 923;
const PROFILE_INNER_WIDTH_RATIO = 0.9;
const COLLECTION_SIDE_GAP = 8;
const PANEL_GAP = 8;

export function getProfileLayout(width: number, height: number, topInset: number, bottomInset: number) {
  const imageWidth = height * BACKGROUND_ASPECT_RATIO;
  const availableHeight = Math.max(0, height - topInset - bottomInset - 20);
  const frameWidth = Math.min(getMenuColumnWidth(width, height), availableHeight * PROFILE_FRAME_ASPECT_RATIO);
  const frameHeight = frameWidth / PROFILE_FRAME_ASPECT_RATIO;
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
  };
}

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    overflow: 'hidden',
  },
  panelRails: { flex: 1, width: '100%', height: 0 },
  profileFrame: { position: 'absolute', alignSelf: 'center' },
});

export function getPanelLayout(width: number, height: number) {
  const scale = Math.min(9 / 49, height / (260 + 223));
  return {
    header: { width, height: 260 * scale },
    footer: { width, height: 223 * scale },
    title: { top: 75 * scale, width: Math.min(580 * scale, width * (580 / 1704)), height: 80 * scale },
  };
}

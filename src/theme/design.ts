import { Platform } from 'react-native';

export const colors = {
  menuText: '#f2e5cc',
  secondaryGoldText: '#dfc18c',
  headerText: '#f7e9cd',
  textShadow: '#000b',
  goldBorder: '#b89561',
  bronzeBorder: '#80633c',
  mutedGoldDivider: '#92744c66',
} as const;

export const captionFont = Platform.select({
  web: 'Times New Roman, serif',
  ios: 'Times New Roman',
  default: 'serif',
});

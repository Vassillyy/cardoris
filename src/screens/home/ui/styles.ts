import { StyleSheet } from 'react-native';

export const LOADING_SPINNER_COLOR = '#ffd788';

export function getHomeLayout(width: number, height: number, logoAreaHeight: number) {
  const menuWidth = Math.min(width * 0.914, Math.max(48, (height - 40) * 0.49));
  const logoAspectRatio = 1300 / 887;
  const logoWidth = Math.max(1, Math.min(menuWidth * 0.84, logoAreaHeight * logoAspectRatio));

  return {
    menuWidth,
    logoStyle: { width: logoWidth, height: logoWidth / logoAspectRatio },
    menuStyle: { width: menuWidth },
  };
}

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: 'hidden',
    backgroundColor: '#0b1c2c',
  },
  logoArea: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: 6,
  },
  screenLayout: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    paddingVertical: 10,
  },
  playButton: {
    width: '94%',
    maxWidth: 1874,
    aspectRatio: 1874 / 839,
    alignSelf: 'center',
    marginBottom: 5,
  },
  loadingMenu: { opacity: 0 },
  loadingIndicator: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingSpinner: { transform: [{ scale: 2 }] },
  background: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
});

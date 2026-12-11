import { StyleSheet } from 'react-native';

export const imageButtonStyles = StyleSheet.create({
  pressed: { transform: [{ scale: 0.98 }] },
  frame: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
  },
});

import type { FC } from 'react';
import { Image, Pressable, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { imageButtonStyles } from '../imageButtonStyles';
import type { IBackButton } from './BackButton.types';
import { BACK_BUTTON, getBackButtonLayout } from './styles';

export const BackButton: FC<IBackButton> = ({ columnWidth, onPress }) => {
  const { width, height } = useWindowDimensions();
  const { top, left } = useSafeAreaInsets();
  const { position, hitSlop } = getBackButtonLayout(width, height, top, left, columnWidth);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Назад"
      onPress={onPress}
      hitSlop={hitSlop}
      style={({ pressed }) => [position, pressed && imageButtonStyles.pressed]}
    >
      <Image source={BACK_BUTTON} resizeMode="contain" fadeDuration={0} style={imageButtonStyles.frame} />
    </Pressable>
  );
};

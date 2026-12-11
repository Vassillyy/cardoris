import type { FC } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import { imageButtonStyles } from '@/shared/ui/imageButtonStyles';
import type { IUtilityMenu } from './UtilityMenu.types';
import { getUtilityTitleStyle, styles } from './styles';

export const UtilityMenu: FC<IUtilityMenu> = ({ buttons, frame, width, onImageSettled }) => {
  const titleStyle = getUtilityTitleStyle(width);

  return (
    <View style={styles.utilityMenu}>
      {buttons.map(({ label, icon }) => (
        <Pressable
          key={label}
          style={({ pressed }) => [styles.utilityButton, pressed && imageButtonStyles.pressed]}
        >
          <Image
            source={frame}
            resizeMode="contain"
            fadeDuration={0}
            onLoadEnd={() => onImageSettled(frame)}
            style={imageButtonStyles.frame}
          />
          <Image
            source={icon}
            resizeMode="contain"
            fadeDuration={0}
            onLoadEnd={() => onImageSettled(icon)}
            style={styles.utilityIcon}
          />
          <Text numberOfLines={1} style={[styles.utilityTitle, titleStyle]}>
            {label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

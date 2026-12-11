import type { FC } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, Text, View } from 'react-native';

import { imageButtonStyles } from '@/shared/ui/imageButtonStyles';
import type { IMenuTiles } from './MenuTiles.types';
import { DIAMOND_GRADIENT, DIVIDER_GRADIENT, getMenuTilesLayout, styles } from './styles';

export const MenuTiles: FC<IMenuTiles> = ({ tiles, width, onImageSettled }) => {
  const layout = getMenuTilesLayout(width);

  return (
    <View style={styles.menu}>
      {tiles.map(({ label, subtitle, frame, icon }) => (
        <Pressable
          key={label}
          style={({ pressed }) => [styles.button, pressed && imageButtonStyles.pressed]}
        >
          <Image
            source={frame}
            resizeMode="stretch"
            fadeDuration={0}
            onLoadEnd={() => onImageSettled(frame)}
            style={imageButtonStyles.frame}
          />
          <View style={styles.iconArea}>
            <Image
              source={icon}
              resizeMode="contain"
              fadeDuration={0}
              onLoadEnd={() => onImageSettled(icon)}
              style={layout.icon}
            />
          </View>
          <View style={styles.caption}>
            <Text numberOfLines={1} style={[styles.title, layout.title]}>
              {label.toUpperCase()}
            </Text>
            <View style={[styles.divider, layout.divider]}>
              <LinearGradient {...DIVIDER_GRADIENT} style={styles.dividerLine} />
              <LinearGradient {...DIAMOND_GRADIENT} style={[styles.diamond, layout.diamond]} />
            </View>
            <Text numberOfLines={1} style={[styles.subtitle, layout.subtitle]}>
              {subtitle}
            </Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
};

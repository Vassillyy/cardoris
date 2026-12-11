import type { FC } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, Text, View } from 'react-native';

import { BALANCES } from '../../model/config';
import type { IPlayerHeader } from './PlayerHeader.types';
import { getHeaderWidthStyle, PROFILE_GRADIENT, PROGRESS_GRADIENT, styles } from './styles';

export const PlayerHeader: FC<IPlayerHeader> = ({ avatar, width, onImageSettled }) => {
  return (
    <View style={[styles.header, getHeaderWidthStyle(width)]}>
      <View style={styles.profile}>
        <LinearGradient {...PROFILE_GRADIENT} style={styles.profilePlate} />
        <View style={styles.avatar}>
          <Image
            source={avatar}
            resizeMode="contain"
            fadeDuration={0}
            onLoadEnd={() => onImageSettled(avatar)}
            style={styles.image}
          />
        </View>
        <View style={styles.profileText}>
          <Text numberOfLines={1} style={styles.name}>
            CardorisPlayer
          </Text>
          <View style={styles.levelRow}>
            <Text style={styles.level}>Ур. 12</Text>
            <View style={styles.progressTrack}>
              <LinearGradient {...PROGRESS_GRADIENT} style={styles.progressFill} />
            </View>
          </View>
        </View>
      </View>
      <View style={styles.currencyPanel}>
        {BALANCES.map(({ name, amount, icon }, index) => (
          <View key={name} style={[styles.currency, index > 0 && styles.currencyDivider]}>
            <View style={styles.currencyIcon}>
              <Image
                source={icon}
                resizeMode="contain"
                fadeDuration={0}
                onLoadEnd={() => onImageSettled(icon)}
                style={styles.image}
              />
            </View>
            <Text numberOfLines={1} style={styles.amount}>
              {amount}
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.plus,
                pressed && styles.plusPressed,
              ]}
            >
              <View pointerEvents="none" style={styles.plusMark}>
                <View style={[styles.plusBar, styles.plusHorizontal]} />
                <View style={[styles.plusBar, styles.plusVertical]} />
              </View>
            </Pressable>
          </View>
        ))}
      </View>
    </View>
  );
};

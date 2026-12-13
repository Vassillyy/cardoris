import type { FC } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { Image, Pressable, Text, View } from 'react-native';

import { BALANCES } from '../../model/config';
import type { IPlayerHeader } from './PlayerHeader.types';
import { getPlayerHeaderLayout, PROFILE_GRADIENT, PROGRESS_GRADIENT, styles } from './styles';

export const PlayerHeader: FC<IPlayerHeader> = ({ avatar, width, onImageSettled }) => {
  const layout = getPlayerHeaderLayout(width);

  return (
    <View style={[styles.header, layout.header]}>
      <View style={[styles.profile, layout.profile]}>
        <View style={[styles.profilePlateClip, layout.profilePlateClip]}>
          <LinearGradient {...PROFILE_GRADIENT} style={styles.profilePlate} />
        </View>
        <View style={[styles.avatar, layout.avatar]}>
          <View style={[styles.avatarClip, layout.avatarClip]}>
            <Image
              source={avatar}
              resizeMode="cover"
              fadeDuration={0}
              onLoadEnd={() => onImageSettled(avatar)}
              style={[styles.avatarImage, layout.avatarImage]}
            />
          </View>
        </View>
        <View style={styles.profileText}>
          <Text numberOfLines={1} adjustsFontSizeToFit style={[styles.name, layout.nickname]}>
            CardorisPlayer
          </Text>
          <View style={[styles.levelRow, layout.levelRow]}>
            <Text style={[styles.level, layout.level]}>Ур. 12</Text>
            <View style={[styles.progressTrack, layout.progressTrack]}>
              <LinearGradient {...PROGRESS_GRADIENT} style={styles.progressFill} />
            </View>
          </View>
        </View>
      </View>
      <View style={[styles.currencyPanel, layout.currencyPanel]}>
        {BALANCES.map(({ name, amount, icon }, index) => (
          <View key={name} style={[styles.currency, layout.currencyRow, index > 0 && styles.currencyDivider]}>
            <View style={[styles.currencyIcon, layout.currencyControl]}>
              <Image
                source={icon}
                resizeMode="contain"
                fadeDuration={0}
                onLoadEnd={() => onImageSettled(icon)}
                style={styles.image}
              />
            </View>
            <Text numberOfLines={1} style={[styles.amount, layout.amount]}>
              {amount}
            </Text>
            <Pressable
              style={({ pressed }) => [
                styles.plus,
                layout.currencyControl,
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

import { LinearGradient } from 'expo-linear-gradient';
import { useState, type FC } from 'react';
import { Image, Platform, Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackButton, imageButtonStyles } from '@/shared/ui';
import { WORLDS } from '../model';
import type { ICollectionScreen } from './CollectionScreen.types';
import { RuneChain } from './runeChain';
import { getCollectionLayout, getPlanetStyle, HEADER_COLORS, MAX_VISIBLE_ROWS, STARRY_CANYON, styles } from './styles';

const WORLD_ROWS = Array.from({ length: Math.ceil(WORLDS.length / 2) }, (_, i) =>
  WORLDS.slice(i * 2, i * 2 + 2),
);
const collected = WORLDS.reduce((sum, world) => sum + world.collected, 0);
const total = WORLDS.reduce((sum, world) => sum + world.total, 0);
const formatCount = (value: number) => String(value).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');

export const CollectionScreen: FC<ICollectionScreen> = ({ navigation }) => {
  const { top, bottom } = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const [viewport, setViewport] = useState({ width, height });
  const layout = getCollectionLayout(width, height, top, bottom, viewport);

  return (
    <View style={styles.screen}>
      <Image source={STARRY_CANYON} resizeMode="cover" fadeDuration={0} style={styles.background} />
      <LinearGradient
        colors={HEADER_COLORS}
        style={[styles.header, layout.header]}
      >
        <View style={[styles.heading, layout.heading]}>
          <Text accessibilityRole="header" numberOfLines={1} adjustsFontSizeToFit
            style={[styles.title, layout.title]}>
            Коллекция
          </Text>
        </View>
        <Text style={[styles.progress, layout.progress]}>
          Собрано {formatCount(collected)} / {formatCount(total)}
        </Text>
      </LinearGradient>
      <View
        style={[styles.worlds, layout.worlds]}
        onLayout={({ nativeEvent }) => setViewport(nativeEvent.layout)}
      >
        <View style={[styles.grid, layout.grid]}>
          <RuneChain step={layout.step} />
          <ScrollView
            style={styles.scroll}
            scrollEnabled={WORLD_ROWS.length > MAX_VISIBLE_ROWS}
            pagingEnabled={Platform.OS === 'web'}
            snapToInterval={Platform.OS === 'web' ? undefined : layout.step}
            decelerationRate="fast"
            bounces={false}
            showsVerticalScrollIndicator={false}
            contentInsetAdjustmentBehavior="never"
            contentContainerStyle={styles.content}
          >
            {WORLD_ROWS.map((row) => (
              <View key={row[0].id} style={[styles.row, layout.row]}>
                {row.map((world, column) => (
                  <Pressable
                    key={world.id}
                    accessibilityRole="button"
                    accessibilityLabel={`${world.name}, осталось ${world.total - world.collected} из ${world.total}`}
                    style={({ pressed }) => [
                      layout.button(column),
                      pressed && imageButtonStyles.pressed,
                    ]}
                  >
                    <Image
                      source={world.image}
                      resizeMode="contain"
                      fadeDuration={0}
                      style={[styles.planet, getPlanetStyle(world.globeRatio)]}
                    />
                    <View style={styles.worldLabel}>
                      <Text
                        numberOfLines={1}
                        adjustsFontSizeToFit
                        style={[styles.worldName, layout.worldName]}
                      >
                        {world.name}
                      </Text>
                      <Text numberOfLines={1} style={[styles.worldCount, layout.worldCount]}>
                        {world.collected}
                        <Text style={styles.slash}> / </Text>
                        <Text style={styles.limit}>{world.total}</Text>
                      </Text>
                    </View>
                  </Pressable>
                ))}
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
      <BackButton onPress={() => navigation.goBack()} />
    </View>
  );
};

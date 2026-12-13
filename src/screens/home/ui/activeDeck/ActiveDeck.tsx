import type { FC } from 'react';
import { Image, Pressable, Text, View } from 'react-native';

import { imageButtonStyles } from '@/shared/ui/imageButtonStyles';
import type { IActiveDeck } from './ActiveDeck.types';
import { getActiveDeckLayout, styles } from './styles';

export const ActiveDeck: FC<IActiveDeck> = ({ frame, name, points, rows, width, onImageSettled }) => {
  const layout = getActiveDeckLayout(width);

  return (
    <Pressable
      style={({ pressed }) => [styles.activeDeck, pressed && imageButtonStyles.pressed]}
    >
      <Image
        source={frame}
        resizeMode="stretch"
        fadeDuration={0}
        onLoadEnd={() => onImageSettled(frame)}
        style={imageButtonStyles.frame}
      />
      <View style={[styles.activeDeckCaption, layout.caption]}>
        <Text numberOfLines={1} adjustsFontSizeToFit style={[styles.activeDeckTitle, layout.title]}>
          АКТИВНАЯ КОЛОДА
        </Text>
        <Text style={[styles.activeDeckName, layout.name]}>
          {name}
        </Text>
        <Text style={[styles.activeDeckPoints, layout.points]}>
          {points} очка
        </Text>
      </View>
      <View style={[styles.deckPreview, layout.gap]}>
        {rows.map((row) => (
          <View key={row[0]} style={[styles.deckPreviewRow, layout.gap]}>
            {row.map((card) => (
              <Image
                key={card}
                source={card}
                resizeMode="contain"
                fadeDuration={0}
                onLoadEnd={() => onImageSettled(card)}
                style={layout.card}
              />
            ))}
          </View>
        ))}
      </View>
    </Pressable>
  );
};

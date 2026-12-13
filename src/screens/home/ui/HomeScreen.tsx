import { useState, type FC } from 'react';
import { ActivityIndicator, Image, Pressable, useWindowDimensions, View } from 'react-native';

import { RootRoute } from '@/app/navigation/rootNavigator/model';
import { imageButtonStyles } from '@/shared/ui';
import type { IHomeScreen } from './HomeScreen.types';
import {
  ACTIVE_DECK_FRAME,
  CARDORIS_LOGO,
  DECK_POINTS,
  DECK_PREVIEW_ROWS,
  MENU_TILES,
  PLAY_BUTTON_IMAGE,
  SKY_KINGDOM,
  UTILITY_BUTTONS,
  UTILITY_FRAME,
  useHomeImages,
} from '../model';
import { ActiveDeck } from './activeDeck';
import { MenuTiles } from './menuTiles';
import { PlayerHeader } from './playerHeader';
import { getHomeLayout, LOADING_SPINNER_COLOR, styles } from './styles';
import { UtilityMenu } from './utilityMenu';

export const HomeScreen: FC<IHomeScreen> = ({ navigation }) => {
  const { backgroundReady, loading, settleImage } = useHomeImages();
  const [screenHeight, setScreenHeight] = useState<number>();
  const [logoAreaHeight, setLogoAreaHeight] = useState(0);
  const { width, height } = useWindowDimensions();
  const { menuWidth, logoStyle, menuStyle } = getHomeLayout(width, screenHeight ?? height, logoAreaHeight);

  return (
    <View style={styles.screen} onLayout={({ nativeEvent }) => setScreenHeight(nativeEvent.layout.height)}>
      <Image
        source={SKY_KINGDOM}
        resizeMode="cover"
        fadeDuration={0}
        onLoadEnd={() => settleImage(SKY_KINGDOM)}
        style={styles.background}
      />
      {backgroundReady && (
        <View
          pointerEvents={loading ? 'none' : 'auto'}
          style={[styles.screenLayout, loading && styles.loadingMenu]}
        >
          <PlayerHeader avatar={DECK_PREVIEW_ROWS[0][0]} width={menuWidth} onImageSettled={settleImage} />
          <View
            style={styles.logoArea}
            onLayout={({ nativeEvent }) => setLogoAreaHeight(nativeEvent.layout.height)}
          >
            <Image
              source={CARDORIS_LOGO}
              resizeMode="contain"
              fadeDuration={0}
              onLoadEnd={() => settleImage(CARDORIS_LOGO)}
              style={logoStyle}
            />
          </View>
          <View style={menuStyle}>
            <Pressable
              style={({ pressed }) => [styles.playButton, pressed && imageButtonStyles.pressed]}
            >
              <Image
                source={PLAY_BUTTON_IMAGE}
                resizeMode="contain"
                fadeDuration={0}
                onLoadEnd={() => settleImage(PLAY_BUTTON_IMAGE)}
                style={imageButtonStyles.frame}
              />
            </Pressable>
            <MenuTiles
              tiles={MENU_TILES}
              actions={{ collection: () => navigation.navigate(RootRoute.Collection) }}
              width={menuWidth}
              onImageSettled={settleImage}
            />
            <ActiveDeck
              frame={ACTIVE_DECK_FRAME}
              name="Стражи рассвета"
              points={DECK_POINTS}
              rows={DECK_PREVIEW_ROWS}
              width={menuWidth}
              onImageSettled={settleImage}
            />
            <UtilityMenu
              buttons={UTILITY_BUTTONS}
              actions={{ profile: () => navigation.navigate(RootRoute.Profile) }}
              frame={UTILITY_FRAME}
              width={menuWidth}
              onImageSettled={settleImage}
            />
          </View>
        </View>
      )}
      {loading && (
        <View style={styles.loadingIndicator}>
          <ActivityIndicator size="large" color={LOADING_SPINNER_COLOR} style={styles.loadingSpinner} />
        </View>
      )}
    </View>
  );
};

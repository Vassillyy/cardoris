/// <reference types="expo/types" />

import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, Image, Platform, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { RootNavigator } from '@/app/navigation';

const shouldPreloadImages = Platform.OS === 'android' || Platform.OS === 'ios';

async function preloadImages() {
  const imageAssets = require.context('./assets', true, /\.(png|jpe?g|webp|gif|bmp|avif|heic)$/i);

  await Promise.allSettled(
    imageAssets.keys().map(async (path) => {
      const source = Image.resolveAssetSource(imageAssets(path));
      // Native release assets are already on the device.
      if (source?.uri && /^https?:\/\//i.test(source.uri)) {
        await Image.prefetch(source.uri);
      }
    }),
  );
}

export default function App() {
  const [loading, setLoading] = useState(shouldPreloadImages);

  useEffect(() => {
    if (!shouldPreloadImages) return;

    let active = true;
    void preloadImages().finally(() => {
      if (active) setLoading(false);
    });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#ffd788" accessibilityLabel="Загрузка изображений" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0b1c2c',
  },
});

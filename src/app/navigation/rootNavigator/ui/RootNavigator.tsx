import type { FC } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { CollectionScreen, HomeScreen, ProfileScreen } from '@/screens';
import { RootRoute, type TRootStackParamList } from '../model';

const Stack = createNativeStackNavigator<TRootStackParamList>();

export const RootNavigator: FC = () => (
  <Stack.Navigator
    screenOptions={{
      headerShown: false,
      statusBarHidden: true,
      navigationBarHidden: true,
      autoHideHomeIndicator: true,
    }}
  >
    <Stack.Screen name={RootRoute.Home} component={HomeScreen} />
    <Stack.Screen name={RootRoute.Collection} component={CollectionScreen} />
    <Stack.Screen name={RootRoute.Profile} component={ProfileScreen} />
  </Stack.Navigator>
);

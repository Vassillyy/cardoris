import type { FC } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { HomeScreen } from '@/screens/home';
import { RootRoute, type TRootStackParamList } from '../model';

const Stack = createNativeStackNavigator<TRootStackParamList>();

export const RootNavigator: FC = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name={RootRoute.Home} component={HomeScreen} />
  </Stack.Navigator>
);

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootRoute, TRootStackParamList } from '@/app/navigation/rootNavigator';

import type { PANEL_TITLES } from './styles';

export interface IProfileScreen extends NativeStackScreenProps<TRootStackParamList, RootRoute.Profile> {}

export interface IProfilePanel {
  name: keyof typeof PANEL_TITLES;
  layout: { top: number; width: number; height: number };
}

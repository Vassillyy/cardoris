import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootRoute, TRootStackParamList } from '@/app/navigation/rootNavigator/model';

export interface IHomeScreen extends NativeStackScreenProps<TRootStackParamList, RootRoute.Home> {}

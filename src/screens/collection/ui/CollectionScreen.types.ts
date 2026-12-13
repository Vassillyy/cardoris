import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import type { RootRoute, TRootStackParamList } from '@/app/navigation/rootNavigator';

export interface ICollectionScreen extends NativeStackScreenProps<TRootStackParamList, RootRoute.Collection> {}

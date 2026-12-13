import type { ImageSourcePropType } from 'react-native';

export interface IWorld {
  id: string;
  name: string;
  image: ImageSourcePropType;
  globeRatio: number;
  collected: number;
  total: number;
}

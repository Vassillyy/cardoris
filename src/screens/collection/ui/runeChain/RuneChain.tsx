import type { FC } from 'react';
import { Image, View } from 'react-native';

import type { IRuneChain } from './RuneChain.types';
import { getRuneChainLayout, STAR_CHAIN, styles } from './styles';

export const RuneChain: FC<IRuneChain> = ({ step }) => {
  const layout = getRuneChainLayout(step);

  return (
    <View pointerEvents="none" style={[styles.chain, layout.chain]}>
      {layout.links.map((link) => (
        <View key={link.id} style={[styles.clip, link.clip]}>
          <Image
            source={STAR_CHAIN}
            accessible={false}
            fadeDuration={0}
            resizeMode="stretch"
            style={[styles.image, link.image]}
          />
        </View>
      ))}
    </View>
  );
};

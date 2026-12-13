import { useState, type FC } from 'react';
import { Image, Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { imageButtonStyles } from '@/shared/ui/imageButtonStyles';
import type { IProfileScreen } from './ProfileScreen.types';
import { ProfileHeader } from './profileHeader/ProfileHeader';
import { getProfileLayout, styles } from './styles';

const SKY_CASTLE = require('../../../../assets/profile/sky-castle.png');
const BACK_BUTTON = require('../../../../assets/profile/back-button.png');
const PROFILE_FRAME = require('../../../../assets/profile/profile-frame.png');
const PROFILE_AVATAR = require('../../../../assets/home-menu/deck-preview/hero-1.png');

const PANEL_HEADER = require('../../../../assets/profile/panel-header.png');
const PANEL_RAILS = require('../../../../assets/profile/panel-rails.png');
const PANEL_FOOTER = require('../../../../assets/profile/panel-footer.png');
const PANEL_TITLES = {
  battles: require('../../../../assets/profile/battles-title.png'),
  collection: require('../../../../assets/profile/collection-title.png'),
};

// Both words use the same typeface with a 49 px cap height in the source.
const TITLE_SCALE = 9 / 49;

function ProfilePanel({
  name,
  layout,
}: {
  name: keyof typeof PANEL_TITLES;
  layout: { top: number; width: number; height: number };
}) {
  const scale = Math.min(TITLE_SCALE, layout.height / (260 + 223));
  const titleWidth = Math.min(580 * scale, layout.width * (580 / 1704));

  return (
    <View style={[styles.profileFrame, layout]}>
      <Image source={PANEL_HEADER} resizeMode="stretch" fadeDuration={0} style={{ width: layout.width, height: 260 * scale }} />
      <Image source={PANEL_RAILS} resizeMode="stretch" fadeDuration={0} style={styles.panelRails} />
      <Image source={PANEL_FOOTER} resizeMode="stretch" fadeDuration={0} style={{ width: layout.width, height: 223 * scale }} />
      <Image
        source={PANEL_TITLES[name]}
        resizeMode="stretch"
        fadeDuration={0}
        style={[styles.profileFrame, { top: 75 * scale, width: titleWidth, height: 80 * scale }]}
      />
    </View>
  );
}

export const ProfileScreen: FC<IProfileScreen> = ({ navigation }) => {
  const window = useWindowDimensions();
  const [screenSize, setScreenSize] = useState<{ width: number; height: number }>();
  const [nickname, setNickname] = useState('CardorisPlayer');
  const { width, height } = screenSize ?? window;
  const { top, left, bottom } = useSafeAreaInsets();
  const layout = getProfileLayout(width, height, top, left, bottom);

  return (
    <View style={styles.screen} onLayout={({ nativeEvent }) => setScreenSize(nativeEvent.layout)}>
      <Image source={SKY_CASTLE} resizeMode="contain" fadeDuration={0} style={layout.background} />
      <Image
        source={PROFILE_FRAME}
        resizeMode="contain"
        resizeMethod="none"
        fadeDuration={0}
        style={[styles.profileFrame, layout.frame]}
      />
      <View style={[styles.profileFrame, layout.header]}>
        <ProfileHeader
          avatar={PROFILE_AVATAR}
          nickname={nickname}
          onNicknameChange={setNickname}
          level={12}
          experience={7840}
          nextLevelExperience={10000}
          width={layout.header.width}
          height={layout.header.height}
        />
      </View>
      <ProfilePanel name="battles" layout={layout.battlesPanel} />
      <ProfilePanel name="collection" layout={layout.collectionPanel} />
      <Pressable
        onPress={() => navigation.goBack()}
        hitSlop={layout.backButtonHitSlop}
        style={({ pressed }) => [styles.backButton, layout.backButton, pressed && imageButtonStyles.pressed]}
      >
        <Image source={BACK_BUTTON} resizeMode="contain" fadeDuration={0} style={imageButtonStyles.frame} />
      </Pressable>
    </View>
  );
};

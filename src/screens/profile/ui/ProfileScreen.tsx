import { useState, type FC } from 'react';
import { Image, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BackButton } from '@/shared/ui';
import type { IProfilePanel, IProfileScreen } from './ProfileScreen.types';
import { ProfileHeader } from './profileHeader';
import {
  getPanelLayout, getProfileLayout, PANEL_FOOTER, PANEL_HEADER, PANEL_RAILS, PANEL_TITLES,
  PROFILE_AVATAR, PROFILE_FRAME, SKY_CASTLE, styles,
} from './styles';

const ProfilePanel: FC<IProfilePanel> = ({ name, layout }) => {
  const panel = getPanelLayout(layout.width, layout.height);

  return (
    <View style={[styles.profileFrame, layout]}>
      <Image source={PANEL_HEADER} resizeMode="stretch" fadeDuration={0} style={panel.header} />
      <Image source={PANEL_RAILS} resizeMode="stretch" fadeDuration={0} style={styles.panelRails} />
      <Image source={PANEL_FOOTER} resizeMode="stretch" fadeDuration={0} style={panel.footer} />
      <Image
        source={PANEL_TITLES[name]}
        resizeMode="stretch"
        fadeDuration={0}
        style={[styles.profileFrame, panel.title]}
      />
    </View>
  );
};

export const ProfileScreen: FC<IProfileScreen> = ({ navigation }) => {
  const window = useWindowDimensions();
  const [screenSize, setScreenSize] = useState<{ width: number; height: number }>();
  const [nickname, setNickname] = useState('CardorisPlayer');
  const { width, height } = screenSize ?? window;
  const { top, bottom } = useSafeAreaInsets();
  const layout = getProfileLayout(width, height, top, bottom);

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
      <BackButton columnWidth={layout.frame.width} onPress={() => navigation.goBack()} />
    </View>
  );
};

import { useState, type FC } from 'react';
import { Image, Pressable, Text, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { imageButtonStyles } from '@/shared/ui/imageButtonStyles';
import type { IProfileHeader } from './ProfileHeader.types';
import { EXPERIENCE_GRADIENT, getHeaderStyles, NICKNAME_SELECTION_COLOR, styles } from './styles';

const formatExperience = new Intl.NumberFormat('ru-RU');
const EDIT_NICKNAME = require('../../../../../assets/profile/edit-nickname.png');

export const ProfileHeader: FC<IProfileHeader> = ({
  avatar, nickname, onNicknameChange, level, experience, nextLevelExperience, width, height,
}) => {
  const [draft, setDraft] = useState<string>();
  const layout = getHeaderStyles(width, height, experience / nextLevelExperience);

  return (
    <View style={styles.header}>
      <View style={[styles.avatarFrame, layout.avatar]}>
        <View style={styles.avatarClip}>
          <Image
            source={avatar}
            resizeMode="cover"
            fadeDuration={0}
            style={styles.avatarImage}
          />
        </View>
      </View>
      <View style={styles.details}>
        <View style={styles.nameRow}>
          <View style={[styles.nicknameSlot, layout.nicknameSlot]}>
            {draft === undefined ? (
              <Text numberOfLines={1} style={[styles.nickname, layout.nickname]}>{nickname}</Text>
            ) : (
              <TextInput
                autoFocus
                submitBehavior="blurAndSubmit"
                underlineColorAndroid="transparent"
                selectionColor={NICKNAME_SELECTION_COLOR}
                value={draft}
                onChangeText={setDraft}
                onBlur={() => {
                  const nextNickname = draft.trim();
                  if (nextNickname) onNicknameChange(nextNickname);
                  setDraft(undefined);
                }}
                style={[styles.nickname, layout.nickname, styles.nicknameInput]}
              />
            )}
          </View>
          <Pressable
            disabled={draft !== undefined}
            onPress={() => setDraft(nickname)}
            hitSlop={6}
            style={({ pressed }) => [styles.editButton, layout.editButton, pressed && imageButtonStyles.pressed]}
          >
            <Image
              source={EDIT_NICKNAME}
              resizeMode="contain"
              fadeDuration={0}
              style={imageButtonStyles.frame}
            />
          </Pressable>
        </View>
        <Text style={[styles.level, layout.level]}>Ур. {level}</Text>
        <View style={[styles.experienceTrack, layout.track]}>
          <LinearGradient colors={EXPERIENCE_GRADIENT} style={[styles.experienceFill, layout.fill]} />
        </View>
        <Text style={[styles.experience, layout.experience]}>
          {formatExperience.format(experience)} / {formatExperience.format(nextLevelExperience)}
        </Text>
      </View>
    </View>
  );
};

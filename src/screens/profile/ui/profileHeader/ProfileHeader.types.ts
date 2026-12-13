export interface IProfileHeader {
  avatar: number;
  nickname: string;
  onNicknameChange: (nickname: string) => void;
  level: number;
  experience: number;
  nextLevelExperience: number;
  width: number;
  height: number;
}

export interface IUtilityMenu {
  buttons: readonly { label: string; icon: number }[];
  frame: number;
  width: number;
  onImageSettled: (source: number) => void;
}

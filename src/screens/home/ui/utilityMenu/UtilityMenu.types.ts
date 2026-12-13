export interface IUtilityMenu {
  buttons: readonly { id: string; label: string; icon: number }[];
  actions: Readonly<Partial<Record<string, () => void>>>;
  frame: number;
  width: number;
  onImageSettled: (source: number) => void;
}

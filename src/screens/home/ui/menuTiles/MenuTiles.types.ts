export interface IMenuTiles {
  tiles: readonly { label: string; subtitle: string; frame: number; icon: number }[];
  width: number;
  onImageSettled: (source: number) => void;
}

export interface IMenuTiles {
  actions: Partial<Record<string, () => void>>;
  tiles: readonly { id: string; label: string; subtitle: string; frame: number; icon: number }[];
  width: number;
  onImageSettled: (source: number) => void;
}

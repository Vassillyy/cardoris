export interface IActiveDeck {
  frame: number;
  name: string;
  points: number;
  rows: readonly (readonly number[])[];
  width: number;
  onImageSettled: (source: number) => void;
}

export function getMenuColumnWidth(width: number, height: number) {
  return Math.min(width * 0.914, Math.max(48, (height - 40) * 0.49));
}

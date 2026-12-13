import { getMenuColumnWidth } from '../menuLayout';

export const BACK_BUTTON = require('../../../../assets/profile/back-button.png');

export function getBackButtonLayout(width: number, height: number, top: number, left: number, columnWidth?: number) {
  const contentWidth = columnWidth ?? getMenuColumnWidth(width, height);
  const size = Math.min(48, Math.max(25, contentWidth * 0.14));
  const position = {
    position: 'absolute' as const,
    top: top + 20,
    left: Math.max(left + 20, (width - contentWidth) / 2),
    width: size,
    height: size,
  };

  return { position, hitSlop: Math.max(0, (44 - size) / 2) };
}

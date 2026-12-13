export const ACTIVE_DECK_FRAME = require('../../../../assets/home-menu/active-deck-frame.png');
export const PLAY_BUTTON_IMAGE = require('../../../../assets/home-menu/play-button.png');
export const CARDORIS_LOGO = require('../../../../assets/home-menu/cardoris-logo.png');
export const SKY_KINGDOM = require('../../../../assets/home-menu/sky-kingdom-panorama.png');
export const UTILITY_FRAME = require('../../../../assets/home-menu/utility-frame.png');
export const DECK_POINTS = 24;
export const DECK_PREVIEW_ROWS = [
  [
    require('../../../../assets/home-menu/deck-preview/hero-1.png'),
    require('../../../../assets/home-menu/deck-preview/hero-2.png'),
    require('../../../../assets/home-menu/deck-preview/hero-3.png'),
    require('../../../../assets/home-menu/deck-preview/hero-4.png'),
    require('../../../../assets/home-menu/deck-preview/hero-5.png'),
    require('../../../../assets/home-menu/deck-preview/hero-6.png'),
  ],
  [
    require('../../../../assets/home-menu/deck-preview/hero-7.png'),
    require('../../../../assets/home-menu/deck-preview/hero-8.png'),
    require('../../../../assets/home-menu/deck-preview/hero-9.png'),
    require('../../../../assets/home-menu/deck-preview/hero-10.png'),
    require('../../../../assets/home-menu/deck-preview/hero-11.png'),
    require('../../../../assets/home-menu/deck-preview/hero-12.png'),
  ],
];

export const UTILITY_BUTTONS = [
  { id: 'quests', label: 'Задания', icon: require('../../../../assets/home-menu/quests-icon.png') },
  { id: 'friends', label: 'Друзья', icon: require('../../../../assets/home-menu/friends-icon.png') },
  { id: 'market', label: 'Рынок', icon: require('../../../../assets/home-menu/market-icon.png') },
  { id: 'profile', label: 'Профиль', icon: require('../../../../assets/home-menu/profile-icon.png') },
];

export const MENU_TILES = [
  {
    id: 'collection',
    label: 'Коллекция', subtitle: '24 / 2 500',
    frame: require('../../../../assets/home-menu/collection-frame.png'),
    icon: require('../../../../assets/home-menu/collection-icon.png'),
  },
  {
    id: 'decks',
    label: 'Колоды', subtitle: '1 / 10',
    frame: require('../../../../assets/home-menu/decks-frame.png'),
    icon: require('../../../../assets/home-menu/decks-icon.png'),
  },
  {
    id: 'packs',
    label: 'Магазин', subtitle: '1 доступен',
    frame: require('../../../../assets/home-menu/packs-frame.png'),
    icon: require('../../../../assets/home-menu/packs-icon.png'),
  },
];

export const BALANCES = [
  { name: 'Кристаллы', amount: '12 480', icon: require('../../../../assets/home-menu/crystal-icon.png') },
  { name: 'Золото', amount: '256 700', icon: require('../../../../assets/home-menu/coin-icon.png') },
];

export const HOME_IMAGES: ReadonlySet<number> = new Set([
  SKY_KINGDOM,
  CARDORIS_LOGO,
  PLAY_BUTTON_IMAGE,
  ACTIVE_DECK_FRAME,
  UTILITY_FRAME,
  ...MENU_TILES.flatMap(({ frame, icon }) => [frame, icon]),
  ...UTILITY_BUTTONS.map(({ icon }) => icon),
  ...BALANCES.map(({ icon }) => icon),
  ...DECK_PREVIEW_ROWS.flat(),
]);

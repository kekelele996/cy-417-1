export enum SpotCategory {
  NATURE = 'nature',
  CULTURE = 'culture',
  FOOD = 'food',
  ENTERTAINMENT = 'entertainment',
  ACCOMMODATION = 'accommodation',
}
export const SPOT_CATEGORY_OPTIONS = [
  { label: '自然风光', value: SpotCategory.NATURE },
  { label: '人文历史', value: SpotCategory.CULTURE },
  { label: '美食购物', value: SpotCategory.FOOD },
  { label: '娱乐休闲', value: SpotCategory.ENTERTAINMENT },
  { label: '特色住宿', value: SpotCategory.ACCOMMODATION },
];
export const SPOT_CATEGORY_MAP_STYLE: Record<SpotCategory, string> = {
  [SpotCategory.NATURE]: 'green',
  [SpotCategory.CULTURE]: 'gold',
  [SpotCategory.FOOD]: 'red',
  [SpotCategory.ENTERTAINMENT]: 'purple',
  [SpotCategory.ACCOMMODATION]: 'blue',
};
export const SPOT_CATEGORY_TAG_TYPE: Record<SpotCategory, '' | 'success' | 'warning' | 'danger' | 'info'> = {
  [SpotCategory.NATURE]: 'success',
  [SpotCategory.CULTURE]: 'warning',
  [SpotCategory.FOOD]: 'danger',
  [SpotCategory.ENTERTAINMENT]: '',
  [SpotCategory.ACCOMMODATION]: 'info',
};


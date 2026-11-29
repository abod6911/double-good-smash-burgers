export type Stage =
  | 'HERO_CLOSED'
  | 'BUILDING'
  | 'RECEIPT_REVIEW'
  | 'CHECKOUT_MODAL';

export type IngredientId =
  | 'bottom-bun'
  | 'smash-patty'
  | 'cheddar-cheese'
  | 'lettuce'
  | 'tomatoes'
  | 'pickles'
  | 'red-onions'
  | 'top-bun';

export type SauceId = 'house-sauce' | 'ketchup' | 'garlic-aioli';

export type SideId = 'classic-fries' | 'curly-fries' | 'onion-rings';

export type LayerCategory = 'bun' | 'patty' | 'cheese' | 'topping' | 'sauce';

export interface BurgerLayer {
  uid: string;
  itemId: IngredientId | SauceId;
  name: string;
  price: number;
  category: LayerCategory;
  thickness: number;
  rotation: number;
  sauceColor?: string;
  sauceHighlight?: string;
}

export interface IngredientDefinition {
  id: IngredientId;
  name: string;
  subtitle: string;
  price: number;
  category: LayerCategory;
  thickness: number;
  imageUrl?: string;
}

export interface SauceDefinition {
  id: SauceId;
  name: string;
  shortName: string;
  price: number;
  bottleColor: string;
  bottleShade: string;
  nozzleColor: string;
  drizzleColor: string;
  drizzleHighlight: string;
  imageUrl?: string;
}

export interface SideDefinition {
  id: SideId;
  name: string;
  price: number;
  imageUrl?: string;
}

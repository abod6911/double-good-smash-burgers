import {
  IngredientDefinition,
  IngredientId,
  SauceDefinition,
  SauceId,
  SideDefinition,
  SideId,
} from '../types/burger';

export const BRAND_COLORS = {
  mustard: '#F7C631',
  mustardHighlight: '#FBD85D',
  mustardShadow: '#DDA518',
  cobalt: '#1B43E6',
  cobaltHover: '#1435B8',
  tomatoRed: '#E8382A',
  waxPaper: '#FAF7F0',
  charcoal: '#1C1815',
} as const;

export const INGREDIENTS: IngredientDefinition[] = [
  {
    id: 'bottom-bun',
    name: 'Bottom Bun',
    subtitle: 'Toasted Brioche',
    price: 1.5,
    category: 'bun',
    thickness: 14,
  },
  {
    id: 'tomatoes',
    name: 'Tomatoes',
    subtitle: 'Vine Ripened',
    price: 0.5,
    category: 'topping',
    thickness: 8,
  },
  {
    id: 'smash-patty',
    name: 'Smash Patty',
    subtitle: 'Crispy-Edged Beef',
    price: 3.5,
    category: 'patty',
    thickness: 18,
  },
  {
    id: 'lettuce',
    name: 'Lettuce',
    subtitle: 'Crisp Green Leaf',
    price: 0.5,
    category: 'topping',
    thickness: 9,
  },
  {
    id: 'cheddar-cheese',
    name: 'Cheddar Cheese',
    subtitle: 'Melted Aged',
    price: 1.0,
    category: 'cheese',
    thickness: 6,
  },
  {
    id: 'pickles',
    name: 'Pickles',
    subtitle: 'Crinkle-Cut Dill',
    price: 0.5,
    category: 'topping',
    thickness: 7,
  },
  {
    id: 'top-bun',
    name: 'Top Bun',
    subtitle: 'Sesame Crown',
    price: 1.5,
    category: 'bun',
    thickness: 22,
  },
  {
    id: 'red-onions',
    name: 'Red Onions',
    subtitle: 'Crisp Rings',
    price: 0.5,
    category: 'topping',
    thickness: 7,
  },
];

export const INGREDIENT_MAP: Record<IngredientId, IngredientDefinition> =
  INGREDIENTS.reduce(
    (acc, item) => {
      acc[item.id] = item;
      return acc;
    },
    {} as Record<IngredientId, IngredientDefinition>
  );

export const SAUCES: SauceDefinition[] = [
  {
    id: 'house-sauce',
    name: 'House Burger Sauce',
    shortName: 'House Sauce',
    price: 0.75,
    bottleColor: '#F39C2B',
    bottleShade: '#D17B12',
    nozzleColor: '#F59E0B',
    drizzleColor: '#F29A2E',
    drizzleHighlight: '#FFD68A',
  },
  {
    id: 'ketchup',
    name: 'Classic Ketchup',
    shortName: 'Ketchup',
    price: 0.75,
    bottleColor: '#E8382A',
    bottleShade: '#B92216',
    nozzleColor: '#E8382A',
    drizzleColor: '#DF2E20',
    drizzleHighlight: '#FF8A80',
  },
  {
    id: 'garlic-aioli',
    name: 'Garlic Aioli',
    shortName: 'Garlic Aioli',
    price: 0.75,
    bottleColor: '#F5E7B8',
    bottleShade: '#DFC98A',
    nozzleColor: '#1B43E6',
    drizzleColor: '#F4E5AE',
    drizzleHighlight: '#FFFDF5',
  },
];

export const SAUCE_MAP: Record<SauceId, SauceDefinition> = SAUCES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SauceId, SauceDefinition>
);

export const SIDES: SideDefinition[] = [
  {
    id: 'classic-fries',
    name: 'Classic Fries',
    price: 4.0,
  },
  {
    id: 'curly-fries',
    name: 'Curly Fries',
    price: 5.0,
  },
  {
    id: 'onion-rings',
    name: 'Onion Rings',
    price: 5.5,
  },
];

export const SIDE_MAP: Record<SideId, SideDefinition> = SIDES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<SideId, SideDefinition>
);

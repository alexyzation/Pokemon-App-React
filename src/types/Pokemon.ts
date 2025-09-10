export interface RegionalEntry {
  region: string;
  regionalNumber: number;
}

export enum EffectivenessType {
  SUPER_EFFECTIVE = 'SUPER_EFFECTIVE',
  NOT_VERY_EFFECTIVE = 'NOT_VERY_EFFECTIVE',
  NO_EFFECT = 'NO_EFFECT'
}

export interface Pokemon {
  id: string;
  nationalNumber: number;
  name: string;
  description: string;
  types: PokemonType[];
  originRegion: string;
  regionalEntries: RegionalEntry[];
  weaknesses: Record<PokemonType, EffectivenessType>;
  resistances: Record<PokemonType, EffectivenessType>;
}

export enum PokemonType {
  NORMAL = 'NORMAL',
  FIRE = 'FIRE',
  WATER = 'WATER',
  ELECTRIC = 'ELECTRIC',
  GRASS = 'GRASS',
  ICE = 'ICE',
  FIGHTING = 'FIGHTING',
  POISON = 'POISON',
  GROUND = 'GROUND',
  FLYING = 'FLYING',
  PSYCHIC = 'PSYCHIC',
  BUG = 'BUG',
  ROCK = 'ROCK',
  GHOST = 'GHOST',
  DRAGON = 'DRAGON',
  DARK = 'DARK',
  STEEL = 'STEEL',
  FAIRY = 'FAIRY'
}

export type Rarity = 'Common' | 'Uncommon' | 'Rare' | 'Very Rare' | 'Legendary' | 'Artifact';
export type Genre = 'Fantasy' | 'Sci-Fantasy';
export type WeaponCategory = 'Simple' | 'Martial' | 'Exotic' | 'Salvage' | 'Functioning' | 'Advanced';

export interface Weapon {
    id: string;
    name: string;
    category: WeaponCategory;
    type: 'Melee' | 'Ranged' | 'Thrown' | 'Ammunition'; // Added Ammunition just in case
    cost: string;
    damage: string;
    critical: string;
    range?: string;
    weight: string;
    damageType: string;
    special?: string[];
    source: string;
    description: string;
    level: number;
    rarity: Rarity;
    genre: Genre;
}

import type { Menu, Profile, RankedDish, Taste } from './index';
export declare const AXES: (keyof Taste)[];
export declare function matchScore(profile: Partial<Profile>, taste: Taste): number;
export declare function rankDishes(menus: Menu[], profile: Profile, limit?: number): RankedDish[];
export declare function profileName(p: Partial<Profile>): string;

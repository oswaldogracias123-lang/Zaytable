export interface Taste {
  spice: number;
  sweet: number;
  tangy: number;
  rich: number;
  fresh: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  veg: boolean;
  popular?: boolean;
  model?: string;
  description: string;
  taste: Taste;
}

export interface Menu {
  slug: string;
  name: string;
  cuisine: string;
  district: string;
  hours: string;
  accent: string;
  cover: string;
  categories: string[];
  items: MenuItem[];
}

export interface Profile extends Taste {
  vegOnly?: boolean;
}

export interface RankedDish extends MenuItem {
  restaurant: string;
  slug: string;
  match: number;
}

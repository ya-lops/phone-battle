export type BrandId =
  | 'nokia'
  | 'motorola'
  | 'sony-ericsson'
  | 'siemens'
  | 'samsung'
  | 'blackberry'
  | 'lg'
  | 'ericsson'
  | 'alcatel'
  | 'fly'
  | 'philips'
  | 'sagem'
  | 'panasonic'
  | 'palm'
  | 'htc';

export interface PhoneSpecs {
  display: string;
  battery: string;
  highlight: string;
}

export interface Phone {
  id: string;
  name: string;
  brand: BrandId;
  brandName: string;
  year: number;
  formFactor: string;
  image: string;
  license: string;
  tagline: string;
  specs: PhoneSpecs;
  launchPriceUsd?: number;
}

export interface RoundRecord {
  round: number;
  winner: Phone;
  losers: Phone[];
  streakAfter: number;
}

export interface LeaderboardEntry {
  phoneId: string;
  championships: number;
  roundWins: number;
  roundLosses: number;
  bestStreak: number;
  lastPlayedAt: number;
}

export type LeaderboardMap = Record<string, LeaderboardEntry>;

export type GameMode = 'classic' | 'hard';

export type BrandScope = 'all' | BrandId;

export type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER' | 'LEADERBOARD';

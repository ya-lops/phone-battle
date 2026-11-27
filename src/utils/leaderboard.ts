import type { LeaderboardEntry, LeaderboardMap, Phone } from '../types/phone';

const STORAGE_KEY = 'retro_keypad_battle_leaderboard_v1';

export interface RankedPhoneRow {
  phone: Phone;
  entry: LeaderboardEntry;
  totalRounds: number;
  winRate: number;
}

export function loadLeaderboard(): LeaderboardMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed as LeaderboardMap;
  } catch {
    return {};
  }
}

function saveLeaderboard(data: LeaderboardMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function recordRoundOutcome(
  current: LeaderboardMap,
  winnerId: string,
  loserIds: string[],
  streakAfter: number,
  isChampionship: boolean,
): LeaderboardMap {
  const now = Date.now();
  const next: LeaderboardMap = { ...current };

  const prevWinner: LeaderboardEntry = next[winnerId] ?? {
    phoneId: winnerId,
    championships: 0,
    roundWins: 0,
    roundLosses: 0,
    bestStreak: 0,
    lastPlayedAt: now,
  };

  next[winnerId] = {
    ...prevWinner,
    championships: prevWinner.championships + (isChampionship ? 1 : 0),
    roundWins: prevWinner.roundWins + 1,
    bestStreak: Math.max(prevWinner.bestStreak, streakAfter),
    lastPlayedAt: now,
  };

  for (const loserId of loserIds) {
    const prevLoser: LeaderboardEntry = next[loserId] ?? {
      phoneId: loserId,
      championships: 0,
      roundWins: 0,
      roundLosses: 0,
      bestStreak: 0,
      lastPlayedAt: now,
    };
    next[loserId] = {
      ...prevLoser,
      roundLosses: prevLoser.roundLosses + 1,
      lastPlayedAt: now,
    };
  }

  saveLeaderboard(next);
  return next;
}

export function resetLeaderboardStorage(): LeaderboardMap {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return {};
}

export function getRankedLeaderboard(
  stats: LeaderboardMap,
  phones: Phone[],
): RankedPhoneRow[] {
  const phoneById = new Map(phones.map((p) => [p.id, p]));
  const rows: RankedPhoneRow[] = [];

  for (const entry of Object.values(stats)) {
    const phone = phoneById.get(entry.phoneId);
    if (!phone) continue;
    const totalRounds = entry.roundWins + entry.roundLosses;
    if (totalRounds === 0 && entry.championships === 0) continue;
    const winRate = totalRounds > 0 ? Math.round((entry.roundWins / totalRounds) * 100) : 0;
    rows.push({ phone, entry, totalRounds, winRate });
  }

  rows.sort((a, b) => {
    if (b.entry.championships !== a.entry.championships) {
      return b.entry.championships - a.entry.championships;
    }
    if (b.entry.roundWins !== a.entry.roundWins) {
      return b.entry.roundWins - a.entry.roundWins;
    }
    if (b.winRate !== a.winRate) {
      return b.winRate - a.winRate;
    }
    if (b.entry.bestStreak !== a.entry.bestStreak) {
      return b.entry.bestStreak - a.entry.bestStreak;
    }
    return a.phone.name.localeCompare(b.phone.name);
  });

  return rows;
}

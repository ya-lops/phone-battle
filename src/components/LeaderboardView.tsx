import { useMemo, useState } from 'react';
import { ArrowLeft, Play, RotateCcw, Smartphone, Trash2, Trophy } from 'lucide-react';
import type { BrandId, GameMode } from '../types/phone';
import type { RankedPhoneRow } from '../utils/leaderboard';
import { formatRub, formatUsd, getPhonePricing, USD_TO_RUB } from '../utils/pricing';
import { BrandLogo } from './BrandLogo';

interface LeaderboardViewProps {
  rows: RankedPhoneRow[];
  totalCatalogCount: number;
  selectedMode: GameMode;
  onReset: () => void;
  onStartGame: (mode: GameMode) => void;
  onBack: () => void;
}

type BrandFilter =
  | 'all'
  | 'nokia'
  | 'sony-ericsson'
  | 'motorola'
  | 'siemens'
  | 'samsung'
  | 'lg'
  | 'ericsson'
  | 'alcatel'
  | 'fly'
  | 'other';

const MAIN_BRANDS = new Set<BrandId>([
  'nokia',
  'sony-ericsson',
  'motorola',
  'siemens',
  'samsung',
  'lg',
  'ericsson',
  'alcatel',
  'fly',
]);

const FILTER_OPTIONS: { id: BrandFilter; label: string }[] = [
  { id: 'all', label: 'Все' },
  { id: 'nokia', label: 'Nokia' },
  { id: 'sony-ericsson', label: 'Sony Ericsson' },
  { id: 'motorola', label: 'Motorola' },
  { id: 'siemens', label: 'Siemens' },
  { id: 'samsung', label: 'Samsung' },
  { id: 'lg', label: 'LG' },
  { id: 'ericsson', label: 'Ericsson' },
  { id: 'alcatel', label: 'Alcatel' },
  { id: 'fly', label: 'Fly' },
  { id: 'other', label: 'Другие' },
];

export function LeaderboardView({
  rows,
  totalCatalogCount,
  selectedMode,
  onReset,
  onStartGame,
  onBack,
}: LeaderboardViewProps) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [brandFilter, setBrandFilter] = useState<BrandFilter>('all');

  const totalTournaments = useMemo(
    () => rows.reduce((sum, r) => sum + r.entry.championships, 0),
    [rows],
  );

  const filteredRows = useMemo(() => {
    if (brandFilter === 'all') return rows;
    if (brandFilter === 'other') {
      return rows.filter((r) => !MAIN_BRANDS.has(r.phone.brand));
    }
    return rows.filter((r) => r.phone.brand === brandFilter);
  }, [brandFilter, rows]);

  const handleConfirmReset = () => {
    onReset();
    setConfirmingReset(false);
    setBrandFilter('all');
  };

  return (
    <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Header panel */}
      <section className="rounded-xl bg-[#1D2228] border border-[#303842] p-6 space-y-5">
        <div className="lcd-screen rounded-md px-4 py-2.5 border border-[#2C3812] flex flex-wrap items-center justify-between gap-3 font-mono text-xs font-bold tabular-nums">
          <span className="inline-flex items-center gap-2">
            <Trophy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>ТАБЛИЦА ЛИДЕРОВ · ЛОКАЛЬНЫЙ РЕЙТИНГ</span>
          </span>
          <span>
            ТУРНИРОВ: {totalTournaments} · В РЕЙТИНГЕ: {rows.length} ИЗ {totalCatalogCount}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-3xl text-[#F2F5F2]">
              Телефоны-лидеры
            </h1>
            <p className="text-sm text-[#9AA6B2]">
              Статистика сохраняется в браузере после каждого раунда и финала турнира.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBack}
              className="min-h-[42px] inline-flex items-center gap-2 rounded-lg bg-[#252C34] hover:bg-[#2F3842] border border-[#3A4450] px-4 py-2 text-xs font-medium text-[#E2E8F0] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BBC0F]"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Назад</span>
            </button>

            {rows.length > 0 && !confirmingReset && (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="min-h-[42px] inline-flex items-center gap-2 rounded-lg bg-[#2A1E20] hover:bg-[#3A2427] border border-[#5B2E34] px-4 py-2 text-xs font-medium text-[#F5B4BC] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F87171]"
              >
                <Trash2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Сбросить лидеров</span>
              </button>
            )}
          </div>
        </div>

        {/* Inline accessible reset confirmation banner */}
        {confirmingReset && (
          <div
            role="alertdialog"
            aria-labelledby="reset-confirm-title"
            className="rounded-lg bg-[#2A1D1F] border border-[#7F323B] px-5 py-4 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="space-y-0.5">
              <div id="reset-confirm-title" className="text-sm font-semibold text-[#FDE8EA]">
                Сбросить таблицу лидеров?
              </div>
              <p className="text-xs text-[#E5B8BE]">
                Все титулы, победы и рекорды серий в этом браузере будут удалены без возможности
                восстановления.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="min-h-[40px] rounded-lg bg-[#252C34] hover:bg-[#2F3842] border border-[#3E4855] px-4 py-2 text-xs font-medium text-[#E2E8F0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Отмена
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg bg-[#C93645] hover:bg-[#DC3F4F] px-4 py-2 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Да, сбросить</span>
              </button>
            </div>
          </div>
        )}

        {/* Interactive brand filter bar when rows exist */}
        {rows.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#2A313A]">
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBrandFilter(opt.id)}
                className={`min-h-[36px] px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  brandFilter === opt.id
                    ? 'bg-[#9BBC0F] text-[#142006] font-bold'
                    : 'bg-[#161A1E] text-[#A9B4BF] hover:text-[#EDF1ED] hover:bg-[#252C34]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Leaderboard table or empty state */}
      {rows.length === 0 ? (
        <section className="rounded-xl bg-[#1D2228] border border-[#303842] px-6 py-14 text-center space-y-5">
          <div className="mx-auto h-14 w-14 rounded-xl bg-[#161A1E] border border-[#2F3741] flex items-center justify-center text-[#9BBC0F]">
            <Trophy className="w-7 h-7" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 max-w-md mx-auto">
            <h2 className="font-display text-xl text-[#EDF1ED]">Таблица лидеров пока пуста</h2>
            <p className="text-sm text-[#9AA6B2]">
              Сыграйте хотя бы один турнир — каждый выигранный раунд и титул чемпиона автоматически
              запишутся в рейтинг.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onStartGame(selectedMode)}
              className="keypad-btn min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#9BBC0F] hover:bg-[#ABD015] px-6 py-3 font-display text-sm text-[#142006] cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
              <span>Начать турнир</span>
            </button>
          </div>
        </section>
      ) : filteredRows.length === 0 ? (
        <section className="rounded-xl bg-[#1D2228] border border-[#303842] px-6 py-10 text-center text-sm text-[#9AA6B2]">
          Устройства этого производителя пока не участвовали в ваших турнирах.
        </section>
      ) : (
        <section className="rounded-xl bg-[#1D2228] border border-[#303842] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#2A313A] bg-[#171B20] font-mono text-[11px] text-[#83909D] uppercase">
                  <th className="py-3.5 pl-5 pr-3 w-12">#</th>
                  <th className="py-3.5 px-3">Телефон</th>
                  <th className="py-3.5 px-3 hidden sm:table-cell">Бренд</th>
                  <th className="py-3.5 px-3 text-right hidden md:table-cell">
                    Цена ({USD_TO_RUB} ₽/$)
                  </th>
                  <th className="py-3.5 px-3 text-right">Титулы</th>
                  <th className="py-3.5 px-3 text-right">Побед</th>
                  <th className="py-3.5 px-3 text-right">Винрейт</th>
                  <th className="py-3.5 pl-3 pr-5 text-right">Макс. серия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#252B33] text-sm">
                {filteredRows.map((row, idx) => {
                  const rank = idx + 1;
                  const pricing = getPhonePricing(row.phone);
                  return (
                    <tr
                      key={row.phone.id}
                      className="hover:bg-[#232931]/70 transition-colors"
                    >
                      <td className="py-3 pl-5 pr-3 font-mono font-bold tabular-nums">
                        <span
                          className={
                            rank === 1
                              ? 'text-[#B4D82A]'
                              : rank <= 3
                                ? 'text-[#EAB308]'
                                : 'text-[#7E8B97]'
                          }
                        >
                          {String(rank).padStart(2, '0')}
                        </span>
                      </td>

                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3.5 min-w-[200px]">
                          <LeaderboardThumb src={row.phone.image} alt={row.phone.name} />
                          <div className="min-w-0">
                            <div className="font-semibold text-[#F0F4F0] truncate">
                              {row.phone.name}
                            </div>
                            <div className="font-mono text-xs text-[#83909D] tabular-nums">
                              {row.phone.year} · {row.phone.formFactor}
                            </div>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-3 hidden sm:table-cell">
                        <BrandLogo brand={row.phone.brand} size="sm" />
                      </td>

                      <td className="py-3 px-3 text-right hidden md:table-cell font-mono tabular-nums whitespace-nowrap">
                        <div className="text-xs text-[#D6DEE6]">
                          {formatUsd(pricing.launchPriceUsd)}
                        </div>
                        <div className="text-[11px] text-[#B4D82A]">
                          ≈ {formatRub(pricing.todayPriceRub)}
                        </div>
                      </td>

                      <td className="py-3 px-3 text-right font-mono font-bold tabular-nums">
                        {row.entry.championships > 0 ? (
                          <span className="text-[#B4D82A]">{row.entry.championships}</span>
                        ) : (
                          <span className="text-[#596470]">0</span>
                        )}
                      </td>

                      <td className="py-3 px-3 text-right font-mono text-[#D6DEE6] tabular-nums">
                        {row.entry.roundWins}
                        <span className="text-[#6F7B88]"> / {row.totalRounds}</span>
                      </td>

                      <td className="py-3 px-3 text-right font-mono text-[#D6DEE6] tabular-nums">
                        {row.winRate}%
                      </td>

                      <td className="py-3 pl-3 pr-5 text-right font-mono text-[#CFD7DF] tabular-nums">
                        {row.entry.bestStreak}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

function LeaderboardThumb({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="phone-plinth h-12 w-12 rounded-md p-1.5 flex items-center justify-center shrink-0">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="max-h-full max-w-full object-contain"
        />
      ) : (
        <Smartphone className="w-5 h-5 text-[#475569]" aria-hidden="true" />
      )}
    </div>
  );
}

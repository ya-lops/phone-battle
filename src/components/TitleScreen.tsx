import { useMemo } from 'react';
import { Lock, Play, Trophy, Volume2 } from 'lucide-react';
import type { BrandId, BrandScope, GameMode, Phone } from '../types/phone';
import type { RankedPhoneRow } from '../utils/leaderboard';
import { BrandLogo } from './BrandLogo';

export const MIN_BRAND_MODE_MODELS = 30;

interface BrandSummary {
  id: BrandId;
  name: string;
  count: number;
  eligible: boolean;
}

interface TitleScreenProps {
  phones: Phone[];
  mode: GameMode;
  brandScope: BrandScope;
  topLeaders: RankedPhoneRow[];
  onChangeMode: (mode: GameMode) => void;
  onChangeBrandScope: (scope: BrandScope) => void;
  onStart: () => void;
  onOpenLeaderboard: () => void;
}

const FEATURED_IDS = [
  'motorola-razr-v3',
  'se-k750i',
  'siemens-m65',
  'samsung-d500',
  'nokia-3310',
  'lg-kg800',
];

export function TitleScreen({
  phones,
  mode,
  brandScope,
  topLeaders,
  onChangeMode,
  onChangeBrandScope,
  onStart,
  onOpenLeaderboard,
}: TitleScreenProps) {
  const brandSummaries = useMemo<BrandSummary[]>(() => {
    const counts = new Map<BrandId, { name: string; count: number }>();
    for (const phone of phones) {
      const prev = counts.get(phone.brand);
      if (prev) {
        prev.count += 1;
      } else {
        counts.set(phone.brand, { name: phone.brandName, count: 1 });
      }
    }
    return [...counts.entries()]
      .map(([id, info]) => ({
        id,
        name: info.name,
        count: info.count,
        eligible: info.count >= MIN_BRAND_MODE_MODELS,
      }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [phones]);

  const firstEligibleBrand = useMemo(
    () => brandSummaries.find((b) => b.eligible)?.id ?? null,
    [brandSummaries],
  );

  const isBrandMode = brandScope !== 'all';
  const activeBrandSummary = isBrandMode
    ? brandSummaries.find((b) => b.id === brandScope) ?? null
    : null;
  const canStart = !isBrandMode || Boolean(activeBrandSummary?.eligible);

  const featured = useMemo(() => {
    const picks = FEATURED_IDS.map((id) => phones.find((p) => p.id === id)).filter(
      (p): p is Phone => Boolean(p),
    );
    return picks.length >= 6 ? picks : phones.slice(0, 6);
  }, [phones]);

  const yearRange = useMemo(() => {
    if (phones.length === 0) return '1983–2016';
    let min = phones[0].year;
    let max = phones[0].year;
    for (const p of phones) {
      if (p.year < min) min = p.year;
      if (p.year > max) max = p.year;
    }
    return `${min}–${max}`;
  }, [phones]);

  const handleSelectScopeTab = (tab: 'all' | 'brand') => {
    if (tab === 'all') {
      onChangeBrandScope('all');
    } else if (firstEligibleBrand) {
      onChangeBrandScope(brandScope === 'all' ? firstEligibleBrand : brandScope);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Main 2-column balanced hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left column: Focal title, LCD briefing, mode & brand selectors, CTA */}
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl bg-[#1D2228] border border-[#303842] p-6 sm:p-8">
          <div className="space-y-5">
            {/* Retro monochrome LCD welcome banner */}
            <div className="lcd-screen rounded-md px-4 py-2.5 border border-[#2C3812] flex items-center justify-between gap-3 font-mono text-xs font-bold tabular-nums">
              <span>{brandSummaries.length} БРЕНДОВ · {yearRange}</span>
              <span>{phones.length} МОДЕЛЕЙ · 20 РАУНДОВ</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display text-3xl sm:text-4xl leading-[1.12] text-[#F4F7F4] text-balance">
                Выберите лучший кнопочный телефон эпохи
              </h1>
              <p className="text-sm sm:text-base text-[#A9B4BF] leading-relaxed max-w-[54ch]">
                Сбалансированный архив легендарных и редких марок: выбирайте общий зачёт или
                устройте битву моделей внутри одного производителя.
              </p>
            </div>

            {/* 1. Round Format Selector (Classic 2 vs Hard 3) */}
            <div className="space-y-2 pt-2 border-t border-[#2A313A]">
              <div className="text-xs font-mono text-[#8E9BA8]">Формат раунда</div>
              <div
                role="radiogroup"
                aria-label="Выбор сложности"
                className="grid grid-cols-2 gap-2.5 p-1.5 rounded-lg bg-[#14181C] border border-[#2A313A]"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'classic'}
                  onClick={() => onChangeMode('classic')}
                  className={`min-h-[50px] rounded-md px-3.5 py-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BBC0F] ${
                    mode === 'classic'
                      ? 'bg-[#262E18] border border-[#9BBC0F] text-[#F2F6EE]'
                      : 'border border-transparent text-[#9AA6B2] hover:text-[#EDF1ED] hover:bg-[#1D232A]'
                  }`}
                >
                  <div className="font-display text-sm whitespace-nowrap">Классика</div>
                  <div className="font-mono text-[11px] opacity-80 mt-0.5 tabular-nums">
                    Выбор из 2 телефонов
                  </div>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={mode === 'hard'}
                  onClick={() => onChangeMode('hard')}
                  className={`min-h-[50px] rounded-md px-3.5 py-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BBC0F] ${
                    mode === 'hard'
                      ? 'bg-[#262E18] border border-[#9BBC0F] text-[#F2F6EE]'
                      : 'border border-transparent text-[#9AA6B2] hover:text-[#EDF1ED] hover:bg-[#1D232A]'
                  }`}
                >
                  <div className="font-display text-sm whitespace-nowrap">Сложный</div>
                  <div className="font-mono text-[11px] opacity-80 mt-0.5 tabular-nums">
                    Выбор из 3 телефонов
                  </div>
                </button>
              </div>
            </div>

            {/* 2. Tournament Scope Selector (All Brands vs Single Brand) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs font-mono">
                <span className="text-[#8E9BA8]">Участники турнира</span>
                <span className="text-[#6F7B88] tabular-nums">
                  Для монобренда нужно от {MIN_BRAND_MODE_MODELS} моделей
                </span>
              </div>
              <div
                role="radiogroup"
                aria-label="Выбор состава брендов"
                className="grid grid-cols-2 gap-2.5 p-1.5 rounded-lg bg-[#14181C] border border-[#2A313A]"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={!isBrandMode}
                  onClick={() => handleSelectScopeTab('all')}
                  className={`min-h-[46px] rounded-md px-3.5 py-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BBC0F] ${
                    !isBrandMode
                      ? 'bg-[#262E18] border border-[#9BBC0F] text-[#F2F6EE]'
                      : 'border border-transparent text-[#9AA6B2] hover:text-[#EDF1ED] hover:bg-[#1D232A]'
                  }`}
                >
                  <div className="font-display text-sm whitespace-nowrap">Все бренды</div>
                  <div className="font-mono text-[11px] opacity-80 tabular-nums">
                    {phones.length} моделей в пуле
                  </div>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={isBrandMode}
                  disabled={!firstEligibleBrand}
                  onClick={() => handleSelectScopeTab('brand')}
                  className={`min-h-[46px] rounded-md px-3.5 py-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BBC0F] disabled:opacity-45 disabled:cursor-not-allowed ${
                    isBrandMode
                      ? 'bg-[#262E18] border border-[#9BBC0F] text-[#F2F6EE]'
                      : 'border border-transparent text-[#9AA6B2] hover:text-[#EDF1ED] hover:bg-[#1D232A]'
                  }`}
                >
                  <div className="font-display text-sm whitespace-nowrap">Один бренд</div>
                  <div className="font-mono text-[11px] opacity-80 tabular-nums">
                    {activeBrandSummary
                      ? `${activeBrandSummary.name} · ${activeBrandSummary.count}`
                      : 'Сравнение внутри марки'}
                  </div>
                </button>
              </div>

              {/* Brand Picker Grid (shown in Single-Brand mode) */}
              {isBrandMode && (
                <div className="rounded-lg bg-[#14181C] border border-[#2A313A] p-3 space-y-2.5">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {brandSummaries.map((b) => {
                      const isSelected = brandScope === b.id;
                      return (
                        <button
                          key={b.id}
                          type="button"
                          disabled={!b.eligible}
                          onClick={() => b.eligible && onChangeBrandScope(b.id)}
                          title={
                            b.eligible
                              ? `Выбрать турнир ${b.name} (${b.count} моделей)`
                              : `Недоступно: у ${b.name} ${b.count} из ${MIN_BRAND_MODE_MODELS} моделей`
                          }
                          className={`min-h-[48px] rounded-md px-2.5 py-2 text-left border transition-colors flex flex-col justify-between gap-0.5 ${
                            isSelected
                              ? 'bg-[#262E18] border-[#9BBC0F] text-[#F2F6EE] cursor-pointer'
                              : b.eligible
                                ? 'bg-[#1B2026] border-[#2E3640] text-[#D8E0E8] hover:border-[#9BBC0F]/70 cursor-pointer'
                                : 'bg-[#161A1E] border-[#232830] text-[#5F6B78] opacity-60 cursor-not-allowed'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="text-xs font-semibold truncate">{b.name}</span>
                            {!b.eligible && (
                              <Lock className="w-3 h-3 shrink-0 opacity-75" aria-hidden="true" />
                            )}
                          </div>
                          <div className="font-mono text-[11px] tabular-nums">
                            {b.eligible
                              ? `${b.count} моделей`
                              : `${b.count} / ${MIN_BRAND_MODE_MODELS}`}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="pt-6 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={!canStart}
                onClick={onStart}
                className="keypad-btn min-h-[50px] inline-flex items-center justify-center gap-3 rounded-lg bg-[#9BBC0F] hover:bg-[#ABD015] px-7 py-3.5 font-display text-base tracking-wide text-[#142006] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDF1ED] whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
                <span>
                  {activeBrandSummary
                    ? `Турнир ${activeBrandSummary.name}`
                    : 'Начать турнир'}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="min-h-[50px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#252C34] hover:bg-[#2F3842] border border-[#3A4450] px-5 py-3 text-sm font-medium text-[#E2E8F0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BBC0F] whitespace-nowrap shrink-0"
              >
                <Trophy className="w-4 h-4 text-[#B4D82A] shrink-0" aria-hidden="true" />
                <span>Таблица лидеров</span>
              </button>
            </div>

            <p className="flex items-center gap-2 text-xs text-[#83909D]">
              <Volume2 className="w-3.5 h-3.5 text-[#9BBC0F] shrink-0" aria-hidden="true" />
              <span>
                Клавиатура:{' '}
                {mode === 'hard'
                  ? 'клавиши 1, 2, 3 для выбора · M для звука.'
                  : 'клавиши 1 / 2 или стрелки ← / → · M для звука.'}
              </span>
            </p>
          </div>
        </div>

        {/* Right column: Showcase preview + brand distribution + Top-3 Leaders */}
        <div className="lg:col-span-6 rounded-xl bg-[#1D2228] border border-[#303842] p-6 flex flex-col justify-between gap-5">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#2A313A] pb-3">
            <h2 className="font-display text-lg text-[#EDF1ED]">
              Каталог ({phones.length} моделей)
            </h2>
            <span className="font-mono text-xs text-[#8E9BA8] tabular-nums">
              Включая Alcatel, Fly, Sagem, Philips
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {featured.map((phone) => (
              <div
                key={phone.id}
                className="flex flex-col rounded-lg bg-[#161A1E] border border-[#2A313A] p-3 gap-2"
              >
                <div className="phone-plinth h-[104px] rounded-md p-2 flex items-center justify-center">
                  <img
                    src={phone.image}
                    alt={phone.name}
                    referrerPolicy="no-referrer"
                    className="max-h-full max-w-full object-contain drop-shadow-sm"
                  />
                </div>
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold text-[#E8EDF2] truncate">{phone.name}</div>
                  <div className="font-mono text-[11px] text-[#83909D] tabular-nums">
                    {phone.year} · {phone.formFactor}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mini Top-3 Leaderboard summary or brand availability overview */}
          {topLeaders.length > 0 ? (
            <div className="pt-3 border-t border-[#2A313A] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-[#B4D82A] font-bold">Топ-3 ваших лидеров</span>
                <button
                  type="button"
                  onClick={onOpenLeaderboard}
                  className="text-[#9AA6B2] hover:text-[#EDF1ED] underline underline-offset-4 cursor-pointer"
                >
                  Вся таблица
                </button>
              </div>
              <div className="space-y-1.5">
                {topLeaders.slice(0, 3).map((row, i) => (
                  <div
                    key={row.phone.id}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono font-bold text-[#9BBC0F] tabular-nums">
                        {i + 1}.
                      </span>
                      <span className="text-[#E8EDF2] font-medium truncate">{row.phone.name}</span>
                    </div>
                    <span className="font-mono text-[#8E9BA8] tabular-nums shrink-0">
                      {row.entry.championships > 0
                        ? `Титулов: ${row.entry.championships} · `
                        : ''}
                      Побед: {row.entry.roundWins}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="pt-3 border-t border-[#2A313A] space-y-1.5 text-xs text-[#8E9BA8]">
              <div className="font-mono text-[#B4D82A] font-bold">
                Доступны для режима одного бренда (30+ моделей):
              </div>
              <p className="leading-relaxed">
                {brandSummaries
                  .filter((b) => b.eligible)
                  .map((b) => `${b.name} (${b.count})`)
                  .join(' · ')}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Manufacturer strip with counts */}
      <section
        aria-label="Производители в турнире"
        className="rounded-xl bg-[#1A1F24] border border-[#2A313A] px-6 py-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          {brandSummaries.map((b) => (
            <div
              key={b.id}
              className="inline-flex items-center gap-2 opacity-90 hover:opacity-100 transition-opacity"
            >
              <BrandLogo brand={b.id} size="sm" />
              <span className="font-mono text-[11px] text-[#7E8B97] tabular-nums">{b.count}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

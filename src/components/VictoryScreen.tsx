import { motion } from 'motion/react';
import { ArrowLeft, RotateCcw, Trophy } from 'lucide-react';
import type { GameMode, Phone, RoundRecord } from '../types/phone';
import { formatRub, formatUsd, getPhonePricing, USD_TO_RUB } from '../utils/pricing';
import { BrandLogo } from './BrandLogo';

interface VictoryScreenProps {
  champion: Phone;
  championWins: number;
  mode: GameMode;
  brandLabel?: string | null;
  history: RoundRecord[];
  totalRounds: number;
  onPlayAgain: () => void;
  onOpenLeaderboard: () => void;
  onBackToMenu: () => void;
}

export function VictoryScreen({
  champion,
  championWins,
  mode,
  brandLabel,
  history,
  totalRounds,
  onPlayAgain,
  onOpenLeaderboard,
  onBackToMenu,
}: VictoryScreenProps) {
  const pricing = getPhonePricing(champion);

  return (
    <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Champion Spotlight */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-xl bg-[#1D2228] border border-[#9BBC0F] p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Illuminated Champion Photograph */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="phone-plinth flex-1 min-h-[300px] sm:min-h-[360px] rounded-xl p-6 flex items-center justify-center">
              <img
                src={champion.image}
                alt={`Победитель турнира — ${champion.name}`}
                referrerPolicy="no-referrer"
                className="max-h-[320px] max-w-full object-contain drop-shadow-[0_14px_24px_rgba(15,23,20,0.28)]"
              />
            </div>
          </div>

          {/* Champion Details & Stats */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="lcd-screen rounded-md px-4 py-2.5 border border-[#2C3812] flex flex-wrap items-center justify-between gap-3 font-mono text-xs font-bold tabular-nums">
                <span className="inline-flex items-center gap-2">
                  <Trophy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {brandLabel
                      ? `ЧЕМПИОН БРЕНДА ${brandLabel.toUpperCase()}`
                      : 'АБСОЛЮТНЫЙ ЧЕМПИОН'}
                  </span>
                </span>
                <span>
                  {mode === 'hard' ? 'СЛОЖНЫЙ РЕЖИМ · ' : 'КЛАССИКА · '}
                  {totalRounds} / {totalRounds}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <BrandLogo brand={champion.brand} size="lg" />
                <div className="font-mono text-xs text-[#9AA6B2] tabular-nums">
                  {champion.year} · {champion.formFactor}
                </div>
              </div>

              <div className="space-y-2">
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-tight text-[#F5F8F5] text-balance">
                  {champion.name}
                </h1>
                <p className="text-base text-[#B6C0CA] leading-relaxed max-w-[56ch]">
                  {champion.tagline}
                </p>
              </div>

              {/* Unboxed quantitative tournament & historical price summary */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-[#2A313A]">
                <div>
                  <div className="text-xs text-[#7E8B97]">Побед в турнире</div>
                  <div className="font-mono text-2xl font-bold text-[#B4D82A] tabular-nums mt-0.5">
                    {championWins}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#7E8B97]">Цена в {champion.year}</div>
                  <div className="font-mono text-xl font-bold text-[#EDF1ED] tabular-nums mt-1">
                    {formatUsd(pricing.launchPriceUsd)}
                  </div>
                </div>
                <div className="col-span-2">
                  <div className="text-xs text-[#7E8B97]">
                    Сегодня с инфляцией (+{pricing.inflationPercent}%, {USD_TO_RUB} ₽/$)
                  </div>
                  <div className="font-mono text-xl font-bold text-[#B4D82A] tabular-nums mt-1">
                    ≈ {formatRub(pricing.todayPriceRub)}
                    <span className="ml-2 text-xs font-normal text-[#8E9BA8]">
                      ({formatUsd(pricing.todayPriceUsd)})
                    </span>
                  </div>
                </div>
              </div>

              {/* Specs row */}
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#2A313A] text-xs">
                <div className="flex items-baseline justify-between gap-2 sm:block">
                  <dt className="text-[#7E8B97]">Экран</dt>
                  <dd className="font-mono text-[#D6DEE6] tabular-nums sm:mt-0.5">
                    {champion.specs.display}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 sm:block">
                  <dt className="text-[#7E8B97]">Батарея</dt>
                  <dd className="font-mono text-[#D6DEE6] tabular-nums sm:mt-0.5">
                    {champion.specs.battery}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-2 sm:block">
                  <dt className="text-[#7E8B97]">Главная фишка</dt>
                  <dd className="font-mono text-[#D6DEE6] sm:mt-0.5">
                    {champion.specs.highlight}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onPlayAgain}
                className="keypad-btn min-h-[46px] inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#9BBC0F] hover:bg-[#ABD015] px-6 py-3 font-display text-sm tracking-wide text-[#142006] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDF1ED] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Сыграть ещё раз</span>
              </button>

              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#252C34] hover:bg-[#2F3842] border border-[#3A4450] px-5 py-3 text-sm font-medium text-[#E2E8F0] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BBC0F] whitespace-nowrap shrink-0"
              >
                <Trophy className="w-4 h-4 text-[#B4D82A] shrink-0" aria-hidden="true" />
                <span>Таблица лидеров</span>
              </button>

              <button
                type="button"
                onClick={onBackToMenu}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#1A1F25] hover:bg-[#252C34] border border-[#303842] px-4 py-3 text-sm font-medium text-[#B8C2CC] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BBC0F] whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Меню</span>
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Full 20-round tournament bracket log */}
      <section className="rounded-xl bg-[#1D2228] border border-[#303842] p-6 space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#2A313A] pb-3">
          <h2 className="font-display text-lg text-[#EDF1ED]">
            Протокол турнира ({history.length} раундов)
          </h2>
          <span className="font-mono text-xs text-[#8E9BA8] tabular-nums">
            Результат сохранён в таблице лидеров · {champion.license}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
          {history.map((item) => (
            <div
              key={item.round}
              className="flex items-center justify-between gap-3 py-2 border-b border-[#252B33] text-xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-[#7E8B97] tabular-nums w-6 shrink-0">
                  {String(item.round).padStart(2, '0')}
                </span>
                <span className="font-semibold text-[#B4D82A] shrink-0">{item.winner.name}</span>
                <span className="text-[#697582] shrink-0">→</span>
                <span className="text-[#8E9BA8] line-through truncate">
                  {item.losers.map((l) => l.name).join(', ')}
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#7E8B97] tabular-nums shrink-0">
                серия {item.streakAfter}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

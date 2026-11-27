import { useState } from 'react';
import { motion } from 'motion/react';
import { Crown, Smartphone } from 'lucide-react';
import type { Phone } from '../types/phone';
import { formatRub, formatUsd, getPhonePricing, USD_TO_RUB } from '../utils/pricing';
import { BrandLogo } from './BrandLogo';

interface PhoneCardProps {
  phone: Phone;
  shortcutKey: '1' | '2' | '3';
  shortcutHint: string;
  compact?: boolean;
  isReigning: boolean;
  streak: number;
  selectionState: 'idle' | 'chosen' | 'eliminated';
  disabled: boolean;
  onSelect: () => void;
}

export function PhoneCard({
  phone,
  shortcutKey,
  shortcutHint,
  compact = false,
  isReigning,
  streak,
  selectionState,
  disabled,
  onSelect,
}: PhoneCardProps) {
  const [imgError, setImgError] = useState(false);
  const pricing = getPhonePricing(phone);

  const isChosen = selectionState === 'chosen';
  const isEliminated = selectionState === 'eliminated';

  return (
    <motion.article
      key={phone.id}
      initial={{ opacity: 0, y: 12, scale: 0.985 }}
      animate={{
        opacity: isEliminated ? 0.35 : 1,
        y: 0,
        scale: isChosen ? 1.015 : isEliminated ? 0.97 : 1,
      }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative flex h-full flex-col rounded-xl bg-[#1D2228] border transition-colors duration-150 ${
        isChosen
          ? 'border-[#9BBC0F] ring-2 ring-[#9BBC0F]/50'
          : isReigning
            ? 'border-[#4A5A28] hover:border-[#9BBC0F]'
            : 'border-[#303842] hover:border-[#9BBC0F]/80'
      }`}
    >
      {/* Top hardware header: manufacturer logo + clean unboxed metadata */}
      <div
        className={`flex items-center justify-between gap-3 border-b border-[#2A313A] ${
          compact ? 'px-4 pt-3.5 pb-2.5' : 'px-5 pt-4 pb-3'
        }`}
      >
        <BrandLogo brand={phone.brand} size={compact ? 'sm' : 'md'} />
        <div className="flex items-center gap-1.5 font-mono text-xs text-[#9AA6B2] tabular-nums whitespace-nowrap">
          <span>{phone.year}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate max-w-[120px]">{phone.formFactor}</span>
        </div>
      </div>

      {/* Main clickable body */}
      <div className={`flex flex-1 flex-col ${compact ? 'p-4 gap-3.5' : 'p-5 gap-4'}`}>
        {/* Reigning status or Challenger label — quiet unboxed typography */}
        <div className="flex items-center justify-between gap-2 text-xs font-mono min-h-[20px]">
          {isReigning ? (
            <span className="inline-flex items-center gap-1.5 text-[#B4D82A] font-bold truncate">
              <Crown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                Лидер · {streak}{' '}
                {streak === 1 ? 'победа' : streak >= 2 && streak <= 4 ? 'победы' : 'побед'}
              </span>
            </span>
          ) : (
            <span className="text-[#8E9BA8] truncate">Новый претендент</span>
          )}
          <span className="text-[#6F7B88] tabular-nums shrink-0">{shortcutHint}</span>
        </div>

        {/* Illuminated studio plinth with real free-license phone photograph */}
        <button
          type="button"
          onClick={onSelect}
          disabled={disabled}
          aria-label={`Выбрать ${phone.name}`}
          className={`phone-plinth relative flex w-full items-center justify-center rounded-lg p-4 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BBC0F] disabled:cursor-default ${
            compact ? 'h-[200px] sm:h-[225px]' : 'h-[240px] sm:h-[270px]'
          }`}
        >
          {!imgError ? (
            <img
              src={phone.image}
              alt={`${phone.name} (${phone.year})`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="max-h-full max-w-full object-contain drop-shadow-[0_10px_18px_rgba(15,23,20,0.22)] transition-transform duration-200 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 text-[#475569]">
              <Smartphone className="w-14 h-14 stroke-[1.5]" aria-hidden="true" />
              <span className="font-display text-base text-[#1E293B]">{phone.name}</span>
            </div>
          )}
        </button>

        {/* Model title and nostalgic tagline */}
        <div className="space-y-1">
          <h2
            className={`font-display text-[#F2F5F2] tracking-tight leading-snug ${
              compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
            }`}
          >
            {phone.name}
          </h2>
          <p className={`text-[#A9B4BF] leading-relaxed ${compact ? 'text-xs' : 'text-sm'}`}>
            {phone.tagline}
          </p>
        </div>

        {/* Historical launch price & inflation-adjusted price today (82 RUB/USD) */}
        <div className="rounded-lg bg-[#161A1E] border border-[#2A313A] px-3.5 py-2.5 flex items-baseline justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] text-[#7E8B97]">Цена в {phone.year}</div>
            <div className="font-mono text-sm font-bold text-[#EDF1ED] tabular-nums">
              {formatUsd(pricing.launchPriceUsd)}
            </div>
          </div>
          <div className="text-right min-w-0">
            <div
              className="text-[11px] text-[#7E8B97] truncate"
              title={`С учётом инфляции USD +${pricing.inflationPercent}% (${formatUsd(pricing.todayPriceUsd)}) по курсу ${USD_TO_RUB} ₽/$`}
            >
              Сегодня (+{pricing.inflationPercent}% · {USD_TO_RUB} ₽/$)
            </div>
            <div className="font-mono text-sm font-bold text-[#B4D82A] tabular-nums">
              ≈ {formatRub(pricing.todayPriceRub)}
            </div>
          </div>
        </div>

        {/* Clean tabular hardware specs */}
        <dl className="mt-auto pt-3 border-t border-[#2A313A] grid grid-cols-1 gap-1.5 text-xs">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[#7E8B97] shrink-0">Экран</dt>
            <dd className="font-mono text-[#D6DEE6] text-right tabular-nums truncate">
              {phone.specs.display}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[#7E8B97] shrink-0">Батарея</dt>
            <dd className="font-mono text-[#D6DEE6] text-right tabular-nums truncate">
              {phone.specs.battery}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="text-[#7E8B97] shrink-0">Фишка</dt>
            <dd className="font-mono text-[#D6DEE6] text-right truncate">
              {phone.specs.highlight}
            </dd>
          </div>
        </dl>

        {/* Primary tactile retro keypad action button */}
        <button
          type="button"
          onClick={onSelect}
          disabled={disabled}
          className="keypad-btn mt-1 flex w-full min-h-[46px] items-center justify-between gap-3 rounded-lg bg-[#9BBC0F] hover:bg-[#ABD015] px-4 py-3 text-sm font-bold text-[#142006] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EDF1ED] disabled:opacity-60 disabled:cursor-default whitespace-nowrap"
        >
          <span className="truncate">Выбрать {phone.name}</span>
          <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#142006]/15 text-[#142006] shrink-0 tabular-nums">
            {shortcutKey}
          </span>
        </button>
      </div>
    </motion.article>
  );
}

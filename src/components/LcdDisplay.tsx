import type { GameMode } from '../types/phone';

interface LcdDisplayProps {
  currentRound: number;
  totalRounds: number;
  streak: number;
  mode: GameMode;
  brandLabel?: string | null;
}

export function LcdDisplay({
  currentRound,
  totalRounds,
  streak,
  mode,
  brandLabel,
}: LcdDisplayProps) {
  const clampedRound = Math.min(currentRound, totalRounds);
  const completedSegments = Math.max(0, clampedRound - 1);
  const batteryBars = Math.min(4, Math.max(1, Math.ceil((clampedRound / totalRounds) * 4)));

  return (
    <div
      className="lcd-screen rounded-md px-3.5 py-2 border border-[#2C3812] select-none"
      role="status"
      aria-live="polite"
      aria-label={`Раунд ${clampedRound} из ${totalRounds}`}
    >
      <div className="flex items-center justify-between gap-3 font-mono text-xs font-bold leading-none tabular-nums">
        {/* Classic retro antenna signal bars */}
        <div className="flex items-end gap-0.5 h-3 shrink-0" aria-hidden="true">
          <span className="w-[3px] h-[4px] bg-[#162608]" />
          <span className="w-[3px] h-[7px] bg-[#162608]" />
          <span className="w-[3px] h-[10px] bg-[#162608]" />
          <span className="w-[3px] h-[12px] bg-[#162608]" />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 whitespace-nowrap">
          <span>
            РАУНД {String(clampedRound).padStart(2, '0')} / {totalRounds}
          </span>
          {brandLabel && (
            <>
              <span aria-hidden="true" className="opacity-50">
                ·
              </span>
              <span className="uppercase">{brandLabel}</span>
            </>
          )}
          <span aria-hidden="true" className="opacity-50">
            ·
          </span>
          <span>{mode === 'hard' ? 'СЛОЖНЫЙ (3)' : 'КЛАССИКА (2)'}</span>
          {streak > 0 && (
            <>
              <span aria-hidden="true" className="opacity-50">
                ·
              </span>
              <span>СЕРИЯ: {streak}</span>
            </>
          )}
        </div>

        {/* Classic retro segmented battery meter representing tournament progress */}
        <div className="flex items-center gap-0.5 shrink-0" aria-hidden="true">
          <div className="flex items-center gap-[2px] border border-[#162608] p-[2px]">
            {[1, 2, 3, 4].map((level) => (
              <span
                key={level}
                className={`w-[4px] h-[7px] ${
                  level <= batteryBars ? 'bg-[#162608]' : 'bg-[#162608]/20'
                }`}
              />
            ))}
          </div>
          <span className="w-[2px] h-[5px] bg-[#162608]" />
        </div>
      </div>

      {/* 20-segment retro LCD progress strip */}
      <div className="mt-2 grid grid-cols-20 gap-[3px]" aria-hidden="true">
        {Array.from({ length: totalRounds }, (_, index) => {
          const isCompleted = index < completedSegments;
          const isCurrent = index === completedSegments;
          return (
            <div
              key={index}
              className={`h-[5px] transition-opacity duration-150 ${
                isCompleted
                  ? 'bg-[#162608]'
                  : isCurrent
                    ? 'bg-[#162608]/65'
                    : 'bg-[#162608]/18'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}

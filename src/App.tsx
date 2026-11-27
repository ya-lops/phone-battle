import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Trophy, Volume2, VolumeX } from 'lucide-react';
import { PHONES } from './data/phones';
import type { BrandScope, GameMode, GameState, LeaderboardMap, Phone, RoundRecord } from './types/phone';
import { retroSound } from './utils/retroSound';
import {
  getRankedLeaderboard,
  loadLeaderboard,
  recordRoundOutcome,
  resetLeaderboardStorage,
} from './utils/leaderboard';
import { LcdDisplay } from './components/LcdDisplay';
import { PhoneCard } from './components/PhoneCard';
import { MIN_BRAND_MODE_MODELS, TitleScreen } from './components/TitleScreen';
import { VictoryScreen } from './components/VictoryScreen';
import { LeaderboardView } from './components/LeaderboardView';

const TOTAL_ROUNDS = 20;

function shufflePhones(items: Phone[]): Phone[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [previousStateBeforeBoard, setPreviousStateBeforeBoard] = useState<
    'TITLE_MENU' | 'GAME_OVER'
  >('TITLE_MENU');
  const [mode, setMode] = useState<GameMode>('classic');
  const [brandScope, setBrandScope] = useState<BrandScope>('all');
  const [muted, setMuted] = useState(false);

  // Persistent browser leaderboard
  const [leaderboard, setLeaderboard] = useState<LeaderboardMap>(() => loadLeaderboard());

  // Active tournament state (supports 2 phones in classic, 3 phones in hard, All or Single Brand)
  const [tournamentPool, setTournamentPool] = useState<Phone[]>([]);
  const [deck, setDeck] = useState<Phone[]>([]);
  const [activePhones, setActivePhones] = useState<Phone[]>([]);
  const [reigningIndex, setReigningIndex] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [nextDeckIndex, setNextDeckIndex] = useState(2);
  const [history, setHistory] = useState<RoundRecord[]>([]);

  // Short transition lock state for snappy tactile feedback
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const transitionTimerRef = useRef<number | null>(null);

  const rankedLeaderboard = useMemo(
    () => getRankedLeaderboard(leaderboard, PHONES),
    [leaderboard],
  );

  const activeBrandLabel = useMemo(() => {
    if (brandScope === 'all') return null;
    return PHONES.find((p) => p.brand === brandScope)?.brandName ?? null;
  }, [brandScope]);

  const clearPendingTimer = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTimer();
  }, [clearPendingTimer]);

  const startNewTournament = useCallback(
    (targetMode: GameMode = mode, targetScope: BrandScope = brandScope) => {
      clearPendingTimer();

      const scopedPool =
        targetScope === 'all'
          ? PHONES
          : PHONES.filter((p) => p.brand === targetScope);

      // Guard: Single-Brand mode requires at least 30 models in the brand
      const effectiveScope: BrandScope =
        targetScope !== 'all' && scopedPool.length < MIN_BRAND_MODE_MODELS
          ? 'all'
          : targetScope;
      const effectivePool = effectiveScope === 'all' ? PHONES : scopedPool;

      const slotsCount = targetMode === 'hard' ? 3 : 2;
      const shuffled = shufflePhones(effectivePool);

      setMode(targetMode);
      setBrandScope(effectiveScope);
      setTournamentPool(effectivePool);
      setDeck(shuffled);
      setActivePhones(shuffled.slice(0, slotsCount));
      setReigningIndex(null);
      setStreak(0);
      setCurrentRound(1);
      setNextDeckIndex(slotsCount);
      setHistory([]);
      setPickedIndex(null);
      setGameState('PLAYING');

      retroSound.playStartTournament();
    },
    [brandScope, clearPendingTimer, mode],
  );

  const handleBackToMenu = useCallback(() => {
    clearPendingTimer();
    retroSound.playKeypadTick();
    setPickedIndex(null);
    setGameState('TITLE_MENU');
  }, [clearPendingTimer]);

  const handleOpenLeaderboard = useCallback(() => {
    clearPendingTimer();
    retroSound.playKeypadTick();
    if (gameState === 'GAME_OVER') {
      setPreviousStateBeforeBoard('GAME_OVER');
    } else if (gameState === 'TITLE_MENU') {
      setPreviousStateBeforeBoard('TITLE_MENU');
    }
    setPickedIndex(null);
    setGameState('LEADERBOARD');
  }, [clearPendingTimer, gameState]);

  const handleCloseLeaderboard = useCallback(() => {
    retroSound.playKeypadTick();
    setGameState(previousStateBeforeBoard);
  }, [previousStateBeforeBoard]);

  const handleResetLeaderboard = useCallback(() => {
    retroSound.playKeypadTick();
    setLeaderboard(resetLeaderboardStorage());
  }, []);

  const handleToggleSound = useCallback(() => {
    const nextMuted = retroSound.toggleMute();
    setMuted(nextMuted);
  }, []);

  const handleChangeMode = useCallback((nextMode: GameMode) => {
    retroSound.playKeypadTick();
    setMode(nextMode);
  }, []);

  const handleChangeBrandScope = useCallback((nextScope: BrandScope) => {
    retroSound.playKeypadTick();
    setBrandScope(nextScope);
  }, []);

  const handleSelectSlot = useCallback(
    (slotIdx: number) => {
      if (
        gameState !== 'PLAYING' ||
        pickedIndex !== null ||
        slotIdx < 0 ||
        slotIdx >= activePhones.length
      ) {
        return;
      }

      const winner = activePhones[slotIdx];
      const losers = activePhones.filter((_, i) => i !== slotIdx);
      const nextStreak = reigningIndex === slotIdx ? streak + 1 : 1;

      setPickedIndex(slotIdx);

      const isFinalRound = currentRound >= TOTAL_ROUNDS;
      if (isFinalRound) {
        retroSound.playVictoryFanfare();
      } else {
        retroSound.playRoundPick(slotIdx as 0 | 1 | 2, nextStreak);
      }

      const record: RoundRecord = {
        round: currentRound,
        winner,
        losers,
        streakAfter: nextStreak,
      };

      // Persist outcome to browser leaderboard immediately
      setLeaderboard((prev) =>
        recordRoundOutcome(
          prev,
          winner.id,
          losers.map((l) => l.id),
          nextStreak,
          isFinalRound,
        ),
      );

      transitionTimerRef.current = window.setTimeout(() => {
        transitionTimerRef.current = null;
        setHistory((prev) => [...prev, record]);
        setStreak(nextStreak);
        setReigningIndex(slotIdx);

        if (isFinalRound) {
          setPickedIndex(null);
          setGameState('GAME_OVER');
          return;
        }

        let currentDeck = deck;
        let deckCursor = nextDeckIndex;
        const usedIds = new Set<string>([winner.id]);

        const drawNextUnique = (): Phone => {
          while (deckCursor < currentDeck.length) {
            const candidate = currentDeck[deckCursor];
            deckCursor += 1;
            if (!usedIds.has(candidate.id)) {
              usedIds.add(candidate.id);
              return candidate;
            }
          }
          // If a 30-40 model brand exhausts its first pass in Hard Mode (41 slots),
          // seamlessly reshuffle non-active models from that brand for remaining rounds
          const refill = shufflePhones(tournamentPool.filter((p) => !usedIds.has(p.id)));
          currentDeck = refill;
          deckCursor = 1;
          const fallback = refill[0];
          usedIds.add(fallback.id);
          return fallback;
        };

        const nextActive = activePhones.map((phone, idx) => {
          if (idx === slotIdx) return phone;
          return drawNextUnique();
        });

        setDeck(currentDeck);
        setActivePhones(nextActive);
        setNextDeckIndex(deckCursor);
        setCurrentRound((prev) => prev + 1);
        setPickedIndex(null);
      }, 220);
    },
    [
      activePhones,
      currentRound,
      deck,
      gameState,
      nextDeckIndex,
      pickedIndex,
      reigningIndex,
      streak,
      tournamentPool,
    ],
  );

  // Keyboard shortcuts during gameplay (1/2/3, Arrows in Classic, M for mute)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (event.key.toLowerCase() === 'm') {
        handleToggleSound();
        return;
      }
      if (gameState !== 'PLAYING') return;

      if (event.key === '1' || (mode === 'classic' && event.key === 'ArrowLeft')) {
        event.preventDefault();
        handleSelectSlot(0);
      } else if (event.key === '2' || (mode === 'classic' && event.key === 'ArrowRight')) {
        event.preventDefault();
        handleSelectSlot(1);
      } else if (mode === 'hard' && event.key === '3') {
        event.preventDefault();
        handleSelectSlot(2);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, handleSelectSlot, handleToggleSound, mode]);

  const championRecord = history[history.length - 1];
  const isHardMode = mode === 'hard';
  const remainingChallengers = (TOTAL_ROUNDS - currentRound) * (isHardMode ? 2 : 1);

  return (
    <div className="retro-hardware-bg min-h-screen flex flex-col">
      {/* Top Bar: clean 3-zone contract */}
      <header className="sticky top-0 z-20 bg-[#14171A]/95 backdrop-blur-sm border-b border-[#282F37]">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={handleBackToMenu}
            className="font-display text-lg sm:text-xl tracking-tight text-[#EDF1ED] hover:text-[#B4D82A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9BBC0F]"
          >
            Битва кнопочных
          </button>

          {/* Zone 2: Clean centered navigation / context */}
          <nav
            aria-label="Разделы игры"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#9AA6B2] whitespace-nowrap shrink-0"
          >
            <button
              type="button"
              onClick={handleBackToMenu}
              className={`transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                gameState === 'TITLE_MENU' ? 'text-[#B4D82A]' : 'hover:text-[#EDF1ED]'
              }`}
            >
              Главная
            </button>
            <button
              type="button"
              onClick={handleOpenLeaderboard}
              className={`inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                gameState === 'LEADERBOARD' ? 'text-[#B4D82A]' : 'hover:text-[#EDF1ED]'
              }`}
            >
              <span>Лидеры</span>
              {rankedLeaderboard.length > 0 && (
                <span className="font-mono text-xs text-[#7E8B97] tabular-nums">
                  ({rankedLeaderboard.length})
                </span>
              )}
            </button>
            {gameState === 'PLAYING' && (
              <span className="font-mono text-xs text-[#B4D82A] tabular-nums">
                {activeBrandLabel ? `${activeBrandLabel} · ` : ''}
                Раунд {String(currentRound).padStart(2, '0')} / {TOTAL_ROUNDS}
              </span>
            )}
          </nav>

          {/* Zone 3: Functional controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleOpenLeaderboard}
              aria-label="Таблица лидеров"
              className="md:hidden min-h-[40px] inline-flex items-center gap-1.5 rounded-lg bg-[#1F252C] hover:bg-[#2A323B] border border-[#323B45] px-3 py-2 text-xs font-medium text-[#EDF1ED] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Trophy className="w-3.5 h-3.5 text-[#B4D82A] shrink-0" aria-hidden="true" />
              <span>Лидеры</span>
            </button>

            {gameState === 'PLAYING' && (
              <button
                type="button"
                onClick={() => startNewTournament(mode, brandScope)}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg bg-[#1F252C] hover:bg-[#2A323B] border border-[#323B45] px-3.5 py-2 text-xs font-medium text-[#D6DEE6] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BBC0F]"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">Заново</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleToggleSound}
              aria-pressed={!muted}
              aria-label={muted ? 'Включить звук' : 'Выключить звук'}
              className="min-h-[40px] inline-flex items-center gap-2 rounded-lg bg-[#1F252C] hover:bg-[#2A323B] border border-[#323B45] px-3.5 py-2 text-xs font-medium text-[#EDF1ED] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9BBC0F]"
            >
              {muted ? (
                <>
                  <VolumeX className="w-4 h-4 text-[#8E9BA8] shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline text-[#8E9BA8]">Звук выкл</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4 text-[#9BBC0F] shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">Звук вкл</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {gameState === 'TITLE_MENU' && (
          <TitleScreen
            phones={PHONES}
            mode={mode}
            brandScope={brandScope}
            topLeaders={rankedLeaderboard}
            onChangeMode={handleChangeMode}
            onChangeBrandScope={handleChangeBrandScope}
            onStart={() => startNewTournament(mode, brandScope)}
            onOpenLeaderboard={handleOpenLeaderboard}
          />
        )}

        {gameState === 'LEADERBOARD' && (
          <LeaderboardView
            rows={rankedLeaderboard}
            totalCatalogCount={PHONES.length}
            selectedMode={mode}
            onReset={handleResetLeaderboard}
            onStartGame={(m) => startNewTournament(m, brandScope)}
            onBack={handleCloseLeaderboard}
          />
        )}

        {gameState === 'PLAYING' && activePhones.length >= 2 && (
          <div
            className={`mx-auto w-full flex-1 flex flex-col justify-center px-4 sm:px-6 py-5 sm:py-6 gap-5 ${
              isHardMode ? 'max-w-[1280px]' : 'max-w-[1160px]'
            }`}
          >
            {/* Retro Nokia LCD Progress Strip */}
            <div className="mx-auto w-full max-w-[760px]">
              <LcdDisplay
                currentRound={currentRound}
                totalRounds={TOTAL_ROUNDS}
                streak={streak}
                mode={mode}
                brandLabel={activeBrandLabel}
              />
            </div>

            {/* 2-Column (Classic) or 3-Column (Hard) Equal-Height Arena */}
            <section
              aria-label={`Раунд ${currentRound} из ${TOTAL_ROUNDS}`}
              className={`relative grid grid-cols-1 items-stretch ${
                isHardMode
                  ? 'md:grid-cols-3 gap-4 lg:gap-5'
                  : 'md:grid-cols-2 gap-5 lg:gap-8'
              }`}
            >
              {activePhones.map((phone, idx) => {
                const shortcutKey = String(idx + 1) as '1' | '2' | '3';
                const shortcutHint = isHardMode
                  ? `Клавиша ${idx + 1}`
                  : idx === 0
                    ? 'Клавиша 1 / ←'
                    : 'Клавиша 2 / →';

                return (
                  <PhoneCard
                    key={`${idx}-${phone.id}`}
                    phone={phone}
                    shortcutKey={shortcutKey}
                    shortcutHint={shortcutHint}
                    compact={isHardMode}
                    isReigning={reigningIndex === idx}
                    streak={reigningIndex === idx ? streak : 0}
                    selectionState={
                      pickedIndex === null
                        ? 'idle'
                        : pickedIndex === idx
                          ? 'chosen'
                          : 'eliminated'
                    }
                    disabled={pickedIndex !== null}
                    onSelect={() => handleSelectSlot(idx)}
                  />
                );
              })}

              {/* Central VS medallion in Classic 2-phone mode */}
              {!isHardMode && (
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-12 w-12 items-center justify-center rounded-full bg-[#14171A] border-2 border-[#9BBC0F] font-display text-sm text-[#B4D82A] shadow-lg select-none pointer-events-none"
                >
                  VS
                </div>
              )}
            </section>

            {/* Quiet Recent Matchup Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#252B33] text-xs text-[#83909D]">
              <div>
                {history.length > 0 ? (
                  <span>
                    Прошлый раунд:{' '}
                    <strong className="font-semibold text-[#CFD7DF]">
                      {history[history.length - 1].winner.name}
                    </strong>{' '}
                    обошёл {history[history.length - 1].losers.map((l) => l.name).join(' и ')}
                  </span>
                ) : (
                  <span>
                    {isHardMode
                      ? 'Сложный режим: выберите 1 из 3 телефонов кликом или клавишами 1, 2, 3.'
                      : 'Нажмите на карточку телефона или клавиши 1 / 2 (стрелки ← / →).'}
                  </span>
                )}
              </div>
              <div className="font-mono tabular-nums text-[#73808D]">
                {activeBrandLabel ? `Бренд: ${activeBrandLabel} · ` : ''}
                Осталось соперников: {remainingChallengers}
              </div>
            </div>
          </div>
        )}

        {gameState === 'GAME_OVER' && championRecord && (
          <VictoryScreen
            champion={championRecord.winner}
            championWins={championRecord.streakAfter}
            mode={mode}
            brandLabel={activeBrandLabel}
            history={history}
            totalRounds={TOTAL_ROUNDS}
            onPlayAgain={() => startNewTournament(mode, brandScope)}
            onOpenLeaderboard={handleOpenLeaderboard}
            onBackToMenu={handleBackToMenu}
          />
        )}
      </main>

      {/* Quiet minimal footer */}
      <footer className="border-t border-[#232930] py-4 px-4 sm:px-6">
        <div className="mx-auto max-w-[1200px] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E7B88]">
          <span>
            Битва кнопочных · {PHONES.length} моделей{' '}
            {Math.min(...PHONES.map((p) => p.year))}–{Math.max(...PHONES.map((p) => p.year))}
          </span>
          <span>Фотографии устройств: Wikimedia Commons (CC / Public Domain)</span>
        </div>
      </footer>
    </div>
  );
}

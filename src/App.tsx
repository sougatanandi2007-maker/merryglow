import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ChristmasTree, TREE_GIFTS, TreeGiftSlot } from './components/ChristmasTree';
import { CreateGift } from './components/CreateGift';
import { Footer } from './components/Footer';
import { GiftRevealModal } from './components/GiftRevealModal';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { SharedGiftPage } from './components/SharedGiftPage';
import { Snowfall } from './components/Snowfall';
import { Toast, ToastState } from './components/Toast';
import { CHRISTMAS_MESSAGES } from './data/messages';
import { ChristmasMessage, WrappingStyleId } from './types/gift';
import { buildShareUrl, decodeGiftPayload } from './utils/giftCodec';
import { soundscape } from './utils/soundscape';

interface SelectedGift {
  slotId: string;
  styleId: WrappingStyleId;
  message: ChristmasMessage;
}

export function App() {
  const [locationSearch, setLocationSearch] = useState(() => window.location.search);
  const [pathname, setPathname] = useState(() => window.location.pathname);

  const [snowEnabled, setSnowEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const [openedGiftIds, setOpenedGiftIds] = useState<Set<string>>(() => new Set());
  const [selectedGift, setSelectedGift] = useState<SelectedGift | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const isSharedGiftRoute = pathname === '/gift' || new URLSearchParams(locationSearch).has('data');

  const decodedSharedGift = useMemo(() => {
    if (!isSharedGiftRoute) return null;
    const params = new URLSearchParams(locationSearch);
    return decodeGiftPayload(params.get('data'));
  }, [isSharedGiftRoute, locationSearch]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
      setLocationSearch(window.location.search);
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      soundscape.stop();
    };
  }, []);

  const showToast = useCallback((message: string, variant: 'success' | 'error' = 'success') => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, variant });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  const handleToggleSound = () => {
    const playing = soundscape.toggle();
    setSoundEnabled(playing);
    showToast(playing ? 'Gentle Christmas chimes enabled' : 'Sound muted');
  };

  const scrollToSection = (sectionId: string) => {
    if (isSharedGiftRoute) {
      window.history.pushState({}, '', '/');
      setPathname('/');
      setLocationSearch('');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    if (isSharedGiftRoute) {
      window.history.pushState({}, '', '/');
      setPathname('/');
      setLocationSearch('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectTreeGift = (slot: TreeGiftSlot, message: ChristmasMessage) => {
    setSelectedGift({
      slotId: slot.id,
      styleId: slot.styleId,
      message,
    });
    setOpenedGiftIds((prev) => {
      const next = new Set(prev);
      next.add(slot.id);
      return next;
    });
    soundscape.playSparkleChime();
  };

  const handleOpenAnotherGift = () => {
    const remaining = TREE_GIFTS.filter((g) => !openedGiftIds.has(g.id));
    const pool = remaining.length > 0 ? remaining : TREE_GIFTS.filter((g) => g.id !== selectedGift?.slotId);
    const nextSlot = pool[Math.floor(Math.random() * pool.length)] || TREE_GIFTS[0];
    const nextMsg = CHRISTMAS_MESSAGES[nextSlot.messageIndex % CHRISTMAS_MESSAGES.length];
    handleSelectTreeGift(nextSlot, nextMsg);
  };

  const handleShareTreeMessage = async (msg: ChristmasMessage, styleId: WrappingStyleId) => {
    const shareUrl = buildShareUrl({
      version: 1,
      recipientName: '',
      senderName: 'MerryGlow',
      message: `${msg.title}\n\n${msg.message}`,
      wrappingStyle: styleId,
    });

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `MerryGlow — ${msg.title}`,
          text: msg.message,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Shareable gift link copied to clipboard!');
    } catch {
      showToast('Unable to copy link automatically.', 'error');
    }
  };

  const handleOpenGeneratedGift = (fullUrl: string) => {
    try {
      const parsed = new URL(fullUrl);
      window.history.pushState({}, '', `${parsed.pathname}${parsed.search}`);
      setPathname(parsed.pathname);
      setLocationSearch(parsed.search);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      showToast('Invalid gift URL.', 'error');
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col">
      <Snowfall enabled={snowEnabled} />

      <Navbar
        onNavigateHome={handleNavigateHome}
        onNavigateSection={scrollToSection}
        snowEnabled={snowEnabled}
        onToggleSnow={() => setSnowEnabled((prev) => !prev)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        isSharedView={isSharedGiftRoute}
      />

      {isSharedGiftRoute && decodedSharedGift ? (
        <SharedGiftPage
          key={locationSearch}
          decoded={decodedSharedGift}
          onCreateNewGift={() => scrollToSection('create-gift')}
          onGoHome={handleNavigateHome}
          onPlaySparkle={() => soundscape.playSparkleChime()}
        />
      ) : (
        <main className="flex-1">
          <HeroSection
            onExploreTree={() => scrollToSection('tree-experience')}
            onCreateGift={() => scrollToSection('create-gift')}
          />

          <ChristmasTree
            messages={CHRISTMAS_MESSAGES}
            openedGiftIds={openedGiftIds}
            activeGiftId={selectedGift?.slotId ?? null}
            onSelectGift={handleSelectTreeGift}
          />

          <CreateGift
            onShowToast={showToast}
            onOpenGeneratedGift={handleOpenGeneratedGift}
          />

          <AboutSection />
        </main>
      )}

      <Footer />

      <GiftRevealModal
        isOpen={Boolean(selectedGift)}
        message={selectedGift?.message ?? null}
        styleId={selectedGift?.styleId ?? 'classic-red'}
        onClose={() => setSelectedGift(null)}
        onOpenAnother={handleOpenAnotherGift}
        onShareMessage={handleShareTreeMessage}
      />

      <Toast toast={toast} />
    </div>
  );
}

export default App;

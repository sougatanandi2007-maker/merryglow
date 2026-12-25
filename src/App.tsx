import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ChristmasTree, TREE_GIFTS, TreeGiftSlot } from './components/ChristmasTree';
import { CreateGift } from './components/CreateGift';
import { Footer } from './components/Footer';
import { GiftRevealModal } from './components/GiftRevealModal';
import { HeroSection } from './components/HeroSection';
import { MemoryCardsSection } from './components/MemoryCardsSection';
import { Navbar } from './components/Navbar';
import { SecretSantaSection } from './components/SecretSantaSection';
import { SharedGiftPage } from './components/SharedGiftPage';
import { SharedMemoryPage } from './components/SharedMemoryPage';
import { SharedWishPage } from './components/SharedWishPage';
import { Snowfall } from './components/Snowfall';
import { Toast, ToastState } from './components/Toast';
import { WishWall } from './components/WishWall';
import { CHRISTMAS_MESSAGES } from './data/messages';
import { ChristmasMessage, SnowIntensity, WrappingStyleId } from './types/gift';
import {
  buildShareUrl,
  decodeGiftPayload,
  decodeMemoryPayload,
  decodeWishPayload,
} from './utils/giftCodec';
import { shareOrCopyUrl } from './utils/shareUtils';
import { soundscape } from './utils/soundscape';

interface SelectedGift {
  slotId: string;
  styleId: WrappingStyleId;
  message: ChristmasMessage;
}

export function App() {
  const [locationSearch, setLocationSearch] = useState(() => window.location.search);
  const [pathname, setPathname] = useState(() => window.location.pathname);

  const [snowIntensity, setSnowIntensity] = useState<SnowIntensity>('classic');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const [openedGiftIds, setOpenedGiftIds] = useState<Set<string>>(() => new Set());
  const [selectedGift, setSelectedGift] = useState<SelectedGift | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const isSharedWishRoute = pathname === '/wish';
  const isSharedMemoryRoute = pathname === '/memory';
  const isSharedGiftRoute =
    pathname === '/gift' ||
    (!isSharedWishRoute &&
      !isSharedMemoryRoute &&
      new URLSearchParams(locationSearch).has('data'));

  const isAnySharedView = isSharedGiftRoute || isSharedWishRoute || isSharedMemoryRoute;

  const decodedSharedGift = useMemo(() => {
    if (!isSharedGiftRoute) return null;
    const params = new URLSearchParams(locationSearch);
    return decodeGiftPayload(params.get('data'));
  }, [isSharedGiftRoute, locationSearch]);

  const decodedSharedWish = useMemo(() => {
    if (!isSharedWishRoute) return null;
    const params = new URLSearchParams(locationSearch);
    return decodeWishPayload(params.get('data'));
  }, [isSharedWishRoute, locationSearch]);

  const decodedSharedMemory = useMemo(() => {
    if (!isSharedMemoryRoute) return null;
    const params = new URLSearchParams(locationSearch);
    return decodeMemoryPayload(params.get('data'));
  }, [isSharedMemoryRoute, locationSearch]);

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
    if (isAnySharedView) {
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
    if (isAnySharedView) {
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
    const pool =
      remaining.length > 0
        ? remaining
        : TREE_GIFTS.filter((g) => g.id !== selectedGift?.slotId);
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

    await shareOrCopyUrl({
      title: `MerryGlow — ${msg.title}`,
      text: msg.message,
      url: shareUrl,
      onToast: showToast,
    });
  };

  const navigateToGeneratedUrl = (fullUrl: string) => {
    try {
      const parsed = new URL(fullUrl);
      window.history.pushState({}, '', `${parsed.pathname}${parsed.search}`);
      setPathname(parsed.pathname);
      setLocationSearch(parsed.search);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      showToast('Invalid share URL.', 'error');
    }
  };

  return (
    <div
      data-reduced-motion={reducedMotion ? 'true' : 'false'}
      className="relative flex min-h-screen flex-col"
    >
      <Snowfall intensity={snowIntensity} reducedMotion={reducedMotion} />

      <Navbar
        onNavigateHome={handleNavigateHome}
        onNavigateSection={scrollToSection}
        snowIntensity={snowIntensity}
        onChangeSnowIntensity={setSnowIntensity}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
        isSharedView={isAnySharedView}
      />

      {isSharedWishRoute && decodedSharedWish ? (
        <SharedWishPage
          key={locationSearch}
          decoded={decodedSharedWish}
          onCreateWish={() => scrollToSection('wish-wall')}
          onGoHome={handleNavigateHome}
        />
      ) : isSharedMemoryRoute && decodedSharedMemory ? (
        <SharedMemoryPage
          key={locationSearch}
          decoded={decodedSharedMemory}
          onCreateMemory={() => scrollToSection('memories')}
          onGoHome={handleNavigateHome}
        />
      ) : isSharedGiftRoute && decodedSharedGift ? (
        <SharedGiftPage
          key={locationSearch}
          decoded={decodedSharedGift}
          reducedMotion={reducedMotion}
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

          <WishWall
            onShowToast={showToast}
            onOpenGeneratedWish={navigateToGeneratedUrl}
          />

          <CreateGift
            onShowToast={showToast}
            onOpenGeneratedGift={navigateToGeneratedUrl}
          />

          <SecretSantaSection
            onShowToast={showToast}
            onOpenGeneratedGift={navigateToGeneratedUrl}
          />

          <MemoryCardsSection
            onShowToast={showToast}
            onOpenGeneratedMemory={navigateToGeneratedUrl}
          />

          <AboutSection />
        </main>
      )}

      <Footer />

      <GiftRevealModal
        isOpen={Boolean(selectedGift)}
        message={selectedGift?.message ?? null}
        styleId={selectedGift?.styleId ?? 'classic-red'}
        reducedMotion={reducedMotion}
        onClose={() => setSelectedGift(null)}
        onOpenAnother={handleOpenAnotherGift}
        onCreateAnother={() => scrollToSection('create-gift')}
        onShareMessage={handleShareTreeMessage}
      />

      <Toast toast={toast} />
    </div>
  );
}

export default App;

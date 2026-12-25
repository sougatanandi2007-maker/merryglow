import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChristmasTreeSection } from './components/ChristmasTreeSection';
import { ChristmasWishesSection } from './components/ChristmasWishesSection';
import { ChurchGateSection } from './components/ChurchGateSection';
import { ChurchSection } from './components/ChurchSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { NativityStorySection } from './components/NativityStorySection';
import { Navbar } from './components/Navbar';
import { SantaWorldSection } from './components/SantaWorldSection';
import { SharedGiftPage } from './components/SharedGiftPage';
import { Snowfall } from './components/Snowfall';
import { Toast, ToastState } from './components/Toast';
import { decodeGiftPayload } from './utils/giftCodec';
import { soundscape } from './utils/soundscape';

export function App() {
  const [locationSearch, setLocationSearch] = useState(() => window.location.search);
  const [pathname, setPathname] = useState(() => window.location.pathname);

  const [snowEnabled, setSnowEnabled] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const isSharedGiftRoute =
    pathname === '/gift' || new URLSearchParams(locationSearch).has('data');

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

  const showToast = useCallback(
    (message: string, variant: 'success' | 'error' = 'success') => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), message, variant });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3200);
    },
    []
  );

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

  const handleCelebrate = () => {
    soundscape.playSparkleChime();
    scrollToSection('tree');
    showToast('Welcome to the Christmas Tree! Decorate & share your holiday spirit.');
  };

  if (isSharedGiftRoute) {
    return (
      <div className="relative min-h-screen bg-[#071426] text-[#FFF8E9]">
        <Snowfall intensity={snowEnabled ? 'classic' : 'off'} />
        <Navbar
          snowEnabled={snowEnabled}
          onToggleSnow={() => setSnowEnabled((prev) => !prev)}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          onNavigateSection={scrollToSection}
          onNavigateHome={handleNavigateHome}
          onCelebrate={handleCelebrate}
        />
        {decodedSharedGift && (
          <SharedGiftPage
            decoded={decodedSharedGift}
            onCreateNewGift={() => scrollToSection('wishes')}
            onGoHome={handleNavigateHome}
            onPlaySparkle={() => soundscape.playSparkleChime()}
          />
        )}
        <Toast toast={toast} />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#071426] text-[#FFF8E9]">
      <Snowfall intensity={snowEnabled ? 'classic' : 'off'} />

      <Navbar
        snowEnabled={snowEnabled}
        onToggleSnow={() => setSnowEnabled((prev) => !prev)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onNavigateSection={scrollToSection}
        onNavigateHome={handleNavigateHome}
        onCelebrate={handleCelebrate}
      />

      <main>
        <HeroSection
          onExploreStory={() => scrollToSection('story')}
          onEnterWonderland={() => scrollToSection('church')}
        />

        <ChurchSection onExploreChurch={() => scrollToSection('church-gate')} />

        <ChurchGateSection />

        <NativityStorySection />

        <SantaWorldSection />

        <ChristmasTreeSection />

        <ChristmasWishesSection onShowToast={showToast} />
      </main>

      <Footer
        onNavigateSection={scrollToSection}
        onNavigateHome={handleNavigateHome}
      />

      <Toast toast={toast} />
    </div>
  );
}

export default App;

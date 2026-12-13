import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Header, type InteractiveMode, type PageId } from './components/Header';
import { HeroMasthead } from './components/HeroMasthead';
import { LiteraryFacesSection } from './components/LiteraryFacesSection';
import { ShortStoryOverviewPage } from './components/ShortStoryOverviewPage';
import { LibraryCorner } from './components/LibraryCorner';
import { TimelineScrollytelling } from './components/TimelineScrollytelling';
import { InteractiveGameSection } from './components/InteractiveGameSection';
import { StudyAssistantWidget } from './components/StudyAssistantWidget';
import { SITE } from './data/content';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => {
    if (typeof window !== 'undefined' && window.location.hash.includes('book=')) {
      return 'thu-vien';
    }
    return 'home';
  });
  const [interactiveMode, setInteractiveMode] =
    useState<InteractiveMode>('character-chat');
  const [selectedEraContext, setSelectedEraContext] = useState<string | null>(
    null
  );
  const [timelineResetKey, setTimelineResetKey] = useState(0);
  const [literaryFacesResetKey, setLiteraryFacesResetKey] = useState(0);
  const [libraryState, setLibraryState] = useState<{
    isOpen: boolean;
    activeStoryId: string | null;
  }>({ isOpen: false, activeStoryId: null });

  const handleSelectPage = (page: PageId) => {
    if (
      page !== 'thu-vien' &&
      typeof window !== 'undefined' &&
      window.location.hash.includes('book=')
    ) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
    if (page === 'truc-thoi-gian') {
      setTimelineResetKey((k) => k + 1);
    }
    if (page === 'guong-mat-van-dan') {
      setLiteraryFacesResetKey((k) => k + 1);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectInteractiveMode = (mode: InteractiveMode) => {
    if (
      typeof window !== 'undefined' &&
      window.location.hash.includes('book=')
    ) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
    setInteractiveMode(mode);
    setActivePage('tro-choi-tuong-tac');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F5EB] text-[#1C1917]">
      <Header
        activePage={activePage}
        activeInteractiveMode={interactiveMode}
        onSelectPage={handleSelectPage}
        onSelectInteractiveMode={handleSelectInteractiveMode}
      />

      <main className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {activePage === 'home' && (
            <motion.div
              key="page-home"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              <HeroMasthead onSelectPage={handleSelectPage} />
            </motion.div>
          )}

          {activePage === 'khai-quat' && (
            <motion.div
              key="page-overview"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              <ShortStoryOverviewPage onSelectPage={handleSelectPage} />
            </motion.div>
          )}

          {activePage === 'thu-vien' && (
            <motion.div
              key="page-library"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              <LibraryCorner onBookStateChange={setLibraryState} />
            </motion.div>
          )}

          {activePage === 'guong-mat-van-dan' && (
            <motion.div
              key="page-literary-faces"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              <LiteraryFacesSection resetSignal={literaryFacesResetKey} />
            </motion.div>
          )}

          {activePage === 'truc-thoi-gian' && (
            <motion.div
              key="page-timeline"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              <TimelineScrollytelling resetSignal={timelineResetKey} />
            </motion.div>
          )}

          {activePage === 'tro-choi-tuong-tac' && (
            <motion.div
              key="page-interactive"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              <InteractiveGameSection
                activeMode={interactiveMode}
                onChangeMode={setInteractiveMode}
                selectedEraContext={selectedEraContext}
                onClearEraContext={() => setSelectedEraContext(null)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-[#E2D8C8] bg-[#F3EDE2] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#57534E]">
          <div>
            <span className="font-['Playfair_Display',Georgia,serif] font-bold text-[#1A1A1A]">
              {SITE.title === '[NHÓM ĐIỀN]'
                ? 'Bảo tàng Số Truyện Ngắn Việt Nam'
                : SITE.title}
            </span>
            {SITE.school !== '[NHÓM ĐIỀN]' && (
              <>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>Trường: {SITE.school}</span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-5 uppercase tracking-[0.04em] text-xs">
            <button
              type="button"
              onClick={() => handleSelectPage('home')}
              className={`cursor-pointer transition-colors ${
                activePage === 'home' ? 'text-[#8B1E1E] font-medium' : 'hover:text-[#8B1E1E]'
              }`}
            >
              TRANG CHỦ
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage('khai-quat')}
              className={`cursor-pointer transition-colors ${
                activePage === 'khai-quat' ? 'text-[#8B1E1E] font-medium' : 'hover:text-[#8B1E1E]'
              }`}
            >
              GIỚI THIỆU
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage('thu-vien')}
              className={`cursor-pointer transition-colors ${
                activePage === 'thu-vien' ? 'text-[#8B1E1E] font-medium' : 'hover:text-[#8B1E1E]'
              }`}
            >
              GÓC NHỎ THƯ VIỆN
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage('guong-mat-van-dan')}
              className={`cursor-pointer transition-colors ${
                activePage === 'guong-mat-van-dan'
                  ? 'text-[#8B1E1E] font-medium'
                  : 'hover:text-[#8B1E1E]'
              }`}
            >
              GƯƠNG MẶT VĂN ĐÀN
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage('truc-thoi-gian')}
              className={`cursor-pointer transition-colors ${
                activePage === 'truc-thoi-gian' ? 'text-[#8B1E1E] font-medium' : 'hover:text-[#8B1E1E]'
              }`}
            >
              TRỤC THỜI GIAN
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage('tro-choi-tuong-tac')}
              className={`cursor-pointer transition-colors ${
                activePage === 'tro-choi-tuong-tac' ? 'text-[#8B1E1E] font-medium' : 'hover:text-[#8B1E1E]'
              }`}
            >
              TRÒ CHƠI TƯƠNG TÁC
            </button>
          </div>
        </div>
      </footer>
      <StudyAssistantWidget
        isHidden={libraryState.isOpen}
        activeStoryId={libraryState.activeStoryId}
      />
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';

export type PageId =
  | 'home'
  | 'khai-quat'
  | 'thu-vien'
  | 'guong-mat-van-dan'
  | 'truc-thoi-gian'
  | 'tro-choi-tuong-tac';
export type InteractiveMode = 'character-chat' | 'magnifier-game';

interface HeaderProps {
  activePage: PageId;
  activeInteractiveMode: InteractiveMode;
  onSelectPage: (page: PageId) => void;
  onSelectInteractiveMode: (mode: InteractiveMode) => void;
}

export function Header({
  activePage,
  activeInteractiveMode,
  onSelectPage,
  onSelectInteractiveMode,
}: HeaderProps) {
  const [flowDropdownOpen, setFlowDropdownOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const flowDropdownRef = useRef<HTMLDivElement>(null);

  const isLiteraryFlowActive =
    activePage === 'truc-thoi-gian' || activePage === 'guong-mat-van-dan';

  useEffect(() => {
    if (!flowDropdownOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        flowDropdownRef.current &&
        !flowDropdownRef.current.contains(e.target as Node)
      ) {
        setFlowDropdownOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFlowDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [flowDropdownOpen]);

  const handlePageClick = (page: PageId) => {
    setMobileMenuOpen(false);
    setFlowDropdownOpen(false);
    setDropdownOpen(false);
    onSelectPage(page);
  };

  const handleSubModeClick = (mode: InteractiveMode) => {
    setMobileMenuOpen(false);
    setFlowDropdownOpen(false);
    setDropdownOpen(false);
    onSelectInteractiveMode(mode);
  };

  const navLinkClass = (isActive: boolean) =>
    `whitespace-nowrap shrink-0 py-1 uppercase tracking-[0.05em] transition-colors relative cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#8B1E1E] after:transition-all after:duration-200 ${
      isActive
        ? 'text-[#8B1E1E] font-semibold after:w-full'
        : 'text-[#44403C] hover:text-[#8B1E1E] after:w-0 hover:after:w-full'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F9F6F0]/95 backdrop-blur-md border-b border-[#E2D9C8]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 xl:gap-8">
        {/* Zone 1: Two-line stacked museum brand lockup */}
        <button
          type="button"
          onClick={() => handlePageClick('home')}
          className="flex flex-col items-start justify-center shrink-0 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E1E]"
        >
          <span className="font-fegon text-[11px] sm:text-[12px] font-semibold tracking-[0.06em] text-[#4A4540] leading-none mb-1 whitespace-nowrap">
            Không gian trải nghiệm
          </span>
          <span className="font-fegon text-[19px] sm:text-[22px] font-bold tracking-[0.04em] text-[#8B1E1E] uppercase leading-none whitespace-nowrap group-hover:text-[#6D1515] transition-colors">
            TRUYỆN NGẮN SỐ
          </span>
        </button>

        {/* Zone 2: Primary navigation links (single-line, uppercase) */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-[11.5px] xl:text-[12.5px] font-medium text-[#44403C]"
        >
          <button
            type="button"
            onClick={() => handlePageClick('home')}
            className={navLinkClass(activePage === 'home')}
          >
            TRANG CHỦ
          </button>

          <button
            type="button"
            onClick={() => handlePageClick('khai-quat')}
            className={navLinkClass(activePage === 'khai-quat')}
          >
            GIỚI THIỆU
          </button>

          <button
            type="button"
            onClick={() => handlePageClick('thu-vien')}
            className={navLinkClass(activePage === 'thu-vien')}
          >
            GÓC NHỎ THƯ VIỆN
          </button>

          {/* Literary Flow with Hover & Click Dropdown */}
          <div
            ref={flowDropdownRef}
            className="relative"
            onMouseEnter={() => setFlowDropdownOpen(true)}
            onMouseLeave={() => setFlowDropdownOpen(false)}
          >
            <button
              type="button"
              aria-expanded={flowDropdownOpen}
              aria-haspopup="menu"
              onClick={() => setFlowDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 uppercase tracking-[0.05em] transition-colors cursor-pointer relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#8B1E1E] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E1E] ${
                isLiteraryFlowActive
                  ? 'text-[#8B1E1E] font-semibold after:w-full'
                  : 'text-[#44403C] hover:text-[#8B1E1E] after:w-0 hover:after:w-full'
              }`}
            >
              <span>DÒNG CHẢY VĂN HỌC</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  flowDropdownOpen ? 'rotate-180 text-[#8B1E1E]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {flowDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  role="menu"
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="bg-[#FBF7EE] border border-[#D4CBB8] shadow-[0_14px_32px_-12px_rgba(28,25,23,0.18)] py-1.5">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handlePageClick('truc-thoi-gian')}
                      className={`w-full text-left px-4 py-2.5 transition-colors cursor-pointer ${
                        activePage === 'truc-thoi-gian'
                          ? 'bg-[#EFE8D8] text-[#8B1E1E]'
                          : 'text-[#1C1917] hover:bg-[#EFE8D8] hover:text-[#8B1E1E]'
                      }`}
                    >
                      <span
                        className={`block text-sm ${
                          activePage === 'truc-thoi-gian'
                            ? 'font-medium'
                            : 'font-normal'
                        }`}
                      >
                        Trục thời gian
                      </span>
                      <span className="block text-[11.5px] text-[#57534E] mt-0.5 leading-snug font-normal">
                        Tiến trình 4 giai đoạn lịch sử
                      </span>
                    </button>
                    <div className="mx-4 border-t border-[#E6DEC8]" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handlePageClick('guong-mat-van-dan')}
                      className={`w-full text-left px-4 py-2.5 transition-colors cursor-pointer ${
                        activePage === 'guong-mat-van-dan'
                          ? 'bg-[#EFE8D8] text-[#8B1E1E]'
                          : 'text-[#1C1917] hover:bg-[#EFE8D8] hover:text-[#8B1E1E]'
                      }`}
                    >
                      <span
                        className={`block text-sm ${
                          activePage === 'guong-mat-van-dan'
                            ? 'font-medium'
                            : 'font-normal'
                        }`}
                      >
                        Gương mặt văn đàn
                      </span>
                      <span className="block text-[11.5px] text-[#57534E] mt-0.5 leading-snug font-normal">
                        10 tác giả truyện ngắn tiêu biểu
                      </span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive Game with Hover Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              onClick={() => {
                handlePageClick('tro-choi-tuong-tac');
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 uppercase tracking-[0.05em] transition-colors cursor-pointer relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#8B1E1E] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E1E] ${
                activePage === 'tro-choi-tuong-tac'
                  ? 'text-[#8B1E1E] font-semibold after:w-full'
                  : 'text-[#44403C] hover:text-[#8B1E1E] after:w-0 hover:after:w-full'
              }`}
            >
              <span>TRÒ CHƠI TƯƠNG TÁC</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180 text-[#8B1E1E]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  role="menu"
                  className="absolute left-0 top-full pt-2 w-64 z-50"
                >
                  <div className="bg-[#FBF7EE] border border-[#D4CBB8] shadow-[0_14px_32px_-12px_rgba(28,25,23,0.18)] py-1.5">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleSubModeClick('character-chat')}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer whitespace-nowrap ${
                        activePage === 'tro-choi-tuong-tac' &&
                        activeInteractiveMode === 'character-chat'
                          ? 'bg-[#EFE8D8] text-[#8B1E1E] font-medium'
                          : 'text-[#1C1917] hover:bg-[#EFE8D8] hover:text-[#8B1E1E]'
                      }`}
                    >
                      Trò chuyện cùng nhân vật
                    </button>
                    <div className="mx-4 border-t border-[#E6DEC8]" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleSubModeClick('magnifier-game')}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer whitespace-nowrap ${
                        activePage === 'tro-choi-tuong-tac' &&
                        activeInteractiveMode === 'magnifier-game'
                          ? 'bg-[#EFE8D8] text-[#8B1E1E] font-medium'
                          : 'text-[#1C1917] hover:bg-[#EFE8D8] hover:text-[#8B1E1E]'
                      }`}
                    >
                      Trò chơi kính lúp
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Zone 3: Mobile menu button */}
        <div className="flex items-center shrink-0 lg:hidden">
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 text-[#1C1917] hover:text-[#8B1E1E] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-[#DED6C4] bg-[#FBF7EE] overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              <button
                type="button"
                onClick={() => handlePageClick('home')}
                className={`w-full text-left px-3 py-3 text-sm font-medium uppercase tracking-[0.05em] transition-colors ${
                  activePage === 'home'
                    ? 'bg-[#EFE8D8] text-[#8B1E1E]'
                    : 'text-[#1C1917] hover:bg-[#EFE8D8]'
                }`}
              >
                TRANG CHỦ
              </button>
              <button
                type="button"
                onClick={() => handlePageClick('khai-quat')}
                className={`w-full text-left px-3 py-3 text-sm font-medium uppercase tracking-[0.05em] transition-colors ${
                  activePage === 'khai-quat'
                    ? 'bg-[#EFE8D8] text-[#8B1E1E]'
                    : 'text-[#1C1917] hover:bg-[#EFE8D8]'
                }`}
              >
                GIỚI THIỆU
              </button>
              <button
                type="button"
                onClick={() => handlePageClick('thu-vien')}
                className={`w-full text-left px-3 py-3 text-sm font-medium uppercase tracking-[0.05em] transition-colors ${
                  activePage === 'thu-vien'
                    ? 'bg-[#EFE8D8] text-[#8B1E1E]'
                    : 'text-[#1C1917] hover:bg-[#EFE8D8]'
                }`}
              >
                GÓC NHỎ THƯ VIỆN
              </button>
              <div className="pt-2 pb-1 px-3 border-t border-[#E6DEC8] mt-1">
                <p
                  className={`text-xs font-semibold uppercase tracking-[0.05em] mb-1.5 ${
                    isLiteraryFlowActive ? 'text-[#8B1E1E]' : 'text-[#57534E]'
                  }`}
                >
                  DÒNG CHẢY VĂN HỌC
                </p>
                <div className="flex flex-col gap-1 pl-2">
                  <button
                    type="button"
                    onClick={() => handlePageClick('truc-thoi-gian')}
                    className={`w-full text-left px-3 py-2.5 text-sm transition-colors ${
                      activePage === 'truc-thoi-gian'
                        ? 'bg-[#EFE8D8] text-[#8B1E1E] font-medium'
                        : 'text-[#1C1917] hover:bg-[#EFE8D8] hover:text-[#8B1E1E]'
                    }`}
                  >
                    <span className="block">Trục thời gian</span>
                    <span className="block text-[11.5px] text-[#57534E] font-normal mt-0.5">
                      Tiến trình 4 giai đoạn lịch sử
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePageClick('guong-mat-van-dan')}
                    className={`w-full text-left px-3 py-2.5 text-sm transition-colors ${
                      activePage === 'guong-mat-van-dan'
                        ? 'bg-[#EFE8D8] text-[#8B1E1E] font-medium'
                        : 'text-[#1C1917] hover:bg-[#EFE8D8] hover:text-[#8B1E1E]'
                    }`}
                  >
                    <span className="block">Gương mặt văn đàn</span>
                    <span className="block text-[11.5px] text-[#57534E] font-normal mt-0.5">
                      10 tác giả truyện ngắn tiêu biểu
                    </span>
                  </button>
                </div>
              </div>
              <div className="pt-2 pb-1 px-3 border-t border-[#E6DEC8] mt-1">
                <p className="text-xs font-semibold uppercase tracking-[0.05em] text-[#57534E] mb-1.5">
                  TRÒ CHƠI TƯƠNG TÁC
                </p>
                <div className="flex flex-col gap-1 pl-2">
                  <button
                    type="button"
                    onClick={() => handleSubModeClick('character-chat')}
                    className={`w-full text-left px-3 py-2.5 text-sm transition-colors ${
                      activePage === 'tro-choi-tuong-tac' &&
                      activeInteractiveMode === 'character-chat'
                        ? 'bg-[#EFE8D8] text-[#8B1E1E] font-medium'
                        : 'text-[#1C1917] hover:bg-[#EFE8D8] hover:text-[#8B1E1E]'
                    }`}
                  >
                    Trò chuyện cùng nhân vật
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSubModeClick('magnifier-game')}
                    className={`w-full text-left px-3 py-2.5 text-sm transition-colors ${
                      activePage === 'tro-choi-tuong-tac' &&
                      activeInteractiveMode === 'magnifier-game'
                        ? 'bg-[#EFE8D8] text-[#8B1E1E] font-medium'
                        : 'text-[#1C1917] hover:bg-[#EFE8D8] hover:text-[#8B1E1E]'
                    }`}
                  >
                    Trò chơi kính lúp
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

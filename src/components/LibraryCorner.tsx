import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { LIBRARY_BOOKS, type LibraryBook } from '../data/content';
import libraryWallBg from '../assets/images/library_wall_bg_1797087734562.jpg';

function parseBookHash(): { bookId: string; spreadIndex: number } | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || !raw.includes('book=')) return null;
  const params = new URLSearchParams(raw);
  const bookId = params.get('book');
  if (!bookId) return null;
  const book = LIBRARY_BOOKS.find((b) => b.id === bookId);
  if (!book) return null;
  const parsedSpread = Number.parseInt(params.get('spread') ?? '0', 10);
  const spreadIndex = Number.isFinite(parsedSpread)
    ? Math.max(0, Math.min(book.stories.length - 1, parsedSpread))
    : 0;
  return { bookId: book.id, spreadIndex };
}

function writeBookHash(bookId: string | null, spreadIndex: number) {
  if (typeof window === 'undefined') return;
  const base = `${window.location.pathname}${window.location.search}`;
  if (!bookId) {
    if (window.location.hash) {
      window.history.replaceState(null, '', base);
    }
    return;
  }
  const nextHash = `#book=${encodeURIComponent(bookId)}&spread=${spreadIndex}`;
  if (window.location.hash !== nextHash) {
    window.history.replaceState(null, '', `${base}${nextHash}`);
  }
}

interface FrontBookCoverProps {
  book: LibraryBook;
  prefersReducedMotion: boolean;
  onSelect: (book: LibraryBook) => void;
}

function FrontBookCover({
  book,
  prefersReducedMotion,
  onSelect,
}: FrontBookCoverProps) {
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 10,
      rotateY: x * 12,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(book)}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      animate={{
        y: hovered ? (prefersReducedMotion ? -4 : -14) : 0,
        rotateX: hovered && !prefersReducedMotion ? tilt.rotateX : 0,
        rotateY: hovered && !prefersReducedMotion ? tilt.rotateY : 0,
        boxShadow: hovered
          ? '0 24px 36px -10px rgba(92, 46, 18, 0.45), 0 0 28px rgba(245, 194, 91, 0.28)'
          : '0 12px 22px -8px rgba(28, 20, 14, 0.42)',
      }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { type: 'spring', stiffness: 280, damping: 22 }
      }
      style={{
        transformPerspective: 1000,
        backgroundColor: book.coverColor,
        color: book.textColor,
      }}
      aria-label={`Mở cuốn sách chủ đề: ${book.theme}`}
      className="group relative w-[160px] sm:w-[175px] md:w-full shrink-0 snap-start aspect-[3/4] rounded-r-[5px] rounded-l-[2px] text-left cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E1E]"
    >
      {/* Left Spine Binding Groove & Subtle Cloth Sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(0,0,0,0.34) 0%, rgba(255,255,255,0.16) 6%, rgba(0,0,0,0.12) 10%, rgba(255,255,255,0.06) 15%, rgba(0,0,0,0) 28%, rgba(0,0,0,0.12) 100%)',
        }}
      />

      {/* Right Paper Block Edge Hint */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 bottom-1.5 right-0 w-[3px] opacity-60"
        style={{
          background:
            'repeating-linear-gradient(180deg, #EFE7D4 0px, #EFE7D4 2px, #C7B99D 3px)',
        }}
      />

      {/* Classical Double Ornamental Border Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 sm:inset-3 border rounded-[2px] opacity-65"
        style={{ borderColor: book.accentColor }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 sm:inset-4 border rounded-[1px] opacity-35"
        style={{ borderColor: book.accentColor }}
      />

      {/* Corner Diamond Ornaments */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 left-4 w-1.5 h-1.5 rotate-45 opacity-75"
        style={{ backgroundColor: book.accentColor }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 right-4 w-1.5 h-1.5 rotate-45 opacity-75"
        style={{ backgroundColor: book.accentColor }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 left-4 w-1.5 h-1.5 rotate-45 opacity-75"
        style={{ backgroundColor: book.accentColor }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3.5 right-4 w-1.5 h-1.5 rotate-45 opacity-75"
        style={{ backgroundColor: book.accentColor }}
      />

      {/* Book Front Cover Typography Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-5 lg:p-6 pl-5 sm:pl-6 lg:pl-7 text-center">
        {/* Top Stamp Code */}
        <div className="flex flex-col items-center gap-1 pt-0.5">
          <span
            className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase opacity-85 tabular-nums"
            style={{ color: book.accentColor }}
          >
            Tập {book.code}
          </span>
          <span
            aria-hidden="true"
            className="w-8 h-px opacity-60"
            style={{ backgroundColor: book.accentColor }}
          />
        </div>

        {/* Center Title & Subtitle */}
        <div className="my-auto py-1">
          <h3 className="font-serif text-sm sm:text-base lg:text-[1.04rem] font-bold uppercase tracking-[0.02em] leading-snug">
            {book.theme}
          </h3>

          <div
            aria-hidden="true"
            className="mx-auto my-2 w-10 h-px opacity-55"
            style={{ backgroundColor: book.accentColor }}
          />

          <p className="font-sans text-[11px] sm:text-xs leading-relaxed opacity-88 line-clamp-3">
            {book.subtitle}
          </p>
        </div>

        {/* Bottom Publisher Tag */}
        <div className="pb-0.5">
          <span
            className="inline-flex items-center gap-1.5 text-[10px] tracking-widest uppercase opacity-80 group-hover:opacity-100 transition-opacity"
            style={{ color: book.accentColor }}
          >
            <BookOpen className="w-3 h-3" />
            <span>Mở 3 truyện</span>
          </span>
        </div>
      </div>
    </motion.button>
  );
}

interface LibraryCornerProps {
  onBookStateChange?: (state: {
    isOpen: boolean;
    activeStoryId: string | null;
  }) => void;
}

export function LibraryCorner({ onBookStateChange }: LibraryCornerProps = {}) {
  const initialHash = useMemo(() => parseBookHash(), []);
  const [openBookId, setOpenBookId] = useState<string | null>(
    initialHash?.bookId ?? null
  );
  const [spreadIndex, setSpreadIndex] = useState<number>(
    initialHash?.spreadIndex ?? 0
  );
  const [mobileSide, setMobileSide] = useState<'left' | 'right'>('left');
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(
    () => {
      if (typeof window === 'undefined') return false;
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
  );

  const [flipState, setFlipState] = useState<{
    seq: number;
    dir: 'next' | 'prev';
  }>({ seq: 0, dir: 'next' });

  const dragStartRef = useRef<{
    x: number;
    y: number;
    pointerType: string;
  } | null>(null);

  const openBook: LibraryBook | null = useMemo(
    () => LIBRARY_BOOKS.find((b) => b.id === openBookId) ?? null,
    [openBookId]
  );

  const activeStory = openBook ? openBook.stories[spreadIndex] : null;
  const lastStoryIdRef = useRef<string | null>(null);
  if (activeStory?.id) {
    lastStoryIdRef.current = activeStory.id;
  }

  useEffect(() => {
    onBookStateChange?.({
      isOpen: Boolean(openBook),
      activeStoryId: activeStory?.id ?? lastStoryIdRef.current,
    });
  }, [openBook, activeStory, onBookStateChange]);

  useEffect(() => {
    return () => {
      onBookStateChange?.({
        isOpen: false,
        activeStoryId: lastStoryIdRef.current,
      });
    };
  }, [onBookStateChange]);

  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 767px)');
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onMobileChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    const onMotionChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);

    setIsMobile(mqMobile.matches);
    setPrefersReducedMotion(mqMotion.matches);

    mqMobile.addEventListener('change', onMobileChange);
    mqMotion.addEventListener('change', onMotionChange);
    return () => {
      mqMobile.removeEventListener('change', onMobileChange);
      mqMotion.removeEventListener('change', onMotionChange);
    };
  }, []);

  useEffect(() => {
    writeBookHash(openBookId, spreadIndex);
  }, [openBookId, spreadIndex]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseBookHash();
      if (parsed) {
        setOpenBookId(parsed.bookId);
        setSpreadIndex(parsed.spreadIndex);
        setMobileSide('left');
      } else {
        setOpenBookId(null);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (openBookId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [openBookId]);

  const triggerLeafFlip = useCallback(
    (dir: 'next' | 'prev') => {
      if (prefersReducedMotion) return;
      setFlipState((prev) => ({ seq: prev.seq + 1, dir }));
    },
    [prefersReducedMotion]
  );

  const handleOpenBook = useCallback((book: LibraryBook, storyIdx = 0) => {
    setOpenBookId(book.id);
    setSpreadIndex(storyIdx);
    setMobileSide('left');
    setFlipState({ seq: 0, dir: 'next' });
  }, []);

  const closeBook = useCallback(() => {
    setOpenBookId(null);
  }, []);

  const jumpToSpread = useCallback(
    (targetIndex: number) => {
      if (!openBook) return;
      const clamped = Math.max(
        0,
        Math.min(openBook.stories.length - 1, targetIndex)
      );
      if (clamped === spreadIndex) {
        setMobileSide('left');
        return;
      }
      triggerLeafFlip(clamped > spreadIndex ? 'next' : 'prev');
      setSpreadIndex(clamped);
      setMobileSide('left');
    },
    [openBook, spreadIndex, triggerLeafFlip]
  );

  const handleNext = useCallback(() => {
    if (!openBook) return;
    if (isMobile) {
      if (mobileSide === 'left') {
        triggerLeafFlip('next');
        setMobileSide('right');
        return;
      }
      if (spreadIndex < openBook.stories.length - 1) {
        triggerLeafFlip('next');
        setSpreadIndex((s) => s + 1);
        setMobileSide('left');
      }
      return;
    }
    if (spreadIndex < openBook.stories.length - 1) {
      triggerLeafFlip('next');
      setSpreadIndex((s) => s + 1);
    }
  }, [isMobile, mobileSide, openBook, spreadIndex, triggerLeafFlip]);

  const handlePrev = useCallback(() => {
    if (!openBook) return;
    if (isMobile) {
      if (mobileSide === 'right') {
        triggerLeafFlip('prev');
        setMobileSide('left');
        return;
      }
      if (spreadIndex > 0) {
        triggerLeafFlip('prev');
        setSpreadIndex((s) => s - 1);
        setMobileSide('right');
      }
      return;
    }
    if (spreadIndex > 0) {
      triggerLeafFlip('prev');
      setSpreadIndex((s) => s - 1);
    }
  }, [isMobile, mobileSide, openBook, spreadIndex, triggerLeafFlip]);

  useEffect(() => {
    if (!openBook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeBook();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openBook, closeBook, handleNext, handlePrev]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      pointerType: e.pointerType,
    };
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start) return;

    if (start.pointerType === 'mouse') {
      const sel = window.getSelection();
      if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) {
        return;
      }
    }

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;

    if (Math.abs(dx) > 24 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const canGoPrev = openBook
    ? isMobile
      ? spreadIndex > 0 || mobileSide === 'right'
      : spreadIndex > 0
    : false;

  const canGoNext = openBook
    ? isMobile
      ? spreadIndex < openBook.stories.length - 1 || mobileSide === 'left'
      : spreadIndex < openBook.stories.length - 1
    : false;

  return (
    <section
      id="thu-vien"
      className="relative min-h-[calc(100vh-145px)] py-12 sm:py-16 bg-[#F9F6F0] paper-grain overflow-hidden"
    >
      {/* Seamless 16:9 warm cream & light beige classical paneled library wall background */}
      <img
        src={libraryWallBg}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center contrast-[1.06]"
      />

      {/* Minimal 5% warm paper wash overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#F9F6F0]/5"
      />

      {/* Warm Golden Lamp Light Atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 left-1/4 -translate-x-1/2 w-[560px] h-[420px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(246, 198, 92, 0.28) 0%, rgba(249, 246, 240, 0) 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Museum Header */}
        <header className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8B1E1E] font-semibold mb-2">
            01 · Bảo tàng Văn học số
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-[0.04em] text-[#1C1917] text-balance">
            Góc nhỏ thư viện
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Chọn một trong 5 ấn phẩm bìa cứng trên kệ gỗ để mở trang sách đôi và khám phá 3 tác phẩm tiêu biểu theo từng chủ đề.
          </p>
        </header>

        {/* Cozy Wooden Shelf Scene with Warm Lamp Glow, 5 Front Covers & Teacup */}
        <div className="relative max-w-6xl mx-auto pt-4 pb-6">
          <div className="relative flex items-end justify-between gap-4 px-1 sm:px-4 pb-0">
            {/* Soft Golden Desk Lamp on Left (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden xl:flex flex-col items-center relative shrink-0 w-20 pb-0.5 select-none"
            >
              <div
                className="pointer-events-none absolute -top-12 -left-4 w-52 h-64 opacity-65"
                style={{
                  background:
                    'radial-gradient(ellipse at 32% 28%, rgba(247, 203, 98, 0.45) 0%, rgba(247, 203, 98, 0.12) 48%, rgba(249, 245, 235, 0) 76%)',
                }}
              />
              <svg
                width="86"
                height="176"
                viewBox="0 0 86 176"
                fill="none"
                className="relative z-10"
              >
                <path
                  d="M28 164V76C28 46 44 30 62 39"
                  stroke="#7B5E2E"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M28 164V76C28 46 44 30 62 39"
                  stroke="#C49A45"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx="63" cy="36" r="3" fill="#9A7432" />
                <path
                  d="M42 56C42 44 52 36 65 38C77 40 84 49 83 60L42 56Z"
                  fill="#2C4A3B"
                  stroke="#1E3328"
                  strokeWidth="1.4"
                />
                <ellipse
                  cx="63"
                  cy="59"
                  rx="14"
                  ry="4"
                  fill="#FDE68A"
                  opacity="0.92"
                />
                <path
                  d="M12 170C12 163 18 160 28 160C38 160 44 163 44 170H12Z"
                  fill="#7B5E2E"
                />
                <rect
                  x="8"
                  y="170"
                  width="40"
                  height="6"
                  rx="1.5"
                  fill="#5D441E"
                />
              </svg>
            </div>

            {/* 5 Upright Front Book Covers (Horizontal scroll on <768px mobile, grid on md+) */}
            <div className="relative z-20 flex-1 min-w-0 flex md:grid md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6 items-end pb-1 overflow-x-auto md:overflow-visible snap-x snap-mandatory px-1 md:px-0">
              {LIBRARY_BOOKS.map((book) => (
                <FrontBookCover
                  key={book.id}
                  book={book}
                  prefersReducedMotion={prefersReducedMotion}
                  onSelect={handleOpenBook}
                />
              ))}
            </div>

            {/* Small Steaming Teacup on Right (Desktop) */}
            <div
              aria-hidden="true"
              className="hidden xl:flex flex-col items-center relative shrink-0 w-16 pb-0.5 select-none"
            >
              <motion.svg
                width="32"
                height="28"
                viewBox="0 0 32 28"
                fill="none"
                className="-mb-1 opacity-55"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: [0, -4, 0], opacity: [0.35, 0.65, 0.35] }
                }
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <path
                  d="M11 25C9 20 14 16 12 10C10 6 13 3 13 3"
                  stroke="#A89F91"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                <path
                  d="M21 25C19 20 24 16 22 10C20 6 23 3 23 3"
                  stroke="#A89F91"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </motion.svg>
              <svg width="52" height="40" viewBox="0 0 52 40" fill="none">
                <ellipse cx="24" cy="36" rx="20" ry="3" fill="#D5CCB8" />
                <path
                  d="M38 16C44 16 46 20 45 24C44 28 40 29 36 28"
                  stroke="#C7BFA9"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M10 12H38L34 32C33.6 34.2 31.8 35.5 29.5 35.5H18.5C16.2 35.5 14.4 34.2 14 32L10 12Z"
                  fill="#EFE9D8"
                  stroke="#C7BFA9"
                  strokeWidth="1.2"
                />
                <ellipse cx="24" cy="12" rx="14" ry="3" fill="#8C5A32" />
              </svg>
            </div>
          </div>

          {/* Warm Dark Walnut Wooden Bookshelf Ledge */}
          <div className="relative z-10">
            <div
              className="h-3.5 mx-1 sm:mx-2 rounded-t-[2px]"
              style={{
                background: 'linear-gradient(180deg, #623E2B 0%, #482B1D 100%)',
                boxShadow: 'inset 0 1px 0 rgba(255, 224, 185, 0.2)',
              }}
            />
            <div
              className="h-6 rounded-[2px] relative overflow-hidden"
              style={{
                background: 'linear-gradient(180deg, #3D2316 0%, #26140C 100%)',
                boxShadow:
                  '0 18px 34px -10px rgba(28, 20, 14, 0.45), inset 0 1px 0 rgba(255, 218, 178, 0.14)',
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, transparent, transparent 48px, rgba(0,0,0,0.35) 49px, transparent 52px)',
                }}
              />
            </div>
            <div className="flex justify-between px-8 sm:px-16">
              <div className="w-4 h-6 bg-[#24130C] rounded-b-sm shadow-md" />
              <div className="w-4 h-6 bg-[#24130C] rounded-b-sm shadow-md" />
            </div>
          </div>
        </div>
      </div>

      {/* OPEN 2-PAGE BOOK MODAL WITH 3 BOOKMARK TABS & REAL HTML/CSS CONTENT */}
      <AnimatePresence>
        {openBook && activeStory && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1C1917]/65 backdrop-blur-xs overflow-y-auto"
            onClick={closeBook}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Cuốn sách: ${openBook.theme} — ${activeStory.title}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.94, y: 20 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96, y: 14 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 280, damping: 26 }
              }
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[1140px] my-auto pt-9"
            >
              {/* 3 Top Bookmark Tabs (Truyện 1, Truyện 2, Truyện 3) */}
              <div
                className="flex items-end justify-start sm:justify-center gap-2 px-3 sm:px-10 md:pr-[160px] relative z-10 overflow-x-auto"
                role="tablist"
                aria-label="Chuyển nhanh tác phẩm trong cuốn"
              >
                {openBook.stories.map((story, idx) => {
                  const isActive = idx === spreadIndex;
                  return (
                    <button
                      key={story.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => jumpToSpread(idx)}
                      className={`relative px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer rounded-t-md border-t border-x whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#FBF7EE] text-[#8B1E1E] border-[#C9BEA8] -mb-px pb-3 shadow-[0_-4px_12px_rgba(0,0,0,0.08)] z-20 font-semibold'
                          : 'bg-[#E5DCC8] text-[#57534E] border-[#C9BEA8] hover:bg-[#EFE7D5] hover:text-[#1C1917] translate-y-0.5'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block w-1.5 h-3 mr-2 align-middle rounded-xs"
                        style={{
                          backgroundColor: isActive
                            ? openBook.coverColor
                            : '#A89F91',
                        }}
                      />
                      <span>
                        Truyện {idx + 1}: {story.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Close Button (X) */}
              <button
                type="button"
                aria-label="Đóng cuốn sách"
                onClick={closeBook}
                className="absolute top-1 right-1 sm:top-0 sm:right-0 z-30 w-10 h-10 flex items-center justify-center rounded-full bg-[#FBF7EE] text-[#1C1917] border border-[#D4CBB8] shadow-md hover:bg-[#8B1E1E] hover:text-[#F9F5EB] hover:border-[#8B1E1E] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Hardcover Book Binding + Desktop Right-Edge Margin Tabs */}
              <div className="relative flex items-start">
                {/* Hardcover Book Frame */}
                <div
                  className="relative flex-1 min-w-0 p-2.5 sm:p-4 rounded-sm shadow-[0_28px_60px_-15px_rgba(0,0,0,0.55)] z-10"
                  style={{ backgroundColor: openBook.coverColor }}
                >
                  <div
                    className="lib-spread-stage relative bg-[#FBF7EE] border border-[#D8CEBA] rounded-xs overflow-hidden select-text"
                    onPointerDown={handlePointerDown}
                    onPointerUp={handlePointerUp}
                    style={{ touchAction: 'pan-y' }}
                  >
                    {/* Center Spine Crease Shadow (Desktop) */}
                    <div
                      aria-hidden="true"
                      className="hidden md:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 z-20"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(28,25,23,0) 0%, rgba(28,25,23,0.12) 48%, rgba(28,25,23,0.18) 50%, rgba(28,25,23,0.10) 53%, rgba(28,25,23,0) 100%)',
                      }}
                    />

                    {/* Center-Hinged Flipping Leaf (ONLY rotates leaf, never scales text) */}
                    {!prefersReducedMotion && flipState.seq > 0 && (
                      <div
                        key={flipState.seq}
                        aria-hidden="true"
                        className={`lib-flip-leaf ${
                          flipState.dir === 'next'
                            ? 'lib-flip-leaf--next'
                            : 'lib-flip-leaf--prev'
                        }`}
                      />
                    )}

                    {/* Mobile 1-Page Switcher (< 768px) */}
                    <div className="flex md:hidden items-center justify-between gap-2 px-4 py-2.5 bg-[#EFE8D8] border-b border-[#D8CEBA]">
                      <button
                        type="button"
                        onClick={() => {
                          if (mobileSide !== 'left') {
                            triggerLeafFlip('prev');
                            setMobileSide('left');
                          }
                        }}
                        className={`flex-1 py-1.5 text-xs rounded-[3px] text-center cursor-pointer transition-colors ${
                          mobileSide === 'left'
                            ? 'bg-[#FBF7EE] text-[#8B1E1E] font-semibold border border-[#D8CEBA]'
                            : 'text-[#57534E]'
                        }`}
                      >
                        Trang 1 · Tình huống &amp; Chi tiết
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (mobileSide !== 'right') {
                            triggerLeafFlip('next');
                            setMobileSide('right');
                          }
                        }}
                        className={`flex-1 py-1.5 text-xs rounded-[3px] text-center cursor-pointer transition-colors ${
                          mobileSide === 'right'
                            ? 'bg-[#FBF7EE] text-[#8B1E1E] font-semibold border border-[#D8CEBA]'
                            : 'text-[#57534E]'
                        }`}
                      >
                        Trang 2 · Nghệ thuật &amp; Nghị luận
                      </button>
                    </div>

                    {/* 2-Page Spread Content (Real HTML/CSS, >=32px padding near center fold) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 min-h-[460px] md:min-h-[540px] md:max-h-[70vh]">
                      {/* LEFT PAGE: Title, Author, Year, Situation, Key Details */}
                      <div
                        className={`book-page-left p-6 sm:p-8 lg:p-10 md:pr-10 md:border-r md:border-[#E2D8C3] flex flex-col justify-between overflow-y-auto ${
                          isMobile && mobileSide !== 'left' ? 'hidden' : 'flex'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs text-[#78716C] border-b border-[#E6DEC8] pb-3 mb-4">
                            <span className="font-medium text-[#8B1E1E]">
                              Tập {openBook.code} · {openBook.theme}
                            </span>
                            <span className="font-mono tabular-nums">
                              0{spreadIndex + 1} / 0{openBook.stories.length}
                            </span>
                          </div>

                          <h3 className="font-serif text-2xl sm:text-[1.75rem] font-bold uppercase tracking-[0.03em] text-[#1C1917] leading-snug text-balance">
                            {activeStory.title}
                          </h3>
                          <p className="mt-1.5 text-sm text-[#57534E]">
                            Tác giả:{' '}
                            <span className="font-semibold text-[#1C1917]">
                              {activeStory.author}
                            </span>
                            <span className="mx-2" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-mono text-xs tabular-nums">
                              Năm {activeStory.year}
                            </span>
                          </p>

                          <div className="mt-6">
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8B1E1E] mb-2">
                              Tóm tắt tình huống
                            </h4>
                            <p className="font-serif text-[16px] sm:text-[17px] leading-[1.8] text-[#292524]">
                              {activeStory.situation}
                            </p>
                          </div>

                          <div className="mt-6">
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8B1E1E] mb-2.5">
                              Chi tiết đắt
                            </h4>
                            <ul className="space-y-3 text-sm sm:text-[15px] leading-[1.7] text-[#292524]">
                              {activeStory.keyDetails.map((detail, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="font-mono text-xs text-[#8B1E1E] mt-1 shrink-0 tabular-nums"
                                  >
                                    0{i + 1}.
                                  </span>
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-6 pt-3 border-t border-[#E6DEC8] flex items-center justify-between text-xs text-[#78716C] font-serif italic shrink-0">
                          <span>Trang trái · Văn bản &amp; Chi tiết</span>
                          <span className="font-mono not-italic tabular-nums">
                            {spreadIndex * 2 + 1}
                          </span>
                        </div>
                      </div>

                      {/* RIGHT PAGE: Artistry, Common Trap, Open Essay Question */}
                      <div
                        className={`book-page-right p-6 sm:p-8 lg:p-10 md:pl-10 flex flex-col justify-between overflow-y-auto ${
                          isMobile && mobileSide !== 'right' ? 'hidden' : 'flex'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs text-[#78716C] border-b border-[#E6DEC8] pb-3 mb-4">
                            <span>Phân tích &amp; Thảo luận</span>
                            <span className="font-mono tabular-nums">
                              {openBook.code}.{spreadIndex + 1}
                            </span>
                          </div>

                          <div>
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8B1E1E] mb-2">
                              Nghệ thuật
                            </h4>
                            <p className="text-sm sm:text-[15px] leading-[1.75] text-[#292524]">
                              {activeStory.artistry}
                            </p>
                          </div>

                          <div className="mt-6 pt-5 border-t border-[#E4DAC5]">
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8B1E1E] mb-2">
                              Bẫy phân tích hay gặp
                            </h4>
                            <p className="text-sm sm:text-[15px] leading-[1.75] text-[#292524]">
                              {activeStory.commonTrap}
                            </p>
                          </div>

                          <div className="mt-6 p-4 sm:p-5 bg-[#EFE8D8]/75 border border-[#DDD2BA] rounded-xs">
                            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8B1E1E] mb-2">
                              Câu hỏi nghị luận mở
                            </h4>
                            <p className="font-serif text-base sm:text-[17px] italic leading-relaxed text-[#1C1917]">
                              “{activeStory.essayPrompt}”
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 pt-3 border-t border-[#E6DEC8] flex items-center justify-between text-xs text-[#78716C] font-serif italic shrink-0">
                          <span>Trang phải · Nghệ thuật &amp; Nghị luận</span>
                          <span className="font-mono not-italic tabular-nums">
                            {spreadIndex * 2 + 2}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop Right-Edge Margin Tabs (jump directly to each story) */}
                <div
                  className="hidden md:flex flex-col gap-2 pt-8 -ml-px shrink-0 z-20 w-[148px]"
                  role="tablist"
                  aria-orientation="vertical"
                  aria-label="Mục lục truyện lề phải"
                >
                  {openBook.stories.map((story, idx) => {
                    const isSelected = idx === spreadIndex;
                    return (
                      <button
                        key={story.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => jumpToSpread(idx)}
                        title={`Nhảy tới ${story.title}`}
                        className={`flex items-center gap-2 pl-3 pr-3 py-2.5 text-left rounded-r-[4px] border border-l-0 transition-colors cursor-pointer shadow-md whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#8B1E1E] text-[#F9F5EB] border-[#6A1616] font-medium'
                            : 'bg-[#EFE8D8] text-[#1C1917] border-[#C9BEA8] hover:bg-[#FBF7EE]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[11px] shrink-0 tabular-nums ${
                            isSelected ? 'text-[#F9F5EB]/85' : 'text-[#8B1E1E]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-xs truncate">{story.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Navigation Bar: Previous / Indicator / Next */}
              <div className="mt-3 flex items-center justify-between gap-4 text-[#F9F5EB] md:pr-[148px]">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={!canGoPrev}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xs bg-[#FBF7EE]/12 hover:bg-[#FBF7EE]/22 disabled:opacity-35 disabled:cursor-not-allowed text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Trước</span>
                </button>

                <p className="text-xs text-[#E8DFCE] text-center font-mono tabular-nums">
                  {isMobile
                    ? `Truyện ${spreadIndex + 1}/${openBook.stories.length} · Trang ${
                        mobileSide === 'left' ? '1' : '2'
                      }/2 · Vuốt ngang`
                    : `Trang đôi ${spreadIndex + 1} / ${openBook.stories.length} · Phím ← / → hoặc kéo ngang`}
                </p>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!canGoNext}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xs bg-[#FBF7EE]/12 hover:bg-[#FBF7EE]/22 disabled:opacity-35 disabled:cursor-not-allowed text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Sau</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  PenTool,
  X,
} from 'lucide-react';
import {
  LITERARY_FACE_STAGES,
  type LiteraryAuthor,
  type LiteraryFaceStage,
} from '../data/content';
import literaryDeskBg from '../assets/images/literary_desk_bg_clean_1797088586101.jpg';

interface AuthorEntry {
  stage: LiteraryFaceStage;
  author: LiteraryAuthor;
}

const ALL_AUTHORS: AuthorEntry[] = LITERARY_FACE_STAGES.flatMap((stage) =>
  stage.authors.map((author) => ({ stage, author }))
);

interface AuthorPortraitFrameProps {
  author: LiteraryAuthor;
  onOpenDetail: () => void;
}

function AuthorPortraitFrame({
  author,
  onOpenDetail,
}: AuthorPortraitFrameProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [author.id, author.portraitSrc]);

  return (
    <button
      type="button"
      onClick={onOpenDetail}
      aria-label={`Xem giới thiệu tác giả ${author.name}`}
      className="group/portrait relative flex flex-col w-36 sm:w-40 mx-auto aspect-[3/4] bg-[#EFECE6] border border-[#DDD5C7] p-1.5 transition-all duration-200 hover:border-[#8B1E1E]/65 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-16px_rgba(139,30,30,0.3)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E1E]"
    >
      {/* Archival corner ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 left-1 w-2.5 h-2.5 border-t border-l border-[#8B1E1E]/45 z-10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1 right-1 w-2.5 h-2.5 border-t border-r border-[#8B1E1E]/45 z-10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 left-1 w-2.5 h-2.5 border-b border-l border-[#8B1E1E]/45 z-10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1 right-1 w-2.5 h-2.5 border-b border-r border-[#8B1E1E]/45 z-10"
      />

      <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-[#EFECE6]">
        {!hasError && author.portraitSrc ? (
          <>
            <img
              src={author.portraitSrc}
              alt={`Chân dung nhà văn ${author.name}`}
              referrerPolicy="no-referrer"
              onError={() => setHasError(true)}
              className="w-full h-full object-cover object-top grayscale-[16%] contrast-[1.03] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/portrait:scale-[1.035]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1C1917]/65 via-[#1C1917]/20 to-transparent opacity-0 group-hover/portrait:opacity-100 transition-opacity duration-200 flex items-end justify-center pb-2.5"
            >
              <span className="font-['Be_Vietnam_Pro',sans-serif] text-[11px] font-medium uppercase tracking-[0.1em] text-[#F9F6F0]">
                Mở hồ sơ
              </span>
            </div>
          </>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center px-3 text-center bg-[#EFECE6] text-[#6E655B]">
            <svg
              width="44"
              height="44"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
              className="mb-2.5 text-[#8B1E1E]/45"
            >
              <circle
                cx="24"
                cy="17"
                r="7.5"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <path
                d="M10.5 39C12.2 31.8 17.5 28 24 28C30.5 28 35.8 31.8 37.5 39"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-mono text-[11px] text-[#57534E] break-all">
              {author.fileHint}
            </span>
          </div>
        )}
      </div>
    </button>
  );
}

interface StagePortraitCardProps {
  stage: LiteraryFaceStage;
  onSelectAuthor: (entry: AuthorEntry) => void;
}

function StagePortraitCard({ stage, onSelectAuthor }: StagePortraitCardProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = stage.authors.length;
  const currentAuthor = stage.authors[activeIndex] ?? stage.authors[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <article className="rounded-md bg-[#FFFDFB] border border-[#E4DBD0] border-t-[3px] border-t-[#8B1E1E] p-3.5 sm:p-4 shadow-[0_6px_22px_-14px_rgba(26,26,26,0.12)] flex flex-col justify-between">
      <div>
        {/* 1. Compact Card Header: Period Label + Prominent Uppercase Years */}
        <header className="pb-2 mb-2.5 border-b border-[#EFE7DA] flex items-baseline justify-between gap-2">
          <span className="font-['Be_Vietnam_Pro',sans-serif] text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8B1E1E] tabular-nums">
            {stage.stageCode}
          </span>
          <h3 className="font-['Playfair_Display',Georgia,serif] text-sm sm:text-base font-bold uppercase tracking-[0.04em] text-[#1A1A1A] tabular-nums leading-none">
            {stage.periodLabel}
          </h3>
        </header>

        {/* 2. Compact Vertical Portrait Frame (3:4, w-36 sm:w-40) + 3. Centered Author Info */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentAuthor.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <AuthorPortraitFrame
              author={currentAuthor}
              onOpenDetail={() => onSelectAuthor({ stage, author: currentAuthor })}
            />

            <div className="mt-2.5 text-center min-h-[76px] flex flex-col justify-start">
              <div className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-0.5">
                <button
                  type="button"
                  onClick={() => onSelectAuthor({ stage, author: currentAuthor })}
                  className="font-['Playfair_Display',Georgia,serif] text-base sm:text-[17px] font-bold text-[#1A1A1A] hover:text-[#8B1E1E] transition-colors cursor-pointer leading-snug focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E1E]"
                >
                  {currentAuthor.name}
                </button>

                <span className="font-['Be_Vietnam_Pro',sans-serif] text-[11.5px] font-medium text-[#8B1E1E] tabular-nums">
                  ({currentAuthor.lifespan})
                </span>
              </div>

              <p className="mt-1 font-['Cormorant_Garamond',Georgia,serif] italic text-[15px] leading-[1.35] text-[#44403C]">
                {currentAuthor.epithet}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 4. Compact Card Footer Navigation */}
      <footer className="mt-2.5 pt-2.5 border-t border-[#F2ECE2] flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={handlePrev}
          aria-label={`Tác giả trước trong ${stage.periodLabel}`}
          className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-[#E4DBD0] bg-[#FAF7F0] text-[#44403C] hover:border-[#8B1E1E] hover:text-[#8B1E1E] hover:bg-[#FDF8F8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E1E]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        </button>

        <span className="font-mono text-xs font-semibold text-[#57534E] tabular-nums">
          {activeIndex + 1} / {total}
        </span>

        <button
          type="button"
          onClick={handleNext}
          aria-label={`Tác giả tiếp theo trong ${stage.periodLabel}`}
          className="inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-[#E4DBD0] bg-[#FAF7F0] text-[#44403C] hover:border-[#8B1E1E] hover:text-[#8B1E1E] hover:bg-[#FDF8F8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E1E]"
        >
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </footer>
    </article>
  );
}

interface AuthorQuickModalProps {
  selected: AuthorEntry | null;
  onClose: () => void;
  onOpenFullProfile: (entry: AuthorEntry) => void;
}

function AuthorQuickModal({
  selected,
  onClose,
  onOpenFullProfile,
}: AuthorQuickModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [selected?.author.id]);

  useEffect(() => {
    if (!selected) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selected, onClose]);

  return (
    <AnimatePresence>
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#1C1917]/65 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="author-modal-title"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-md bg-[#FFFDFB] border border-[#E4DBD0] border-t-[3px] border-t-[#8B1E1E] p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(28,25,23,0.42)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng cửa sổ giới thiệu"
              className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-[6px] border border-[#E4DBD0] bg-[#FAF7F0] text-[#44403C] hover:border-[#8B1E1E] hover:text-[#8B1E1E] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 max-w-[190px] sm:max-w-none mx-auto w-full">
                <div className="aspect-[3/4] bg-[#EFECE6] border border-[#DDD5C7] p-2">
                  {!imgError && selected.author.portraitSrc ? (
                    <img
                      src={selected.author.portraitSrc}
                      alt={`Chân dung nhà văn ${selected.author.name}`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top grayscale-[14%]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center px-3 text-center bg-[#EFECE6] text-[#57534E]">
                      <span className="font-mono text-xs">
                        {selected.author.fileHint}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="sm:col-span-7 pr-1 sm:pr-4">
                <p className="font-['Be_Vietnam_Pro',sans-serif] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B1E1E] tabular-nums">
                  {selected.stage.stageCode} · {selected.stage.periodLabel}
                </p>

                <h3
                  id="author-modal-title"
                  className="mt-2 font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#1A1A1A] leading-tight"
                >
                  {selected.author.name}
                </h3>

                <p className="mt-1 font-['Be_Vietnam_Pro',sans-serif] text-xs sm:text-sm font-medium text-[#8B1E1E] tabular-nums">
                  {selected.author.lifespan}
                </p>

                <p className="mt-1.5 font-['Be_Vietnam_Pro',sans-serif] text-xs sm:text-[13.5px] text-[#57534E]">
                  {selected.author.epithet}
                </p>

                <blockquote className="mt-4 font-['Cormorant_Garamond',Georgia,serif] italic text-lg sm:text-[19px] text-[#292524] leading-relaxed border-y border-[#EFE7DA] py-3.5">
                  {selected.author.quote}
                </blockquote>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => onOpenFullProfile(selected)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[#8B1E1E] hover:bg-[#701616] text-[#F9F5EB] text-xs sm:text-sm font-semibold tracking-wide transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E1E]"
                  >
                    <span>Tìm hiểu thêm</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface AuthorFullProfilePageProps {
  entry: AuthorEntry;
  onBack: () => void;
  onSelectEntry: (entry: AuthorEntry) => void;
}

function AuthorFullProfilePage({
  entry,
  onBack,
  onSelectEntry,
}: AuthorFullProfilePageProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [entry.author.id]);

  const currentIdx = ALL_AUTHORS.findIndex(
    (item) => item.author.id === entry.author.id
  );
  const prevEntry = currentIdx > 0 ? ALL_AUTHORS[currentIdx - 1] : null;
  const nextEntry =
    currentIdx >= 0 && currentIdx < ALL_AUTHORS.length - 1
      ? ALL_AUTHORS[currentIdx + 1]
      : null;

  return (
    <motion.section
      key={`author-profile-${entry.author.id}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-[calc(100vh-145px)] bg-[#F9F6F0] paper-grain py-9 sm:py-12 overflow-x-clip"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <img
            src={literaryDeskBg}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center select-none opacity-65"
          />
          <div className="absolute inset-0 bg-[#F9F6F0]/45" />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Split Sticky Layout (~35% Left / ~65% Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
          {/* LEFT COLUMN (~35% width, sticky on desktop) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1C1917] hover:text-[#8B1E1E] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Quay lại Gương mặt văn đàn</span>
            </button>

            {/* Double-Bordered Exhibition Portrait Frame */}
            <div className="max-w-[260px] lg:max-w-none">
              <div className="relative bg-[#EAE3D2] p-2.5 border border-[#D4CBB8] shadow-[0_14px_32px_-16px_rgba(28,25,23,0.22)]">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#8B1E1E] z-10"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#8B1E1E] z-10"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#8B1E1E] z-10"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#8B1E1E] z-10"
                />

                <div className="border border-[#C9BEA8] p-1 bg-[#F7F1E3]">
                  <div className="aspect-[3/4] overflow-hidden bg-[#EFECE6]">
                    {!imgError && entry.author.portraitSrc ? (
                      <img
                        src={entry.author.portraitSrc}
                        alt={`Chân dung nhà văn ${entry.author.name}`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top grayscale-[14%] contrast-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center px-4 text-center text-xs font-mono text-[#57534E]">
                        {entry.author.fileHint}
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2.5 pb-0.5 px-1 flex items-center justify-between text-[10.5px] font-['Be_Vietnam_Pro',sans-serif] uppercase tracking-[0.12em] text-[#57534E] tabular-nums">
                  <span className="font-semibold text-[#8B1E1E]">
                    {entry.stage.stageCode}
                  </span>
                  <span>{entry.stage.periodLabel}</span>
                </div>
              </div>
            </div>

            {/* Large Author Name, Lifespan & Epithet */}
            <div className="pt-1">
              <h1 className="font-['Playfair_Display',Georgia,serif] text-3xl sm:text-[2.15rem] font-extrabold uppercase tracking-[0.02em] text-[#1A1A1A] leading-[1.15]">
                {entry.author.name}
              </h1>

              <p className="mt-1.5 font-['Be_Vietnam_Pro',sans-serif] text-xs sm:text-sm font-semibold text-[#8B1E1E] tabular-nums">
                {entry.author.lifespan}
              </p>

              <p className="mt-1 font-['Be_Vietnam_Pro',sans-serif] text-sm text-[#44403C] leading-relaxed">
                {entry.author.epithet}
              </p>
            </div>

            {/* Stylized Editorial Quote Block */}
            <div className="bg-[#FDF8F8] border border-[#EAD9D9] rounded-[6px] px-5 py-4 sm:px-6 sm:py-5">
              <span
                aria-hidden="true"
                className="block font-['Cormorant_Garamond',Georgia,serif] text-5xl leading-[0.8] text-[#8B1E1E] select-none mb-2"
              >
                “
              </span>
              <blockquote className="font-['Cormorant_Garamond',Georgia,serif] italic text-[19px] sm:text-[20px] text-[#1C1917] leading-[1.58]">
                {entry.author.quote.replace(/^“|”$/g, '')}
              </blockquote>
            </div>
          </aside>

          {/* RIGHT COLUMN (~65% width — 4 Rhythmic Editorial Sections) */}
          <div className="lg:col-span-8 space-y-12 sm:space-y-14 lg:pt-8">
            {/* 01 & 02: Vertical Journey Timeline */}
            <div className="relative pl-7 sm:pl-9">
              {/* Section 01: Tiểu sử */}
              <section
                aria-labelledby="author-sec-01"
                className="relative pb-10 sm:pb-12"
              >
                {/* Thin vertical connector from 01 diamond down to 02 diamond */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[19.5px] sm:-left-[27.5px] top-[15px] -bottom-[15px] w-[1.5px] bg-[#8B1E24]/45 z-0"
                />
                <span
                  aria-hidden="true"
                  className="absolute -left-[24px] sm:-left-[32px] top-[10px] w-2.5 h-2.5 rotate-45 bg-[#8B1E24] ring-4 ring-[#F9F6F0] z-10"
                />

                <div className="pb-2.5 mb-3.5 border-b border-[#DED5C5] flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id="author-sec-01"
                    className="font-['Playfair_Display',Georgia,serif] text-xl sm:text-2xl font-bold uppercase tracking-[0.03em] text-[#1A1A1A]"
                  >
                    <span className="text-[#8B1E24] font-bold tabular-nums mr-2">
                      01.
                    </span>
                    Tiểu sử
                  </h2>
                  <span className="font-['Be_Vietnam_Pro',sans-serif] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B1E24]">
                    Cuộc đời &amp; Hành trình
                  </span>
                </div>

                <p className="font-['Be_Vietnam_Pro',sans-serif] text-[15.5px] sm:text-base text-[#292524] leading-[1.85]">
                  {entry.author.profile.biography}
                </p>
              </section>

              {/* Section 02: Bối cảnh sáng tác */}
              <section
                aria-labelledby="author-sec-02"
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[24px] sm:-left-[32px] top-[10px] w-2.5 h-2.5 rotate-45 bg-[#8B1E24] ring-4 ring-[#F9F6F0] z-10"
                />

                <div className="pb-2.5 mb-3.5 border-b border-[#DED5C5] flex flex-wrap items-baseline justify-between gap-2">
                  <h2
                    id="author-sec-02"
                    className="font-['Playfair_Display',Georgia,serif] text-xl sm:text-2xl font-bold uppercase tracking-[0.03em] text-[#1A1A1A]"
                  >
                    <span className="text-[#8B1E24] font-bold tabular-nums mr-2">
                      02.
                    </span>
                    Bối cảnh sáng tác
                  </h2>
                  <span className="font-['Be_Vietnam_Pro',sans-serif] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B1E24]">
                    Thời đại &amp; Hiện thực
                  </span>
                </div>

                <p className="font-['Be_Vietnam_Pro',sans-serif] text-[15.5px] sm:text-base text-[#292524] leading-[1.85]">
                  {entry.author.profile.context}
                </p>
              </section>
            </div>

            {/* Section 03: Phong cách nghệ thuật (Curator's Note) */}
            <section
              aria-labelledby="author-sec-03"
              className="bg-[#F3ECE0] border border-[#DDD1BC] border-l-4 border-l-[#8B1E1E] rounded-r-md p-6 sm:p-8 shadow-[0_8px_24px_-18px_rgba(28,25,23,0.16)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 mb-4 border-b border-[#DFD3BE]">
                <div className="flex items-center gap-2.5">
                  <PenTool
                    className="w-4 h-4 text-[#8B1E1E] shrink-0"
                    aria-hidden="true"
                  />
                  <h2
                    id="author-sec-03"
                    className="font-['Playfair_Display',Georgia,serif] text-xl sm:text-2xl font-bold uppercase tracking-[0.03em] text-[#1A1A1A]"
                  >
                    03. Phong cách nghệ thuật
                  </h2>
                </div>
                <span className="font-['Cormorant_Garamond',Georgia,serif] italic text-sm sm:text-[15px] text-[#8B1E1E] font-semibold">
                  Bình luận nghệ thuật
                </span>
              </div>

              <p className="font-['Be_Vietnam_Pro',sans-serif] text-[15.5px] sm:text-base text-[#292524] leading-[1.85]">
                {entry.author.profile.style}
              </p>
            </section>

            {/* Section 04: Thành tựu & Tác phẩm tiêu biểu */}
            <section aria-labelledby="author-sec-04">
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-5 border-b border-[#DED5C5]">
                <h2
                  id="author-sec-04"
                  className="font-['Playfair_Display',Georgia,serif] text-xl sm:text-2xl font-bold uppercase tracking-[0.03em] text-[#1A1A1A]"
                >
                  <span className="text-[#8B1E1E] tabular-nums mr-2">04.</span>
                  Thành tựu &amp; Tác phẩm tiêu biểu
                </h2>
                <span className="font-['Be_Vietnam_Pro',sans-serif] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8B1E1E]">
                  Di sản văn chương
                </span>
              </div>

              {/* Distinguished Award / Achievement Badge */}
              <div className="bg-[#FDF6F6] border border-[#E4C2C2] rounded-[8px] p-4 sm:p-5 flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-[6px] bg-[#8B1E1E] text-[#F9F5EB] flex items-center justify-center shrink-0 mt-0.5">
                  <Award className="w-4.5 h-4.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-['Be_Vietnam_Pro',sans-serif] text-[11px] font-bold uppercase tracking-[0.12em] text-[#8B1E1E] mb-1">
                    Giải thưởng &amp; Ghi nhận
                  </p>
                  <p className="font-['Be_Vietnam_Pro',sans-serif] text-sm sm:text-[15px] text-[#1C1917] leading-[1.7] font-medium">
                    {entry.author.profile.awardSummary}
                  </p>
                </div>
              </div>

              {/* Mini Book Cards for Notable Works */}
              <div className="mt-5">
                <p className="font-['Be_Vietnam_Pro',sans-serif] text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E] mb-3">
                  Tác phẩm tiêu biểu
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5">
                  {entry.author.profile.notableWorks.map((workTitle, idx) => (
                    <div
                      key={workTitle}
                      className="group/work bg-[#FFFDFB] border border-[#E2D8C8] border-t-2 border-t-[#8B1E1E] rounded-[6px] p-4 shadow-[0_4px_14px_-10px_rgba(26,26,26,0.14)] hover:-translate-y-1 hover:border-[#8B1E1E]/60 hover:shadow-[0_12px_24px_-14px_rgba(139,30,30,0.24)] transition-all duration-200 flex flex-col justify-between min-h-[96px]"
                    >
                      <div className="flex items-center justify-between text-[10.5px] font-mono text-[#8B1E1E] tabular-nums mb-2">
                        <span>TP · 0{idx + 1}</span>
                        <BookOpen
                          className="w-3.5 h-3.5 text-[#8B1E1E]/75 group-hover/work:text-[#8B1E1E] transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-['Playfair_Display',Georgia,serif] text-[15.5px] font-bold text-[#1A1A1A] group-hover/work:text-[#8B1E1E] transition-colors leading-snug">
                        {workTitle}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Bottom Continuous Author Switcher Bar */}
        <footer className="mt-14 pt-8 border-t border-[#D7CEBA] flex flex-wrap items-center justify-between gap-4">
          {prevEntry ? (
            <button
              type="button"
              onClick={() => onSelectEntry(prevEntry)}
              className="group/nav inline-flex items-center gap-3 px-4 py-2.5 rounded-[6px] bg-[#FBF7EE] border border-[#C9BEA8] hover:border-[#8B1E1E] hover:text-[#8B1E1E] text-left transition-colors cursor-pointer"
            >
              <ArrowLeft
                className="w-4 h-4 shrink-0 transition-transform group-hover/nav:-translate-x-0.5"
                aria-hidden="true"
              />
              <div>
                <span className="block text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                  Tác giả trước
                </span>
                <span className="block font-['Playfair_Display',Georgia,serif] text-sm font-bold text-[#1A1A1A] group-hover/nav:text-[#8B1E1E]">
                  {prevEntry.author.name}
                </span>
              </div>
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[6px] bg-[#8B1E1E] text-[#F9F5EB] hover:bg-[#701616] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>Quay lại Gương mặt văn đàn</span>
          </button>

          {nextEntry ? (
            <button
              type="button"
              onClick={() => onSelectEntry(nextEntry)}
              className="group/nav inline-flex items-center gap-3 px-4 py-2.5 rounded-[6px] bg-[#FBF7EE] border border-[#C9BEA8] hover:border-[#8B1E1E] hover:text-[#8B1E1E] text-right transition-colors cursor-pointer"
            >
              <div>
                <span className="block text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                  Tác giả tiếp theo
                </span>
                <span className="block font-['Playfair_Display',Georgia,serif] text-sm font-bold text-[#1A1A1A] group-hover/nav:text-[#8B1E1E]">
                  {nextEntry.author.name}
                </span>
              </div>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform group-hover/nav:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          ) : (
            <div />
          )}
        </footer>
      </div>
    </motion.section>
  );
}

interface LiteraryFacesSectionProps {
  resetSignal?: number;
}

export function LiteraryFacesSection({
  resetSignal = 0,
}: LiteraryFacesSectionProps) {
  const [modalAuthor, setModalAuthor] = useState<AuthorEntry | null>(null);
  const [fullProfileEntry, setFullProfileEntry] = useState<AuthorEntry | null>(
    null
  );

  useEffect(() => {
    if (resetSignal > 0) {
      setModalAuthor(null);
      setFullProfileEntry(null);
    }
  }, [resetSignal]);

  const handleOpenFullProfile = (entry: AuthorEntry) => {
    setModalAuthor(null);
    setFullProfileEntry(entry);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSwitchFullProfile = (entry: AuthorEntry) => {
    setFullProfileEntry(entry);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (fullProfileEntry) {
    return (
      <AuthorFullProfilePage
        entry={fullProfileEntry}
        onBack={() => {
          setFullProfileEntry(null);
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
        onSelectEntry={handleSwitchFullProfile}
      />
    );
  }

  return (
    <section
      id="guong-mat-van-dan"
      aria-labelledby="literary-faces-heading"
      className="relative min-h-[calc(100vh-145px)] bg-[#F9F6F0] paper-grain py-9 sm:py-12 overflow-x-clip"
    >
      {/* Seamless 16:9 sepia watercolor & ink vintage writer's desk background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <img
            src={literaryDeskBg}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center select-none contrast-[1.04]"
          />
          <div className="absolute inset-0 bg-[#F9F6F0]/10" />
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Centered Exhibition Section Header */}
        <header className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
          <p className="font-['Be_Vietnam_Pro',sans-serif] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#8B1E1E] mb-1.5">
            Chân dung tác giả tiêu biểu
          </p>

          <h1
            id="literary-faces-heading"
            className="font-['Playfair_Display',Georgia,serif] text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold uppercase tracking-[0.04em] text-[#1A1A1A] leading-snug text-balance"
          >
            GƯƠNG MẶT VĂN ĐÀN
          </h1>

          <div
            aria-hidden="true"
            className="mx-auto mt-3 mb-3 w-20 flex items-center justify-center gap-2"
          >
            <span className="h-[1.5px] flex-1 bg-[#8B1E1E]/85" />
            <span className="w-2 h-2 rotate-45 bg-[#8B1E1E] shrink-0" />
            <span className="h-[1.5px] flex-1 bg-[#8B1E1E]/85" />
          </div>

          <p className="font-['Be_Vietnam_Pro',sans-serif] text-sm text-[#57534E] leading-relaxed">
            Những cây bút tiêu biểu kiến tạo diện mạo truyện ngắn Việt Nam qua bốn chặng đường lịch sử.
          </p>
        </header>

        {/* 4 Historical Period Cards (2x2 desktop, 1 column mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {LITERARY_FACE_STAGES.map((stage) => (
            <StagePortraitCard
              key={stage.id}
              stage={stage}
              onSelectAuthor={(entry) => setModalAuthor(entry)}
            />
          ))}
        </div>
      </div>

      <AuthorQuickModal
        selected={modalAuthor}
        onClose={() => setModalAuthor(null)}
        onOpenFullProfile={handleOpenFullProfile}
      />
    </section>
  );
}

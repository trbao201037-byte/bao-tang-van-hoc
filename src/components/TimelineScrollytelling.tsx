import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  FileText,
  X,
} from 'lucide-react';
import { TIMELINE, type TimelinePeriod } from '../data/content';

interface TimelineScrollytellingProps {
  resetSignal?: number;
}

interface TimelineCrossfadeBackgroundProps {
  images: string[];
  stageId: string;
}

function TimelineCrossfadeBackground({
  images,
  stageId,
}: TimelineCrossfadeBackgroundProps) {
  const [slideState, setSlideState] = useState<{
    current: number;
    prev: number;
    zoomStarted: boolean;
  }>({ current: 0, prev: -1, zoomStarted: false });
  const [failedSrcs, setFailedSrcs] = useState<Record<string, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const validImages = images.filter((src) => Boolean(src) && !failedSrcs[src]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setSlideState({ current: 0, prev: -1, zoomStarted: false });
    const raf = window.requestAnimationFrame(() => {
      setSlideState((s) => ({ ...s, zoomStarted: true }));
    });
    return () => window.cancelAnimationFrame(raf);
  }, [stageId, validImages.length]);

  useEffect(() => {
    if (validImages.length <= 1) return;

    let clearPrevTimer = 0;
    const interval = window.setInterval(() => {
      setSlideState((prev) => {
        const nextIndex = (prev.current + 1) % validImages.length;
        return {
          current: nextIndex,
          prev: prev.current,
          zoomStarted: true,
        };
      });

      window.clearTimeout(clearPrevTimer);
      clearPrevTimer = window.setTimeout(() => {
        setSlideState((prev) => ({ ...prev, prev: -1 }));
      }, 1600);
    }, 5000);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(clearPrevTimer);
    };
  }, [stageId, validImages.length]);

  if (validImages.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {validImages.map((src, idx) => {
          const isCurrent = idx === slideState.current;
          const isPrev = idx === slideState.prev;
          const isVisible = isCurrent || isPrev;
          const isZoomed =
            !prefersReducedMotion &&
            ((isCurrent && slideState.zoomStarted) || isPrev);

          return (
            <img
              key={`${stageId}-${src}`}
              src={src}
              alt=""
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedSrcs((prev) =>
                  prev[src] ? prev : { ...prev, [src]: true }
                )
              }
              className="absolute inset-0 w-full h-full object-cover select-none will-change-[opacity,transform]"
              style={{
                zIndex: isCurrent ? 2 : isPrev ? 1 : 0,
                opacity: isVisible ? 1 : 0,
                filter: 'grayscale(60%) sepia(30%)',
                transform: isZoomed ? 'scale(1.04)' : 'scale(1)',
                transition:
                  isCurrent || isPrev
                    ? 'opacity 1.5s ease-in-out, transform 6.5s ease-out'
                    : 'opacity 0s linear, transform 0s linear',
              }}
            />
          );
        })}

        {/* Warm cream archival veil (84% opacity) preserving #8B1E1E & #1A1A1A contrast */}
        <div
          className="absolute inset-0 z-10"
          style={{ backgroundColor: 'rgba(249, 246, 240, 0.84)' }}
        />
      </div>
    </div>
  );
}

interface ArchivalQuoteCardProps {
  period: TimelinePeriod;
  index: number;
  tiltOnHover?: boolean;
  onClick?: () => void;
}

function ArchivalQuoteCard({
  period,
  index,
  tiltOnHover = false,
  onClick,
}: ArchivalQuoteCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!tiltOnHover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 6,
      rotateY: x * 7,
    });
  };

  const handleMouseLeave = () => {
    if (!tiltOnHover) return;
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <figure className="group">
      <motion.div
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        onClick={onClick}
        onKeyDown={
          onClick
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick();
                }
              }
            : undefined
        }
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={
          tiltOnHover
            ? {
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
              }
            : undefined
        }
        transition={{ type: 'spring', stiffness: 260, damping: 22 }}
        style={{ transformPerspective: 900 }}
        className={`relative bg-[#EAE3D2] p-2.5 sm:p-3 border border-[#D4CBB8] shadow-[0_12px_30px_-14px_rgba(28,25,23,0.22)] ${
          onClick
            ? 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E1E]'
            : ''
        }`}
      >
        {/* Crimson archival corner mounts */}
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

        <div className="relative bg-[#F7F1E3] border border-[#D4C8AE] px-5 py-5 sm:px-7 sm:py-6 min-h-[225px] flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2D8C3] text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-[#8B1E1E] font-semibold tabular-nums">
            <span className="text-[#8B1E1E] font-bold">Tư liệu trích dẫn</span>
            <span>Hồ sơ 0{index + 1} · {period.label}</span>
          </div>

          <div className="my-4">
            <span
              aria-hidden="true"
              className="block tl-font-cormorant text-5xl leading-none text-[#8B1E1E] select-none mb-1"
            >
              “
            </span>
            <blockquote className="tl-font-cormorant italic text-[17px] sm:text-[19px] leading-[1.65] text-[#1C1917]">
              {period.quoteCard.quote}
            </blockquote>
          </div>

          <div className="pt-3 border-t border-[#E2D8C3] flex items-center justify-between text-[11px] text-[#57534E]">
            <span>Lưu trữ Bảo tàng</span>
            <span className="font-mono tabular-nums text-[#8B1E1E]">
              {period.label}
            </span>
          </div>
        </div>
      </motion.div>

      <figcaption className="mt-2.5 text-xs sm:text-[13px] text-[#57534E] font-sans leading-relaxed text-center">
        {period.quoteCard.caption}
      </figcaption>
    </figure>
  );
}

interface TimelineStageRowProps {
  period: TimelinePeriod;
  index: number;
  isActive: boolean;
  onOpenDossier: (period: TimelinePeriod, index: number) => void;
  registerRef: (index: number, el: HTMLDivElement | null) => void;
}

function TimelineStageRow({
  period,
  index,
  isActive,
  onOpenDossier,
  registerRef,
}: TimelineStageRowProps) {
  const isEven = index % 2 === 0;

  return (
    <div
      ref={(el) => {
        registerRef(index, el);
      }}
      id={`giai-doan-${period.id}`}
      className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center py-12 sm:py-16 scroll-mt-24"
    >
      {/* Center / Mobile-Left Historical Milestone Medallion */}
      <div className="absolute left-5 md:left-1/2 -translate-x-1/2 top-12 md:top-1/2 md:-translate-y-1/2 z-20 flex flex-col items-center">
        <motion.button
          type="button"
          onClick={() => onOpenDossier(period, index)}
          aria-label={`Mở hồ sơ giai đoạn ${period.label}`}
          animate={
            isActive
              ? {
                  scale: 1.12,
                  rotate: [0, -2.5, 2.5, -1.2, 0],
                  boxShadow:
                    '0 0 0 6px rgba(139, 30, 30, 0.14), 0 10px 24px -6px rgba(139, 30, 30, 0.35)',
                }
              : {
                  scale: 1,
                  rotate: 0,
                  boxShadow: '0 2px 8px rgba(28, 25, 23, 0.08)',
                }
          }
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className={`px-3.5 py-2 rounded-full border text-xs sm:text-sm font-serif font-bold tracking-wide cursor-pointer whitespace-nowrap transition-colors ${
            isActive
              ? 'bg-[#8B1E1E] text-[#F9F5EB] border-[#8B1E1E]'
              : 'bg-[#FBF7EE] text-[#44403C] border-[#C9BEA8] hover:border-[#8B1E1E] hover:text-[#8B1E1E]'
          }`}
        >
          {period.label}
        </motion.button>
      </div>

      {/* Archival Quote Card Column */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={`pl-12 md:pl-0 ${isEven ? 'md:order-1 md:pr-8' : 'md:order-2 md:pl-8'}`}
      >
        <ArchivalQuoteCard
          period={period}
          index={index}
          tiltOnHover
          onClick={() => onOpenDossier(period, index)}
        />
      </motion.div>

      {/* Concise Editorial Stage Card Column (Only Stage Period + Stage Name before opening dossier) */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        className={`pl-12 md:pl-0 ${isEven ? 'md:order-2 md:pl-8' : 'md:order-1 md:pr-8'}`}
      >
        <article
          role="button"
          tabIndex={0}
          onClick={() => onOpenDossier(period, index)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenDossier(period, index);
            }
          }}
          className={`group relative bg-[#FBF7EE]/95 border transition-all duration-300 p-6 sm:p-8 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B1E1E] ${
            isActive
              ? 'border-[#8B1E1E]/45 shadow-[0_18px_40px_-18px_rgba(28,25,23,0.18)]'
              : 'border-[#D7CEBA] hover:border-[#8B1E1E]/40 shadow-[0_8px_22px_-16px_rgba(28,25,23,0.12)]'
          }`}
        >
          <div className="flex items-center justify-between gap-4 text-xs text-[#57534E] border-b border-[#E6DEC8] pb-3 mb-5">
            <span className="font-medium text-[#8B1E1E] tabular-nums">
              Hồ sơ 0{index + 1} · {period.label}
            </span>
            <span className="inline-flex items-center gap-1 text-[#57534E] group-hover:text-[#8B1E1E] transition-colors">
              <FileText className="w-3.5 h-3.5" />
              <span>Mở hồ sơ</span>
            </span>
          </div>

          <h3 className="font-serif text-xl sm:text-[1.38rem] font-bold uppercase tracking-[0.02em] text-[#1C1917] leading-snug text-balance">
            <span className="text-[#8B1E1E]">{period.label}:</span>{' '}
            <span>{period.stageName}</span>
          </h3>

          <div className="mt-6 pt-3.5 border-t border-[#E6DEC8] flex items-center justify-between text-xs font-medium text-[#8B1E1E]">
            <span>Xem hồ sơ giai đoạn</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </div>
        </article>
      </motion.div>
    </div>
  );
}

interface TimelineStageDetailPageProps {
  period: TimelinePeriod;
  periodIndex: number;
  onBack: () => void;
  onSelectPeriod: (periodId: string) => void;
}

function TimelineStageDetailPage({
  period,
  periodIndex,
  onBack,
  onSelectPeriod,
}: TimelineStageDetailPageProps) {
  const prevPeriod = periodIndex > 0 ? TIMELINE[periodIndex - 1] : null;
  const nextPeriod =
    periodIndex < TIMELINE.length - 1 ? TIMELINE[periodIndex + 1] : null;

  const overviewText = period.detailSections.overview;
  const overviewFirstChar = overviewText.charAt(0);
  const overviewRest = overviewText.slice(1);

  return (
    <motion.section
      key={period.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      style={{ backgroundColor: period.bgTint }}
      className="tl-detail-scope relative min-h-[calc(100vh-145px)] py-10 sm:py-14 paper-grain overflow-x-clip"
    >
      <TimelineCrossfadeBackground
        images={period.backgroundImages}
        stageId={period.id}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Direct Stage Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D7CEBA]">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#1C1917] hover:text-[#8B1E1E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Quay lại Trục thời gian</span>
          </button>

          <nav
            aria-label="Chuyển nhanh giai đoạn"
            className="flex flex-wrap items-center gap-1.5 bg-[#FBF7EE]/90 border border-[#D7CEBA] p-1"
          >
            {TIMELINE.map((item) => {
              const active = item.id === period.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPeriod(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                    active
                      ? 'bg-[#8B1E1E] text-[#F9F5EB]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Hero Header Split */}
        <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-[#D7CEBA]">
          <div className="lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 bg-[#F9EBEB] text-[#8B1E1E] border border-[#E2B4B4] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em] tabular-nums mb-4">
              <span>
                Hồ sơ 0{periodIndex + 1} / 0{TIMELINE.length}
              </span>
              <span aria-hidden="true">·</span>
              <span>Giai đoạn {period.label}</span>
            </div>

            <h2 className="tl-font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold uppercase tracking-[0.04em] leading-[1.25] text-balance">
              <span className="text-[#8B1E1E]">{period.label}:</span>{' '}
              <span className="text-[#1A1A1A]">{period.stageName}</span>
            </h2>

            <div
              aria-hidden="true"
              className="w-[60px] h-[3px] bg-[#8B1E1E] mt-4"
            />

            <p className="mt-4 text-xs sm:text-sm text-[#57534E]">
              Không khí thời kỳ:{' '}
              <span className="text-[#1A1A1A] font-medium">
                {period.moodLabel}
              </span>
            </p>

            {/* Khung Tổng quan giai đoạn */}
            <div className="mt-6 bg-[#FDF8F8] border border-[#EAD6D6] border-l-4 border-l-[#8B1E1E] p-5 sm:p-6">
              <h3 className="tl-font-ui text-xs font-bold uppercase tracking-[0.12em] text-[#8B1E1E] mb-3">
                Tổng quan giai đoạn
              </h3>
              <p className="text-sm sm:text-[15.5px] text-[#292524] leading-[1.75] after:content-[''] after:block after:clear-both">
                <span className="tl-drop-cap">{overviewFirstChar}</span>
                {overviewRest}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ArchivalQuoteCard
              period={period}
              index={periodIndex}
              tiltOnHover
            />
          </div>
        </div>

        {/* Single-Column Vertical Exhibition Content (max-width ~900px centered) */}
        <div className="max-w-[900px] mx-auto pt-10 sm:pt-14 pb-2 sm:pb-4 space-y-12 sm:space-y-14">
          {/* 01. Bối cảnh lịch sử & Dấu mốc */}
          <section aria-labelledby={`sec-01-${period.id}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-6 border-b border-[#8B1E1E]/35">
              <h3
                id={`sec-01-${period.id}`}
                className="flex items-baseline gap-3"
              >
                <span className="tl-font-display text-2xl sm:text-[1.85rem] font-bold text-[#8B1E1E] tabular-nums leading-none">
                  01.
                </span>
                <span className="tl-font-ui text-sm sm:text-base font-bold uppercase tracking-[0.08em] text-[#1A1A1A]">
                  Bối cảnh lịch sử &amp; Dấu mốc
                </span>
              </h3>
              <span className="font-mono text-xs text-[#8B1E1E] tabular-nums">
                {period.label}
              </span>
            </div>

            <div className="bg-[#FBF7EE] border border-[#D7CEBA] p-5 sm:p-8">
              <ol className="relative">
                {period.contextMilestones.map((item, i) => {
                  const isFirst = i === 0;
                  const isLast = i === period.contextMilestones.length - 1;
                  return (
                    <li
                      key={`${item.year}-${i}`}
                      className={`group/milestone relative flex items-stretch gap-3 sm:gap-5 ${
                        isLast ? 'pb-0' : 'pb-5 sm:pb-6'
                      }`}
                    >
                      {/* Left Column (Desktop/Tablet): Bold Large Crimson Year Badge */}
                      <div className="hidden sm:flex shrink-0 justify-end items-start pt-0.5">
                        <span className="inline-flex items-center justify-center min-w-[155px] px-3.5 py-2 rounded-[5px] border-2 border-[#8B1E24] bg-[#FFFDF8] font-['Playfair_Display',Georgia,serif] text-base sm:text-[17px] font-bold text-[#8B1E24] tabular-nums whitespace-nowrap leading-tight shadow-[0_2px_8px_-4px_rgba(139,30,36,0.2)] transition-all duration-200 group-hover/milestone:bg-[#8B1E24] group-hover/milestone:text-[#F9F5EB] group-hover/milestone:shadow-[0_8px_18px_-6px_rgba(139,30,36,0.42)]">
                          {item.year}
                        </span>
                      </div>

                      {/* Center Timeline Spine (2px bg-[#8B1E24]/40) & Concentric Circle Node */}
                      <div
                        aria-hidden="true"
                        className="relative w-5 shrink-0 flex justify-center"
                      >
                        {!isFirst && (
                          <span className="absolute top-0 h-[23px] w-[2px] bg-[#8B1E24]/40" />
                        )}
                        {!isLast && (
                          <span className="absolute top-[23px] bottom-0 w-[2px] bg-[#8B1E24]/40" />
                        )}
                        <span className="relative z-10 mt-[15px] w-4 h-4 rounded-full bg-[#FBF7EE] border-2 border-[#8B1E24] flex items-center justify-center transition-all duration-200 group-hover/milestone:scale-110 group-hover/milestone:ring-4 group-hover/milestone:ring-[#8B1E24]/15">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#8B1E24]" />
                        </span>
                      </div>

                      {/* Right Column: Bright Cream Event Card */}
                      <div className="flex-1 min-w-0">
                        <div className="bg-[#FFFDF8] border border-[#E2D8C4] rounded-[6px] px-4 py-3.5 sm:px-5 sm:py-4 transition-all duration-200 group-hover/milestone:bg-[#FFFFFF] group-hover/milestone:border-[#8B1E24]/50 group-hover/milestone:shadow-[0_10px_24px_-16px_rgba(139,30,36,0.24)]">
                          <span className="sm:hidden inline-flex items-center justify-center min-w-[145px] mb-2.5 px-3 py-1 rounded-[5px] border-2 border-[#8B1E24] bg-[#FFFDF8] font-['Playfair_Display',Georgia,serif] text-base font-bold text-[#8B1E24] tabular-nums transition-colors duration-200 group-hover/milestone:bg-[#8B1E24] group-hover/milestone:text-[#F9F5EB]">
                            {item.year}
                          </span>
                          <p className="text-sm sm:text-[15.5px] text-[#292524] leading-[1.72]">
                            {item.event}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </section>

          {/* 02. Khuynh hướng & Dòng chảy sáng tác */}
          <section aria-labelledby={`sec-02-${period.id}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-6 border-b border-[#8B1E1E]/35">
              <h3
                id={`sec-02-${period.id}`}
                className="flex items-baseline gap-3"
              >
                <span className="tl-font-display text-2xl sm:text-[1.85rem] font-bold text-[#8B1E1E] tabular-nums leading-none">
                  02.
                </span>
                <span className="tl-font-ui text-sm sm:text-base font-bold uppercase tracking-[0.08em] text-[#1A1A1A]">
                  Khuynh hướng &amp; Dòng chảy sáng tác
                </span>
              </h3>
              <span className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
                Trào lưu
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
              {period.detailSections.literaryTrends.map((trend, i) => {
                const isLastOdd =
                  period.detailSections.literaryTrends.length % 2 === 1 &&
                  i === period.detailSections.literaryTrends.length - 1;
                return (
                  <article
                    key={i}
                    className={`h-full bg-[#FBF7EE] border border-[#DED4BF] border-t-[3px] border-t-[#8B1E1E] p-5 sm:p-6 flex flex-col ${
                      isLastOdd ? 'md:col-span-2' : ''
                    }`}
                  >
                    <h4 className="tl-font-subhead text-sm sm:text-[15.5px] font-bold uppercase tracking-[0.02em] text-[#8B1E1E] mb-2 leading-snug">
                      {trend.title}
                    </h4>
                    <p className="text-sm sm:text-[15px] text-[#292524] leading-[1.7]">
                      {trend.summary}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 03. Đặc trưng mỹ học & Thi pháp */}
          <section aria-labelledby={`sec-03-${period.id}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-6 border-b border-[#8B1E1E]/35">
              <h3
                id={`sec-03-${period.id}`}
                className="flex items-baseline gap-3"
              >
                <span className="tl-font-display text-2xl sm:text-[1.85rem] font-bold text-[#8B1E1E] tabular-nums leading-none">
                  03.
                </span>
                <span className="tl-font-ui text-sm sm:text-base font-bold uppercase tracking-[0.08em] text-[#1A1A1A]">
                  Đặc trưng mỹ học &amp; Thi pháp
                </span>
              </h3>
              <span className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
                Nghệ thuật
              </span>
            </div>

            <div className="space-y-5">
              <article className="bg-[#FDFBF6] border border-[#D7CEBA] p-6 sm:p-7">
                <h4 className="tl-font-subhead text-sm sm:text-base font-bold uppercase tracking-[0.03em] text-[#8B1E1E] mb-4">
                  Đặc điểm văn học nổi bật
                </h4>
                <ul className="space-y-3 text-sm sm:text-[15.5px] text-[#292524]">
                  {period.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] w-2 h-2 rotate-45 bg-[#8B1E1E] shrink-0"
                      />
                      <span className="leading-[1.7]">{feat}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="bg-[#FDFBF6] border border-[#D7CEBA] p-6 sm:p-7">
                <h4 className="tl-font-subhead text-sm sm:text-base font-bold uppercase tracking-[0.03em] text-[#8B1E1E] mb-4">
                  Đổi mới về bút pháp &amp; thể loại
                </h4>
                <ul className="space-y-3 text-sm sm:text-[15.5px] text-[#292524]">
                  {period.detailSections.artisticValues.map((val, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] w-2 h-2 rotate-45 bg-[#8B1E1E] shrink-0"
                      />
                      <span className="leading-[1.7]">{val}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          {/* 04. Tác phẩm & Tư liệu giai đoạn */}
          <section aria-labelledby={`sec-04-${period.id}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-3 mb-6 border-b border-[#8B1E1E]/35">
              <h3
                id={`sec-04-${period.id}`}
                className="flex items-baseline gap-3"
              >
                <span className="tl-font-display text-2xl sm:text-[1.85rem] font-bold text-[#8B1E1E] tabular-nums leading-none">
                  04.
                </span>
                <span className="tl-font-ui text-sm sm:text-base font-bold uppercase tracking-[0.08em] text-[#1A1A1A]">
                  Tác phẩm &amp; Tư liệu giai đoạn
                </span>
              </h3>
              <span className="text-xs font-medium uppercase tracking-widest text-[#57534E]">
                Lưu trữ
              </span>
            </div>

            {/* Bảng 2 cột Tác phẩm – Tác giả */}
            <div className="border border-[#D7CEBA] overflow-x-auto bg-[#FBF7EE]">
              <table className="w-full border-collapse text-left text-sm sm:text-[15px]">
                <thead>
                  <tr className="bg-[#8B1E1E] text-[#F9F5EB] text-xs font-semibold uppercase tracking-wider">
                    <th scope="col" className="py-3 px-4 sm:px-5">
                      Tác phẩm tiêu biểu
                    </th>
                    <th scope="col" className="py-3 px-4 sm:px-5">
                      Tác giả
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4DBC8]">
                  {period.detailSections.representativeWorks.map((work, i) => (
                    <tr
                      key={i}
                      className="odd:bg-[#FBF7EE] even:bg-[#F4EDE0]"
                    >
                      <td className="py-3 px-4 sm:px-5 tl-font-subhead font-bold text-[#1A1A1A] align-top">
                        {work.title}
                      </td>
                      <td className="py-3 px-4 sm:px-5 text-[#44403C] align-top">
                        {work.author}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Bottom Prev / Next Stage Bar */}
          <div className="pt-8 border-t border-[#D7CEBA] flex flex-wrap items-center justify-between gap-4">
            {prevPeriod ? (
              <button
                type="button"
                onClick={() => onSelectPeriod(prevPeriod.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FBF7EE] border border-[#C9BEA8] hover:border-[#8B1E1E] hover:text-[#8B1E1E] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Giai đoạn trước: {prevPeriod.label}</span>
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#8B1E1E] text-[#F9F5EB] hover:bg-[#701616] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>Về toàn cảnh Trục thời gian</span>
            </button>

            {nextPeriod ? (
              <button
                type="button"
                onClick={() => onSelectPeriod(nextPeriod.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FBF7EE] border border-[#C9BEA8] hover:border-[#8B1E1E] hover:text-[#8B1E1E] text-xs sm:text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Giai đoạn tiếp theo: {nextPeriod.label}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>
    </motion.section>
  );
}

export function TimelineScrollytelling({
  resetSignal = 0,
}: TimelineScrollytellingProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const programmaticLockUntilRef = useRef<number>(0);
  const pendingScrollStageRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedDossier, setSelectedDossier] = useState<TimelinePeriod | null>(
    null
  );
  const [activeStageDetailId, setActiveStageDetailId] = useState<string | null>(
    null
  );

  // Return to main timeline overview if navbar/footer "Trục thời gian" is clicked again
  useEffect(() => {
    if (resetSignal > 0) {
      pendingScrollStageRef.current = null;
      setActiveStageDetailId(null);
      setSelectedDossier(null);
      setActiveIndex(0);
    }
  }, [resetSignal]);

  // Restore scroll position cleanly after closing stage detail page
  useEffect(() => {
    if (activeStageDetailId !== null || pendingScrollStageRef.current === null) {
      return;
    }
    const targetIdx = pendingScrollStageRef.current;
    pendingScrollStageRef.current = null;
    programmaticLockUntilRef.current = performance.now() + 850;

    const targetEl = stageRefs.current[targetIdx];
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activeStageDetailId]);

  // Deterministic scroll-sync: keep activeIndex matched to the stage row centered in viewport
  useEffect(() => {
    if (activeStageDetailId) return;

    let rafId = 0;
    const syncActiveStageToScroll = () => {
      rafId = 0;
      if (performance.now() < programmaticLockUntilRef.current) return;

      if (window.scrollY <= 80) {
        setActiveIndex((prev) => (prev === 0 ? prev : 0));
        return;
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        const lastIdx = TIMELINE.length - 1;
        setActiveIndex((prev) => (prev === lastIdx ? prev : lastIdx));
        return;
      }

      const viewportFocusY = window.innerHeight * 0.44;
      let bestIndex = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      stageRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const distance = Math.abs(centerY - viewportFocusY);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = idx;
        }
      });

      setActiveIndex((prev) => (prev === bestIndex ? prev : bestIndex));
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncActiveStageToScroll);
    };

    syncActiveStageToScroll();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [activeStageDetailId]);

  const sectionInView = useInView(sectionRef, { margin: '-15% 0px -15% 0px' });

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 70%', 'end 70%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const { scrollYProgress: sectionScroll } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const nibY = useTransform(sectionScroll, [0, 1], [-60, 110]);
  const drumY = useTransform(sectionScroll, [0, 1], [80, -90]);
  const bookY = useTransform(sectionScroll, [0, 1], [-40, 95]);
  const lotusY = useTransform(sectionScroll, [0, 1], [65, -75]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedDossier) {
        setSelectedDossier(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedDossier]);

  useEffect(() => {
    if (selectedDossier) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedDossier]);

  const registerRef = (index: number, el: HTMLDivElement | null) => {
    stageRefs.current[index] = el;
  };

  const scrollToStage = (index: number) => {
    const clamped = Math.max(0, Math.min(TIMELINE.length - 1, index));
    programmaticLockUntilRef.current = performance.now() + 850;
    setActiveIndex(clamped);
    const el = stageRefs.current[clamped];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleOpenDossier = (period: TimelinePeriod, index: number) => {
    setActiveIndex(index);
    setSelectedDossier(period);
  };

  const openStageDetailPage = (periodId: string) => {
    const idx = TIMELINE.findIndex((p) => p.id === periodId);
    if (idx >= 0) {
      setActiveIndex(idx);
    }
    setSelectedDossier(null);
    setActiveStageDetailId(periodId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToTimeline = () => {
    pendingScrollStageRef.current = activeIndex;
    programmaticLockUntilRef.current = performance.now() + 850;
    setActiveStageDetailId(null);
  };

  const stageDetailIndex = activeStageDetailId
    ? TIMELINE.findIndex((p) => p.id === activeStageDetailId)
    : -1;
  const activeStageDetail =
    stageDetailIndex >= 0 ? TIMELINE[stageDetailIndex] : null;

  if (activeStageDetail) {
    return (
      <TimelineStageDetailPage
        period={activeStageDetail}
        periodIndex={stageDetailIndex}
        onBack={handleBackToTimeline}
        onSelectPeriod={openStageDetailPage}
      />
    );
  }

  const activePeriod = TIMELINE[activeIndex] ?? TIMELINE[0];

  return (
    <motion.section
      ref={sectionRef}
      id="truc-thoi-gian"
      animate={{ backgroundColor: activePeriod.bgTint }}
      transition={{ duration: 0.65, ease: 'easeInOut' }}
      className="relative min-h-[calc(100vh-145px)] py-12 sm:py-16 paper-grain overflow-x-clip"
    >
      <TimelineCrossfadeBackground
        images={activePeriod.backgroundImages}
        stageId={activePeriod.id}
      />

      {/* Faint Parallax Museum Motifs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden z-[1]"
      >
        <motion.svg
          style={{ y: nibY }}
          width="140"
          height="140"
          viewBox="0 0 120 120"
          fill="none"
          className="absolute top-28 left-6 sm:left-12 text-[#8B1E1E] opacity-[0.07]"
        >
          <path
            d="M60 12L86 58L72 96H48L34 58L60 12Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="60"
            y1="12"
            x2="60"
            y2="58"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="60"
            cy="61"
            r="4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="44"
            y="96"
            width="32"
            height="10"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </motion.svg>

        <motion.svg
          style={{ y: drumY }}
          width="220"
          height="220"
          viewBox="0 0 200 200"
          fill="none"
          className="absolute top-1/4 -right-12 sm:right-6 text-[#57534E] opacity-[0.065]"
        >
          <circle
            cx="100"
            cy="100"
            r="90"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          <circle
            cx="100"
            cy="100"
            r="68"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle
            cx="100"
            cy="100"
            r="46"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="2 5"
          />
          <circle
            cx="100"
            cy="100"
            r="22"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M100 78L105 95L122 100L105 105L100 122L95 105L78 100L95 95Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </motion.svg>

        <motion.svg
          style={{ y: bookY }}
          width="170"
          height="130"
          viewBox="0 0 160 120"
          fill="none"
          className="absolute bottom-1/3 left-4 sm:left-10 text-[#44403C] opacity-[0.06]"
        >
          <path
            d="M80 28C62 18 32 18 14 26V98C32 90 62 90 80 100C98 90 128 90 146 98V26C128 18 98 18 80 28Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="80"
            y1="28"
            x2="80"
            y2="100"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line
            x1="28"
            y1="44"
            x2="66"
            y2="44"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <line
            x1="28"
            y1="58"
            x2="66"
            y2="58"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <line
            x1="94"
            y1="44"
            x2="132"
            y2="44"
            stroke="currentColor"
            strokeWidth="1.1"
          />
          <line
            x1="94"
            y1="58"
            x2="132"
            y2="58"
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </motion.svg>

        <motion.svg
          style={{ y: lotusY }}
          width="160"
          height="140"
          viewBox="0 0 140 120"
          fill="none"
          className="absolute bottom-24 right-6 sm:right-14 text-[#8B1E1E] opacity-[0.06]"
        >
          <path
            d="M70 20C56 42 56 68 70 86C84 68 84 42 70 20Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M70 86C48 76 34 56 32 34C50 42 62 60 70 86Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M70 86C92 76 106 56 108 34C90 42 78 60 70 86Z"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M22 92H118"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </motion.svg>
      </div>

      {/* Floating Right-Side Step Indicator */}
      <AnimatePresence>
        {sectionInView && (
          <motion.aside
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.25 }}
            aria-label="Điều hướng nhanh các giai đoạn văn học"
            className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 bg-[#FBF7EE]/90 backdrop-blur-sm border border-[#D7CEBA] px-3.5 py-4 shadow-[0_12px_28px_-14px_rgba(28,25,23,0.22)]"
          >
            <span className="text-[10px] uppercase tracking-widest text-[#78716C] mb-1">
              Mốc thời gian
            </span>
            {TIMELINE.map((period, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={period.id}
                  type="button"
                  onClick={() => scrollToStage(idx)}
                  className="flex items-center gap-2.5 text-xs cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#8B1E1E]"
                >
                  <span
                    className={`transition-colors whitespace-nowrap tabular-nums ${
                      active
                        ? 'text-[#8B1E1E] font-semibold'
                        : 'text-[#57534E] group-hover:text-[#1C1917]'
                    }`}
                  >
                    {period.label}
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full border transition-all ${
                      active
                        ? 'bg-[#8B1E1E] border-[#8B1E1E] scale-125'
                        : 'bg-transparent border-[#A89F91] group-hover:border-[#8B1E1E]'
                    }`}
                  />
                </button>
              );
            })}
          </motion.aside>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#8B1E1E] font-medium mb-2">
            02 · Bảo tàng văn học số
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-[0.04em] text-[#1C1917] text-balance">
            Trục thời gian văn học
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed">
            Cuộn để theo dõi dòng chảy văn học qua 4 giai đoạn lịch sử, hoặc bấm vào từng tấm thẻ để mở hồ sơ lưu trữ.
          </p>
        </div>

        {/* Sticky Sub-Navigation Bar synced with Active Stage & Step Controls */}
        <div className="sticky top-[74px] z-30 flex justify-center mb-10 sm:mb-12">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-3 bg-[#FBF7EE]/95 backdrop-blur-sm border border-[#D7CEBA] px-3 py-2 shadow-[0_10px_28px_-14px_rgba(28,25,23,0.22)]">
            <button
              type="button"
              onClick={() => scrollToStage(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] hover:text-[#8B1E1E] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Bước trước</span>
            </button>

            <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 px-2 border-x border-[#E2D8C3]">
              {TIMELINE.map((period, idx) => (
                <button
                  key={period.id}
                  type="button"
                  onClick={() => scrollToStage(idx)}
                  aria-current={idx === activeIndex ? 'step' : undefined}
                  className={`px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer tabular-nums ${
                    idx === activeIndex
                      ? 'bg-[#8B1E1E] text-[#F9F5EB]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {period.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToStage(activeIndex + 1)}
              disabled={activeIndex === TIMELINE.length - 1}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#1C1917] hover:text-[#8B1E1E] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <span>Bước tiếp</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Scrollytelling Timeline Track */}
        <div ref={trackRef} className="relative">
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-[#D7CEBA]"
          />

          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress, transformOrigin: 'top' }}
            className="absolute left-5 md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2.5px] bg-[#8B1E1E] z-10"
          />

          <div className="relative z-10 divide-y divide-transparent">
            {TIMELINE.map((period, index) => (
              <TimelineStageRow
                key={period.id}
                period={period}
                index={index}
                isActive={index === activeIndex}
                onOpenDossier={handleOpenDossier}
                registerRef={registerRef}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Story Modal: "Thẻ hồ sơ lưu trữ" */}
      <AnimatePresence>
        {selectedDossier && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedDossier(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1C1917]/65 backdrop-blur-xs overflow-y-auto"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Hồ sơ lưu trữ giai đoạn ${selectedDossier.label}`}
              initial={{ opacity: 0, rotateY: -10, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
              exit={{ opacity: 0, rotateY: 8, scale: 0.95, y: 12 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1400 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-[#FBF7EE] border border-[#C9BEA8] shadow-[0_28px_60px_-16px_rgba(0,0,0,0.5)] my-auto max-h-[88vh] overflow-y-auto"
            >
              {/* Top Dossier Archival Header */}
              <div className="sticky top-0 z-20 flex items-center justify-between px-6 sm:px-8 py-4 bg-[#F3ECDC]/95 backdrop-blur-sm border-b border-[#D7CEBA]">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#57534E]">
                  <BookMarked className="w-4 h-4 text-[#8B1E1E]" />
                  <span className="font-semibold text-[#8B1E1E] uppercase tracking-wider">
                    Thẻ hồ sơ lưu trữ
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-serif font-bold text-[#1C1917] text-base">
                    {selectedDossier.label}
                  </span>
                </div>

                <button
                  type="button"
                  aria-label="Đóng hồ sơ"
                  onClick={() => setSelectedDossier(null)}
                  className="w-9 h-9 flex items-center justify-center border border-[#C9BEA8] bg-[#FBF7EE] text-[#1C1917] hover:bg-[#8B1E1E] hover:text-[#F9F5EB] hover:border-[#8B1E1E] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Dossier 2-Column Body */}
              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-5">
                  <ArchivalQuoteCard
                    period={selectedDossier}
                    index={Math.max(
                      0,
                      TIMELINE.findIndex((p) => p.id === selectedDossier.id)
                    )}
                    tiltOnHover
                  />

                  {/* Replaced "Câu hỏi gợi mở" with "Tìm hiểu thêm" button to open the dedicated Stage Page */}
                  <div className="mt-5 p-4 bg-[#F3ECDC] border border-[#DCCFB6]">
                    <button
                      type="button"
                      onClick={() => openStageDetailPage(selectedDossier.id)}
                      className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#8B1E1E] text-[#F9F5EB] text-sm font-medium hover:bg-[#701616] transition-colors cursor-pointer"
                    >
                      <span>Tìm hiểu thêm</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="md:col-span-7 space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-[1.7rem] font-bold uppercase tracking-[0.03em] text-[#1C1917]">
                      Văn học giai đoạn {selectedDossier.label}
                    </h3>
                    <p className="mt-1.5 font-serif text-base sm:text-lg font-semibold uppercase tracking-[0.02em] text-[#8B1E1E]">
                      {selectedDossier.stageName}
                    </p>
                    <p className="mt-1 text-xs text-[#78716C]">
                      Không khí thời kỳ: {selectedDossier.moodLabel}
                    </p>
                  </div>

                  <div className="border-t border-[#E6DEC8] pt-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8B1E1E] mb-2">
                      Bối cảnh lịch sử
                    </h4>
                    <p className="text-sm sm:text-[15px] text-[#292524] leading-relaxed">
                      {selectedDossier.context}
                    </p>
                  </div>

                  <div className="border-t border-[#E6DEC8] pt-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8B1E1E] mb-2">
                      Đặc điểm văn học nổi bật
                    </h4>
                    <ul className="space-y-1.5 text-sm sm:text-[15px] text-[#292524]">
                      {selectedDossier.features.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className="text-[#8B1E1E] font-bold"
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

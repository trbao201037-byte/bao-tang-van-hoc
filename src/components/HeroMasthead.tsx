import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Compass, Gamepad2 } from 'lucide-react';
import type { PageId } from './Header';
import museumColumnsBg from '../assets/images/museum_columns_bg_1797087484741.jpg';

interface HeroMastheadProps {
  onSelectPage: (page: PageId) => void;
}

const HIGHLIGHTS: { value: string; label: string }[] = [
  { value: '04', label: 'Giai đoạn lịch sử' },
  { value: '05', label: 'Chủ đề cốt lõi' },
  { value: '20+', label: 'Tác phẩm tiêu biểu' },
  { value: '02', label: 'Trợ lý AI tương tác' },
];

export function HeroMasthead({ onSelectPage }: HeroMastheadProps) {
  const exhibits: {
    page: PageId;
    index: string;
    title: string;
    subtitle: string;
    icon: typeof BookOpen;
  }[] = [
    {
      page: 'thu-vien',
      index: '01',
      title: 'GÓC NHỎ THƯ VIỆN',
      subtitle:
        'Kệ sách 5 chủ đề và không gian đọc sách mở đôi 3 câu chuyện ngắn.',
      icon: BookOpen,
    },
    {
      page: 'truc-thoi-gian',
      index: '02',
      title: 'TRỤC THỜI GIAN VĂN HỌC',
      subtitle:
        'Hành trình cuộn tương tác qua 4 giai đoạn cùng thẻ hồ sơ lưu trữ.',
      icon: Compass,
    },
    {
      page: 'tro-choi-tuong-tac',
      index: '03',
      title: 'TRÒ CHƠI TƯƠNG TÁC',
      subtitle:
        'Trò chuyện cùng nhân vật văn học và trải nghiệm trò chơi kính lúp.',
      icon: Gamepad2,
    },
  ];

  return (
    <section className="relative min-h-[calc(100vh-145px)] flex flex-col justify-center bg-[#F9F6F0] paper-grain overflow-hidden py-14 sm:py-20">
      {/* Seamless 16:9 warm cream & sepia watercolor-sketch classical columns background */}
      <img
        src={museumColumnsBg}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center contrast-[1.06]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Hero Title & 2-Sentence Editorial Introduction */}
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="font-fegon uppercase text-[2rem] sm:text-[2.95rem] lg:text-[3.4rem] font-bold tracking-[0.03em] text-[#8B1E1E] leading-[1.24] max-w-4xl mx-auto"
          >
            <span className="block">BẢO TÀNG SỐ</span>
            <span className="block mt-1">TRUYỆN NGẮN VIỆT NAM</span>
          </motion.h1>

          {/* Thin #8B1E1E decorative divider (~80px) with center diamond */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.7 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.38, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="mx-auto mt-4 mb-6 w-20 flex items-center justify-center gap-2"
          >
            <span className="h-[1.5px] flex-1 bg-[#8B1E1E]/85" />
            <span className="w-2 h-2 rotate-45 bg-[#8B1E1E] shrink-0" />
            <span className="h-[1.5px] flex-1 bg-[#8B1E1E]/85" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-[820px] mx-auto rounded-md bg-[#FFFDFB]/72 border border-[#E5DDD0]/90 px-7 sm:px-12 py-5 sm:py-6 shadow-[0_8px_24px_-18px_rgba(26,26,26,0.12)]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute top-1.5 left-3 sm:left-4 font-['Cormorant_Garamond',Georgia,serif] text-4xl sm:text-5xl leading-none text-[#8B1E1E]/75"
            >
              “
            </span>
            <p className="font-['Be_Vietnam_Pro',sans-serif] text-[14.5px] sm:text-[15.5px] text-[#3D3935] leading-[1.78] text-justify [text-align-last:center]">
              Bảo tàng số Truyện ngắn Việt Nam là không gian triển lãm trực
              tuyến hệ thống hóa dòng chảy phát triển, giá trị thẩm mỹ và những
              tác phẩm tiêu biểu của văn xuôi Việt Nam từ năm 1930 đến nay. Kết
              hợp giữa tư liệu học thuật chọn lọc và công nghệ tương tác AI,
              website mở ra hành trình khám phá văn chương sống động, trực quan
              và giàu cảm hứng.
            </p>
            <span
              aria-hidden="true"
              className="pointer-events-none select-none absolute -bottom-2.5 right-3 sm:right-4 font-['Cormorant_Garamond',Georgia,serif] text-4xl sm:text-5xl leading-none text-[#8B1E1E]/75"
            >
              ”
            </span>
          </motion.div>
        </div>

        {/* Curatorial 4-Column Metric Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 border-y border-[#E2D8C8] bg-[#FFFDFB]/60 py-5 sm:py-6"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 md:gap-y-0 md:divide-x md:divide-[#E5DDD0]">
            {HIGHLIGHTS.map((stat) => (
              <div
                key={stat.label}
                className="px-4 flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 text-center"
              >
                <span className="font-['Playfair_Display',Georgia,serif] tabular-nums text-2xl sm:text-[1.7rem] font-extrabold text-[#8B1E1E] leading-none">
                  {stat.value}
                </span>
                <span className="font-['Be_Vietnam_Pro',sans-serif] text-xs sm:text-[13px] font-medium text-[#3D3935] leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* 3 Separate Exhibit Space Cards */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
        >
          {exhibits.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onSelectPage(item.page)}
                className="group text-left rounded-md bg-[#FFFDFB] border border-[#E4DBD0] border-t-[3px] border-t-[#8B1E1E] hover:border-[#8B1E1E]/75 hover:border-t-[#8B1E1E] p-6 sm:p-7 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_6px_22px_-14px_rgba(26,26,26,0.12)] hover:shadow-[0_18px_36px_-16px_rgba(139,30,30,0.22)] hover:-translate-y-1 cursor-pointer flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B1E1E]"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#8B1E1E] font-semibold pb-3.5 mb-4 border-b border-[#EFE7DA]">
                    <span className="font-['Be_Vietnam_Pro',sans-serif] tracking-[0.12em] uppercase tabular-nums">
                      KHÔNG GIAN {item.index}
                    </span>
                    <Icon className="w-4 h-4 text-[#8B1E1E] transition-transform duration-200 group-hover:scale-110" />
                  </div>

                  <h2 className="font-['Playfair_Display',Georgia,serif] uppercase tracking-[0.02em] text-[1.12rem] sm:text-[1.16rem] lg:text-[1.18rem] font-bold text-[#1A1A1A] group-hover:text-[#8B1E1E] transition-colors leading-snug">
                    {item.title}
                  </h2>

                  <p className="mt-2.5 font-['Be_Vietnam_Pro',sans-serif] text-sm text-[#57534E] leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>

                <div className="mt-7 pt-3.5 border-t border-[#F2ECE2] flex items-center justify-between text-xs font-semibold text-[#8B1E1E] font-['Be_Vietnam_Pro',sans-serif]">
                  <span>Mở trang này</span>
                  <ArrowRight className="w-4 h-4 text-[#8B1E1E] transition-transform duration-200 group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

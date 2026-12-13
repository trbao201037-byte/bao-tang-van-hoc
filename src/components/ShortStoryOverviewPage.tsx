import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Compass } from 'lucide-react';
import type { PageId } from './Header';
import villageIntroBg from '../assets/images/village_intro_bg_1797087944325.jpg';

interface ShortStoryOverviewPageProps {
  onSelectPage?: (page: PageId) => void;
}

const SHORT_STORY_FEATURES: {
  index: string;
  title: string;
  description: string;
}[] = [
  {
    index: '01',
    title: 'Tình huống truyện',
    description:
      'Hạt nhân trung tâm tạo nên bước ngoặt nhận thức hoặc bộc lộ bản chất nhân vật.',
  },
  {
    index: '02',
    title: 'Nhân vật & Điểm nhìn',
    description:
      'Số lượng nhân vật tinh gọn, khắc họa qua những nét chấm phá đắt giá và điểm nhìn trần thuật linh hoạt.',
  },
  {
    index: '03',
    title: 'Cốt truyện & Kết cấu',
    description:
      'Cô đọng, hàm súc, giàu sức gợi và thường mở ra nhiều dư ba ở phần kết.',
  },
  {
    index: '04',
    title: 'Ngôn ngữ & Chi tiết nghệ thuật',
    description:
      'Ngôn ngữ chắt lọc, giàu tính biểu tượng; một chi tiết nhỏ có thể gói trọn tư tưởng lớn của tác phẩm.',
  },
];

export function ShortStoryOverviewPage({
  onSelectPage,
}: ShortStoryOverviewPageProps) {
  return (
    <section className="relative tl-detail-scope min-h-[calc(100vh-145px)] bg-[#F9F6F0] paper-grain py-12 sm:py-16 overflow-x-clip">
      {/* Seamless 16:9 warm cream & pastel sepia Vietnamese village watercolor background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <img
            src={villageIntroBg}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-right-top select-none contrast-[1.06]"
          />
          <div className="absolute inset-0 bg-[#F9F6F0]/5" />
        </div>
      </div>

      <div className="relative z-10 max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Header */}
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 sm:mb-12"
        >
          <p className="tl-font-ui text-xs font-semibold uppercase tracking-[0.14em] text-[#8B1E1E] mb-3">
            Chuyên đề thể loại · Văn xuôi Việt Nam hiện đại
          </p>

          <h1 className="tl-font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold uppercase tracking-[0.03em] text-[#1A1A1A] leading-[1.24] text-balance">
            KHÁI QUÁT VỀ{' '}
            <span className="text-[#8B1E1E]">TRUYỆN NGẮN VIỆT NAM</span>
          </h1>

          {/* 60px Crimson Accent Rule */}
          <div
            aria-hidden="true"
            className="mt-4 mb-7 h-[3px] w-[60px] bg-[#8B1E1E]"
          />

          {/* Opening Lead Paragraph with Crimson Drop Cap */}
          <div className="bg-[#FDF8F8] border border-[#EAD9D9] p-6 sm:p-8 shadow-[0_8px_24px_-18px_rgba(139,30,30,0.14)]">
            <p className="tl-font-ui text-[15px] sm:text-base text-[#292524] leading-[1.82] after:content-[''] after:block after:clear-both">
              <span className="tl-drop-cap" aria-hidden="true">
                T
              </span>
              rải dài từ buổi giao thời đầu thế kỷ XX đến nhịp sống đương đại,
              truyện ngắn đã khẳng định vị thế như thể loại tinh hoa và nhạy
              bén nhất của văn học Việt Nam hiện đại. Chỉ trong khuôn khổ cô
              đọng của một lát cắt nghệ thuật, mỗi tác phẩm vẫn đủ sức mở ra cả
              một bầu trời nhân sinh, lưu giữ diện mạo lịch sử dân tộc cùng
              những rung động sâu kín nhất trong tâm hồn con người Việt Nam.
            </p>
          </div>
        </motion.header>

        {/* Main Single-Column Vertical Sections */}
        <div className="space-y-12 sm:space-y-14">
          {/* Mục 01: Quan niệm & Bản chất thể loại */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            aria-labelledby="overview-section-01"
          >
            <div className="flex items-baseline gap-3.5 pb-3 mb-6 border-b border-[#DED5C5]">
              <span className="tl-font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#8B1E1E] tabular-nums">
                01.
              </span>
              <h2
                id="overview-section-01"
                className="tl-font-ui text-sm sm:text-base font-bold uppercase tracking-[0.08em] text-[#1A1A1A]"
              >
                QUAN NIỆM &amp; BẢN CHẤT THỂ LOẠI
              </h2>
            </div>

            <div className="bg-[#FFFDFB] border border-[#E5DDD0] p-6 sm:p-8 space-y-4">
              <p className="tl-font-ui text-[15px] sm:text-base text-[#292524] leading-[1.82]">
                Truyện ngắn là thể loại tự sự cỡ nhỏ, có dung lượng cô đọng
                nhưng lại sở hữu sức chứa tư tưởng và cảm xúc lớn lao. Không
                triển khai bức tranh toàn cảnh đồ sộ với nhiều tuyến sự kiện
                đan xen như tiểu thuyết, truyện ngắn tập trung khắc họa một
                khoảnh khắc, một biến cố hay một mảnh ghép tiêu biểu của cuộc
                đời.
              </p>
              <p className="tl-font-ui text-[15px] sm:text-base text-[#292524] leading-[1.82]">
                Chính vì vậy, mỗi truyện ngắn đích thực là một{' '}
                <em className="font-semibold text-[#8B1E1E] not-italic">
                  “lát cắt đời sống”
                </em>{' '}
                giàu kịch tính hoặc chiều sâu tâm trạng, phản ánh bản chất con
                người và xã hội qua một tình huống độc đáo — nơi cái nhỏ bé
                thường nhật bỗng sáng lên ý nghĩa phổ quát về thân phận và thời
                đại.
              </p>
            </div>
          </motion.section>

          {/* Mục 02: Đặc trưng cơ bản của truyện ngắn (2x2 Grid with #8B1E1E left border) */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            aria-labelledby="overview-section-02"
          >
            <div className="flex items-baseline gap-3.5 pb-3 mb-6 border-b border-[#DED5C5]">
              <span className="tl-font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#8B1E1E] tabular-nums">
                02.
              </span>
              <h2
                id="overview-section-02"
                className="tl-font-ui text-sm sm:text-base font-bold uppercase tracking-[0.08em] text-[#1A1A1A]"
              >
                ĐẶC TRƯNG CƠ BẢN CỦA TRUYỆN NGẮN
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {SHORT_STORY_FEATURES.map((feature) => (
                <article
                  key={feature.index}
                  className="bg-[#FFFDFB] border border-[#E5DDD0] border-l-4 border-l-[#8B1E1E] rounded-r-md p-6 shadow-[0_6px_18px_-14px_rgba(26,26,26,0.12)] flex flex-col justify-between"
                >
                  <div>
                    <span className="tl-font-ui text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8B1E1E] tabular-nums block mb-2">
                      Đặc trưng {feature.index}
                    </span>
                    <h3 className="tl-font-subhead text-base sm:text-[17px] font-bold uppercase tracking-[0.03em] text-[#8B1E1E] mb-2.5 leading-snug">
                      {feature.title}
                    </h3>
                    <p className="tl-font-ui text-sm sm:text-[15px] text-[#3D3935] leading-[1.75]">
                      {feature.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </motion.section>

          {/* Mục 03: Vị thế & Ý nghĩa của truyện ngắn Việt Nam */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            aria-labelledby="overview-section-03"
          >
            <div className="flex items-baseline gap-3.5 pb-3 mb-6 border-b border-[#DED5C5]">
              <span className="tl-font-display text-2xl sm:text-[1.75rem] font-extrabold text-[#8B1E1E] tabular-nums">
                03.
              </span>
              <h2
                id="overview-section-03"
                className="tl-font-ui text-sm sm:text-base font-bold uppercase tracking-[0.08em] text-[#1A1A1A]"
              >
                VỊ THẾ &amp; Ý NGHĨA CỦA TRUYỆN NGẮN VIỆT NAM
              </h2>
            </div>

            <div className="bg-[#FDFBF6] border border-[#E5DDD0] p-6 sm:p-8 space-y-5">
              <p className="tl-font-ui text-[15px] sm:text-base text-[#292524] leading-[1.82]">
                Trong tiến trình hiện đại hóa văn học dân tộc, truyện ngắn luôn
                đóng vai trò là thể loại xung kích, nhạy bén bậc nhất của văn
                học Việt Nam hiện đại từ năm 1930 đến nay. Qua từng chặng đường
                biến động, từ dòng văn học hiện thực phê phán, văn học kháng
                chiến đến thời kỳ Đổi mới và hội nhập, truyện ngắn vừa bền bỉ
                lưu giữ ký ức lịch sử dân tộc, vừa không ngừng cách tân thi pháp
                để đối thoại trực diện với những vấn đề nhân sinh đương đại.
              </p>

              <div className="pt-4 border-t border-[#EAE1D2] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="tl-font-cormorant italic text-lg text-[#57534E]">
                  Khám phá tiếp không gian lưu trữ và dòng chảy các thời kỳ:
                </p>

                {onSelectPage && (
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onSelectPage('thu-vien')}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#8B1E1E] border border-[#8B1E1E] bg-[#FFFDFB] hover:bg-[#8B1E1E] hover:text-[#FFFDFB] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Góc nhỏ thư viện</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectPage('truc-thoi-gian')}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#8B1E1E] text-[#F9F6F0] hover:bg-[#6E1616] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>Trục thời gian</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </section>
  );
}

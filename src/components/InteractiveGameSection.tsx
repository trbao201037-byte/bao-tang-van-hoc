import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, BookOpen, ChevronDown, MessageSquare, Search, X } from 'lucide-react';
import { GAME_URL, INTERACTIVE_GAME } from '../data/content';
import type { InteractiveMode } from './Header';
import { ArchivalImage } from './ArchivalImage';
import chatDeskWideBg from '../assets/images/chat_desk_wide_bg_1797088956702.jpg';

const VOICEFLOW_SCRIPT_SRC = 'https://cdn.voiceflow.com/widget-next/bundle.mjs';

declare global {
  interface Window {
    voiceflow?: {
      chat?: {
        load: (config: {
          verify: { projectID: string };
          url: string;
          voice: { url: string };
          render: {
            mode: 'embedded';
            target: HTMLElement | null;
          };
          assistant?: {
            color?: string;
            fontFamily?: string;
            stylesheet?: string;
            header?: {
              hideImage?: boolean;
              imageUrl?: string;
              title?: string;
            };
            banner?: {
              hide?: boolean;
              title?: string;
              description?: string;
              imageUrl?: string;
            };
            avatar?: {
              hide?: boolean;
              imageUrl?: string;
            };
          };
        }) => void;
      };
    };
  }
}

function VoiceflowEmbeddedChat() {
  useEffect(() => {
    let cancelled = false;

    const initChat = () => {
      if (cancelled) return;
      const targetEl = document.getElementById('voiceflow-chatbot');
      if (!targetEl || !window.voiceflow?.chat?.load) return;
      if (targetEl.childElementCount > 0 || targetEl.shadowRoot) return;

      const origin = window.location.origin;
      const literaryAvatarUrl = `${origin}/assets/literary-avatar.svg`;
      const literaryStylesheetUrl = `${origin}/voiceflow-literary.css`;

      window.voiceflow.chat.load({
        verify: { projectID: '6b1e2cba4674c188d810496b' },
        url: 'https://general-runtime.voiceflow.com',
        voice: {
          url: 'https://runtime-api.voiceflow.com',
        },
        render: {
          mode: 'embedded',
          target: document.getElementById('voiceflow-chatbot'),
        },
        assistant: {
          color: '#8B2929',
          fontFamily: "'Lora', 'Cormorant Garamond', Georgia, serif",
          header: {
            title: 'Đối thoại văn chương',
            imageUrl: literaryAvatarUrl,
          },
          banner: {
            title: 'Đối thoại văn chương',
            description: 'Không gian đối thoại cùng nhân vật văn học',
            imageUrl: literaryAvatarUrl,
          },
          avatar: {
            imageUrl: literaryAvatarUrl,
          },
          stylesheet: literaryStylesheetUrl,
        },
      });
    };

    if (window.voiceflow?.chat?.load) {
      initChat();
      return () => {
        cancelled = true;
      };
    }

    const existingScript = document.querySelector<HTMLScriptElement>(
      `script[src="${VOICEFLOW_SCRIPT_SRC}"]`
    );

    if (existingScript) {
      existingScript.addEventListener('load', initChat);
      return () => {
        cancelled = true;
        existingScript.removeEventListener('load', initChat);
      };
    }

    const d = document;
    const v = d.createElement('script');
    const s = d.getElementsByTagName('script')[0];
    v.onload = initChat;
    v.src = VOICEFLOW_SCRIPT_SRC;
    v.type = 'text/javascript';
    if (s && s.parentNode) {
      s.parentNode.insertBefore(v, s);
    } else {
      d.head.appendChild(v);
    }

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      id="voiceflow-chatbot"
      className="w-full h-[520px] sm:h-[580px] border border-[#D7CEBA] rounded-[10px] bg-[#F7F3E9] overflow-hidden"
    />
  );
}

interface InteractiveGameSectionProps {
  activeMode: InteractiveMode;
  onChangeMode: (mode: InteractiveMode) => void;
  selectedEraContext: string | null;
  onClearEraContext: () => void;
}

export function InteractiveGameSection({
  activeMode,
  onChangeMode,
  selectedEraContext,
  onClearEraContext,
}: InteractiveGameSectionProps) {
  const [hoverChooserOpen, setHoverChooserOpen] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const hasValidGameUrl =
    Boolean(GAME_URL) &&
    GAME_URL.trim() !== '' &&
    GAME_URL.trim() !== '[NHÓM ĐIỀN LINK GAME]';

  const isChatDeskBg = activeMode === 'character-chat';

  return (
    <section
      id="tro-choi-tuong-tac"
      className={`relative min-h-[calc(100vh-145px)] py-12 sm:py-16 overflow-x-clip ${
        isChatDeskBg
          ? 'bg-[#3D2818]'
          : 'bg-[#E5D5BF] paper-grain'
      }`}
      style={
        !isChatDeskBg
          ? {
              backgroundImage:
                'radial-gradient(ellipse 75% 55% at 50% 18%, rgba(242, 231, 214, 0.72) 0%, rgba(229, 213, 191, 0.35) 60%, rgba(210, 187, 158, 0.45) 100%)',
            }
          : undefined
      }
    >
      {isChatDeskBg && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <div className="sticky top-0 h-screen w-full overflow-hidden">
            <img
              src={chatDeskWideBg}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center select-none"
            />
            <div className="absolute inset-0 bg-[#1A0F07]/15" />
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Hover-Reveal Dual Submenu */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p
            className={`text-xs uppercase tracking-[0.2em] font-medium mb-2 ${
              isChatDeskBg
                ? 'text-[#F1D59C] drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]'
                : 'text-[#8B1E1E]'
            }`}
          >
            03 · Trải nghiệm nhập vai &amp; giải mã
          </p>

          {/* Interactive Hover Target for "Trò chơi tương tác" */}
          <div
            className="relative inline-block"
            onMouseEnter={() => setHoverChooserOpen(true)}
            onMouseLeave={() => setHoverChooserOpen(false)}
          >
            <h2
              tabIndex={0}
              onFocus={() => setHoverChooserOpen(true)}
              className={`font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold uppercase tracking-[0.04em] text-balance cursor-default inline-flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-[#8B1E1E] ${
                isChatDeskBg
                  ? 'text-[#FDF8EE] drop-shadow-[0_2px_8px_rgba(20,10,4,0.5)]'
                  : 'text-[#1C1917]'
              }`}
            >
              <span>{INTERACTIVE_GAME.title}</span>
            </h2>

            {/* Hover floating sub-chooser */}
            <AnimatePresence>
              {hoverChooserOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="hidden sm:flex absolute left-1/2 -translate-x-1/2 top-full pt-2.5 z-30"
                >
                  <div className="flex items-center gap-1 bg-[#FBF7EE] border border-[#C9BEA8] p-1.5 shadow-[0_14px_30px_-12px_rgba(28,25,23,0.22)]">
                    <button
                      type="button"
                      onClick={() => {
                        onChangeMode('character-chat');
                        setHoverChooserOpen(false);
                      }}
                      className={`px-4 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                        activeMode === 'character-chat'
                          ? 'bg-[#8B1E1E] text-[#F9F5EB]'
                          : 'text-[#1C1917] hover:bg-[#EFE8D8]'
                      }`}
                    >
                      Trò chuyện cùng nhân vật
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onChangeMode('magnifier-game');
                        setHoverChooserOpen(false);
                      }}
                      className={`px-4 py-2 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                        activeMode === 'magnifier-game'
                          ? 'bg-[#8B1E1E] text-[#F9F5EB]'
                          : 'text-[#1C1917] hover:bg-[#EFE8D8]'
                      }`}
                    >
                      Trò chơi kính lúp
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <p
            className={`mt-3 text-sm sm:text-base leading-relaxed ${
              isChatDeskBg
                ? 'text-[#F2E9D8] drop-shadow-[0_1px_4px_rgba(20,10,4,0.45)]'
                : 'text-[#3E352D]'
            }`}
          >
            Lia chuột vào tiêu đề hoặc chọn một trong hai hoạt động tương tác bên dưới để trải nghiệm.
          </p>

          {/* Persistent Accessible Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Chọn chế độ trò chơi tương tác"
            className="mt-7 inline-flex items-center p-1 bg-[#EFE8D8] border border-[#D7CEBA]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'character-chat'}
              onClick={() => onChangeMode('character-chat')}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.04em] transition-colors whitespace-nowrap cursor-pointer ${
                activeMode === 'character-chat'
                  ? 'bg-[#8B1E1E] text-[#F9F5EB] shadow-xs'
                  : 'text-[#44403C] hover:text-[#1C1917]'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>{INTERACTIVE_GAME.characterChat.title}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeMode === 'magnifier-game'}
              onClick={() => onChangeMode('magnifier-game')}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-[13px] font-medium uppercase tracking-[0.04em] transition-colors whitespace-nowrap cursor-pointer ${
                activeMode === 'magnifier-game'
                  ? 'bg-[#8B1E1E] text-[#F9F5EB] shadow-xs'
                  : 'text-[#44403C] hover:text-[#1C1917]'
              }`}
            >
              <Search className="w-4 h-4" />
              <span>{INTERACTIVE_GAME.magnifierGame.title}</span>
            </button>
          </div>
        </div>

        {/* Active Sub-experience Panel */}
        <AnimatePresence mode="wait">
          {activeMode === 'character-chat' ? (
            <motion.div
              key="character-chat"
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl mx-auto bg-[#FBF7EE] border border-[#D7CEBA] p-6 sm:p-8 lg:p-10 shadow-[0_14px_34px_-18px_rgba(28,25,23,0.16)] flex flex-col items-center"
            >
              {/* 1. Centered Header & Intro */}
              <div className="text-center max-w-2xl mx-auto">
                <h3 className="font-serif text-xl sm:text-2xl font-bold uppercase tracking-[0.04em] text-[#1C1917] leading-snug text-balance">
                  <span className="text-[#8B1E1E]">Hoạt động 01</span> —{' '}
                  {INTERACTIVE_GAME.characterChat.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] text-[#57534E] leading-relaxed">
                  {INTERACTIVE_GAME.characterChat.summary}
                </p>
                {INTERACTIVE_GAME.characterChat.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="mt-1.5 text-sm sm:text-[15px] text-[#292524] leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>

              {/* 2. Collapsible Illustrated Usage Guide */}
              <div className="w-full max-w-[700px] mx-auto mt-6">
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowGuide((prev) => !prev)}
                    aria-expanded={showGuide}
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-[8px] border text-xs sm:text-[13px] font-medium transition-colors cursor-pointer ${
                      showGuide
                        ? 'bg-[#8B1E1E] text-[#F9F5EB] border-[#8B1E1E]'
                        : 'bg-[#FFFDFB] text-[#8B1E1E] border-[#E2C6C6] hover:bg-[#F9EBEB]'
                    }`}
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>
                      {showGuide
                        ? 'Thu gọn hướng dẫn sử dụng'
                        : 'Xem hướng dẫn sử dụng'}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        showGuide ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {showGuide && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 p-4 sm:p-5 bg-[#F4EFE4] border border-[#D7CEBA] rounded-[10px]">
                        <ArchivalImage
                          image={INTERACTIVE_GAME.characterChat.image}
                          aspectClass="aspect-[9/16]"
                          frameStyle="plate"
                          fit="contain"
                          className="w-full max-w-[320px] sm:max-w-[340px] mx-auto"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* 3. Centered Voiceflow Embedded Chatbot */}
              <div className="w-full max-w-[700px] mx-auto mt-6 flex flex-col">
                {selectedEraContext && (
                  <div className="mb-4 px-4 py-2.5 bg-[#F3ECDC] border border-[#DCCFB6] flex items-center justify-between gap-3 text-xs sm:text-sm text-[#1C1917]">
                    <span>
                      Đang chọn từ Trục thời gian:{' '}
                      <strong className="font-serif text-[#8B1E1E]">
                        Giai đoạn {selectedEraContext}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={onClearEraContext}
                      aria-label="Bỏ chọn giai đoạn"
                      className="text-[#57534E] hover:text-[#1C1917] cursor-pointer p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <VoiceflowEmbeddedChat />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="magnifier-game"
              role="tabpanel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[960px] mx-auto"
            >
              {/* Museum Reading-Table Game Frame */}
              <div className="bg-[#F7F3E9] rounded-[12px] border border-[#E2C6C6] shadow-[0_18px_42px_-18px_rgba(139,30,30,0.14),0_8px_20px_-14px_rgba(26,26,26,0.08)] overflow-hidden">
                {/* Compact Exhibition Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[#F7F3E9] border-b border-[#E2C6C6]">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Search
                      className="w-4 h-4 text-[#8B1E1E] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="font-['Be_Vietnam_Pro',sans-serif] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-[#8B1E1E] truncate">
                      KHÔNG GIAN TƯƠNG TÁC · BẢN THẢO THỰC HÀNH
                    </span>
                  </div>

                  {hasValidGameUrl && (
                    <a
                      href={GAME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] border border-[#E2C6C6] bg-[#FFFDFB] text-[#8B1E1E] hover:bg-[#8B1E1E] hover:text-[#FFFDFB] hover:border-[#8B1E1E] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Mở toàn màn hình</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {/* Seamless Iframe Container */}
                {hasValidGameUrl ? (
                  <div className="bg-[#F7F3E9]">
                    <iframe
                      src={GAME_URL}
                      title={INTERACTIVE_GAME.magnifierGame.heading}
                      className="w-full min-h-[680px] h-[82vh] max-h-[960px] border-0 block bg-[#F7F3E9]"
                      loading="lazy"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="w-full min-h-[680px] flex flex-col items-center justify-center px-6 text-center bg-[#F7F3E9]">
                    <Search
                      className="w-8 h-8 text-[#8B1E1E]/60 mb-3"
                      aria-hidden="true"
                    />
                    <p className="font-serif text-lg sm:text-xl font-semibold uppercase tracking-[0.03em] text-[#1C1917] mb-2">
                      Khung nhúng trò chơi kính lúp
                    </p>
                    <p className="text-sm text-[#57534E] max-w-md leading-relaxed">
                      {INTERACTIVE_GAME.magnifierGame.emptyNotice}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { BookMarked, Loader2, MessageCircle, Send, X } from 'lucide-react';
import {
  ASSISTANT_STORIES,
  QUICK_ASK_PROMPTS,
  resolveAssistantReply,
} from '../data/assistantData';
import { LIBRARY_BOOKS } from '../data/content';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  showQuickPrompts?: boolean;
  isOfflineFallback?: boolean;
  includeInHistory?: boolean;
}

interface StudyAssistantWidgetProps {
  isHidden: boolean;
  activeStoryId: string | null;
}

const MAX_CLIENT_MESSAGE_CHARS = 600;
const MAX_HISTORY_TURNS = 6;

export function StudyAssistantWidget({
  isHidden,
  activeStoryId,
}: StudyAssistantWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [aiStatus, setAiStatus] = useState<'idle' | 'online' | 'offline'>('idle');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Chào bạn! Mình là trợ lý ôn văn THPT. Bạn có thể hỏi mọi tác phẩm, kỹ năng nghị luận, nhờ sửa đoạn văn, hoặc hỏi nhanh 6 truyện trọng tâm.',
      showQuickPrompts: true,
      includeInHistory: false,
    },
  ]);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const activeStoryMeta = useMemo(() => {
    if (!activeStoryId) return null;
    const preloaded = ASSISTANT_STORIES.find((s) => s.id === activeStoryId);
    if (preloaded) {
      return {
        id: preloaded.id,
        title: preloaded.title,
        author: preloaded.author,
      };
    }
    for (const book of LIBRARY_BOOKS) {
      const found = book.stories.find((s) => s.id === activeStoryId);
      if (found) {
        return {
          id: found.id,
          title: found.title,
          author: found.author,
        };
      }
    }
    return null;
  }, [activeStoryId]);

  // Close with Esc when chat box is open
  useEffect(() => {
    if (!isOpen || isHidden) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, isHidden]);

  // Auto-scroll to newest message
  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isSending]);

  // Focus input when opening chat box
  useEffect(() => {
    if (isOpen && !isHidden) {
      inputRef.current?.focus();
    }
  }, [isOpen, isHidden]);

  // Collapse chat box if book modal opens
  useEffect(() => {
    if (isHidden) {
      setIsOpen(false);
    }
  }, [isHidden]);

  if (isHidden) {
    return null;
  }

  const sendQuery = async (rawText: string) => {
    const trimmed = rawText.trim().slice(0, MAX_CLIENT_MESSAGE_CHARS);
    if (!trimmed || isSending) return;

    const ts = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const userMsg: ChatMessage = {
      id: `u-${ts}`,
      role: 'user',
      text: trimmed,
      includeInHistory: true,
    };

    const recentHistory = messages
      .filter((m) => m.includeInHistory !== false)
      .slice(-MAX_HISTORY_TURNS)
      .map((m) => ({
        role: m.role,
        text: m.text,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsSending(true);

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 20000);

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          activeStory: activeStoryMeta ?? undefined,
          history: recentHistory,
        }),
      });

      window.clearTimeout(timeoutId);

      if (!response.ok) {
        let errorCode = 'SERVER_ERROR';
        try {
          const errBody = (await response.json()) as { error?: string };
          if (errBody?.error) errorCode = errBody.error;
        } catch {
          // ignore JSON parse failure
        }
        throw new Error(errorCode);
      }

      const data = (await response.json()) as { reply?: string };
      const replyText = data?.reply?.trim();
      if (!replyText) {
        throw new Error('EMPTY_REPLY');
      }

      setAiStatus('online');
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${ts}`,
          role: 'assistant',
          text: replyText,
          includeInHistory: true,
        },
      ]);
    } catch (err) {
      const code = err instanceof Error ? err.message : '';
      const offlineReason =
        code === 'RATE_LIMITED' || code === 'QUOTA_EXCEEDED'
          ? 'Đang dùng chế độ offline (hết lượt gọi trực tuyến):'
          : 'Đang dùng chế độ offline (không kết nối được máy chủ AI):';

      const fallback = resolveAssistantReply(trimmed, activeStoryId);
      setAiStatus('offline');
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${ts}`,
          role: 'assistant',
          text: `${offlineReason}\n${fallback.text}`,
          showQuickPrompts: fallback.showQuickPrompts,
          isOfflineFallback: true,
          includeInHistory: false,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuery(inputValue);
  };

  return (
    <div className="fixed z-40" style={{ right: '20px', bottom: '20px' }}>
      {isOpen ? (
        <section
          role="dialog"
          aria-label="Trợ lý ôn văn"
          className="w-[340px] max-w-[calc(100vw-40px)] h-[470px] max-h-[calc(100vh-40px)] flex flex-col rounded-[8px] border shadow-[0_18px_42px_-12px_rgba(27,25,23,0.28)] overflow-hidden"
          style={{
            backgroundColor: '#f6f2ea',
            borderColor: '#d8cfc0',
            color: '#1b1917',
          }}
        >
          {/* Header */}
          <header
            className="px-4 py-3 flex items-center justify-between gap-2 border-b shrink-0"
            style={{
              backgroundColor: '#efe9dd',
              borderColor: '#d8cfc0',
            }}
          >
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: '#7f2323', color: '#f6f2ea' }}
              >
                <BookMarked className="w-3.5 h-3.5" />
              </span>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold leading-tight text-[#1b1917] truncate">
                  Trợ lý ôn văn
                </h3>
                <p className="text-[11px] text-[#57534E] truncate">
                  {aiStatus === 'offline'
                    ? 'Đang dùng chế độ offline · Tra cứu 6 truyện'
                    : aiStatus === 'online'
                      ? 'Đang dùng AI · Ưu tiên 6 hồ sơ'
                      : activeStoryMeta
                        ? `Đang mở: ${activeStoryMeta.title}`
                        : 'Hỏi đáp văn học & sửa đoạn văn'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Đóng trợ lý ôn văn"
              className="w-8 h-8 rounded-[4px] flex items-center justify-center text-[#1b1917] hover:bg-[#d8cfc0]/50 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </header>

          {/* Messages List (rendered safely as plain text nodes, no innerHTML) */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 text-[13px] leading-relaxed">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className="max-w-[90%] px-3 py-2.5 rounded-[6px] border whitespace-pre-line break-words select-text"
                  style={
                    msg.role === 'user'
                      ? {
                          backgroundColor: '#7f2323',
                          borderColor: '#7f2323',
                          color: '#f6f2ea',
                        }
                      : {
                          backgroundColor: '#efe9dd',
                          borderColor: msg.isOfflineFallback
                            ? '#7f2323'
                            : '#d8cfc0',
                          color: '#1b1917',
                        }
                  }
                >
                  {msg.text}
                </div>

                {msg.role === 'assistant' && msg.showQuickPrompts && (
                  <div className="mt-2 flex flex-col gap-1.5 w-full max-w-[92%]">
                    {QUICK_ASK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        disabled={isSending}
                        onClick={() => void sendQuery(prompt)}
                        className="text-left px-2.5 py-1.5 rounded-[4px] border text-xs transition-colors cursor-pointer hover:border-[#7f2323] disabled:opacity-50"
                        style={{
                          backgroundColor: '#f6f2ea',
                          borderColor: '#d8cfc0',
                          color: '#1b1917',
                        }}
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {isSending && (
              <div className="flex items-start">
                <div
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-[6px] border text-xs"
                  style={{
                    backgroundColor: '#efe9dd',
                    borderColor: '#d8cfc0',
                    color: '#57534E',
                  }}
                >
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#7f2323]" />
                  <span>Đang suy nghĩ...</span>
                </div>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="p-2.5 border-t flex items-center gap-2 shrink-0"
            style={{
              backgroundColor: '#efe9dd',
              borderColor: '#d8cfc0',
            }}
          >
            <input
              ref={inputRef}
              type="text"
              maxLength={MAX_CLIENT_MESSAGE_CHARS}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isSending}
              placeholder={
                activeStoryMeta
                  ? `Hỏi về ${activeStoryMeta.title}, nghị luận...`
                  : 'Hỏi tác phẩm, sửa đoạn văn...'
              }
              aria-label="Câu hỏi ôn văn"
              className="flex-1 min-w-0 px-3 py-2 rounded-[4px] border text-xs sm:text-[13px] outline-none focus:border-[#7f2323] disabled:opacity-60"
              style={{
                backgroundColor: '#f6f2ea',
                borderColor: '#d8cfc0',
                color: '#1b1917',
              }}
            />
            <button
              type="submit"
              disabled={isSending || !inputValue.trim()}
              aria-label="Gửi câu hỏi"
              className="w-9 h-9 rounded-[4px] flex items-center justify-center shrink-0 transition-opacity hover:opacity-90 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
              style={{
                backgroundColor: '#7f2323',
                color: '#f6f2ea',
              }}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Mở trợ lý ôn văn"
          title="Trợ lý ôn văn"
          className="w-13 h-13 rounded-full flex items-center justify-center shadow-[0_10px_24px_-6px_rgba(27,25,23,0.4)] hover:scale-105 transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7f2323]"
          style={{
            backgroundColor: '#7f2323',
            color: '#f6f2ea',
          }}
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}

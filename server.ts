import 'dotenv/config';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import {
  ASSISTANT_STORIES,
  normalizeVi,
  type AssistantStory,
} from './src/data/assistantData.ts';

const PORT = 3000;
const MAX_MESSAGE_CHARS = 600;
const MAX_HISTORY_TURNS = 6;
const MAX_HISTORY_ITEM_CHARS = 800;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 15;

type RateBucket = {
  timestamps: number[];
};

const rateLimitStore = new Map<string, RateBucket>();
let primaryCooldownUntil = 0;

function isRateLimited(clientKey: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  // Periodic lightweight cleanup to bound memory growth
  if (rateLimitStore.size > 1000) {
    for (const [k, b] of rateLimitStore.entries()) {
      const fresh = b.timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) {
        rateLimitStore.delete(k);
      } else {
        b.timestamps = fresh;
      }
    }
  }

  const bucket = rateLimitStore.get(clientKey) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((t) => t > cutoff);

  if (bucket.timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    rateLimitStore.set(clientKey, bucket);
    return { limited: true, retryAfterSec };
  }

  bucket.timestamps.push(now);
  rateLimitStore.set(clientKey, bucket);
  return { limited: false, retryAfterSec: 0 };
}

type IncomingHistoryTurn = {
  role?: unknown;
  text?: unknown;
};

type ActiveStoryPayload =
  | string
  | {
      id?: unknown;
      title?: unknown;
      author?: unknown;
    }
  | null
  | undefined;

function formatStoryDossier(story: AssistantStory): string {
  return [
    `- ${story.title} (${story.author}, ${story.year}) | Trục: ${story.axis}`,
    `  + Tóm tắt: ${story.summary}`,
    `  + Chi tiết đắt: ${story.details.join(' ; ')}`,
    `  + Nghệ thuật: ${story.craft}`,
    `  + Bẫy phân tích hay gặp: ${story.trap}`,
  ].join('\n');
}

function buildSystemInstruction(
  activeStoryPayload: ActiveStoryPayload,
  message: string
): string {
  let activeId = '';
  let activeLabel = '';

  if (typeof activeStoryPayload === 'string') {
    activeId = activeStoryPayload.trim().slice(0, 80);
  } else if (activeStoryPayload && typeof activeStoryPayload === 'object') {
    if (typeof activeStoryPayload.id === 'string') {
      activeId = activeStoryPayload.id.trim().slice(0, 80);
    }
    if (typeof activeStoryPayload.title === 'string') {
      const t = activeStoryPayload.title.trim().slice(0, 120);
      const a =
        typeof activeStoryPayload.author === 'string'
          ? activeStoryPayload.author.trim().slice(0, 80)
          : '';
      activeLabel = a ? `${t} (${a})` : t;
    }
  }

  const normalizedMsg = normalizeVi(message);
  const matchedActive = ASSISTANT_STORIES.find((s) => s.id === activeId);
  const mentionedInMsg = ASSISTANT_STORIES.filter((s) => {
    const terms = [normalizeVi(s.title), ...s.aliases.map(normalizeVi)];
    return terms.some((term) => term && normalizedMsg.includes(term));
  });

  const prioritizedStories = new Map<string, AssistantStory>();
  if (matchedActive) prioritizedStories.set(matchedActive.id, matchedActive);
  for (const s of mentionedInMsg) prioritizedStories.set(s.id, s);

  const dossierSection =
    prioritizedStories.size > 0
      ? Array.from(prioritizedStories.values()).map(formatStoryDossier).join('\n')
      : ASSISTANT_STORIES.map(formatStoryDossier).join('\n');

  const activeContextNote = matchedActive
    ? `Học sinh đang mở / gắn ngữ cảnh tác phẩm: "${matchedActive.title}" (${matchedActive.author}, ${matchedActive.year}). Nếu câu hỏi rút gọn (ví dụ chỉ hỏi "bẫy", "nghệ thuật", "tóm tắt", "chi tiết đắt"), mặc định trả lời cho tác phẩm này.`
    : activeLabel
      ? `Học sinh đang mở tác phẩm: "${activeLabel}". Nếu câu hỏi rút gọn không nêu tên tác phẩm khác, mặc định trả lời cho tác phẩm này.`
      : 'Hiện chưa có tác phẩm đang mở cố định.';

  return [
    'Bạn là trợ lý ôn thi Ngữ văn THPT (lớp 10–12) trong website Bảo tàng Văn học Số.',
    'Tuân thủ nghiêm ngặt 5 nguyên tắc sau:',
    '1. Trả lời được mọi tác phẩm văn học (trong và ngoài chương trình), kỹ năng làm bài nghị luận văn học/nghị luận xã hội, và góp ý/sửa trực tiếp đoạn văn học sinh viết — không bị bó hẹp trong 6 truyện trọng tâm.',
    '2. Nếu có tác phẩm đang mở (activeStory) hoặc câu hỏi trùng với 6 truyện trong hồ sơ lưu trữ bên dưới, PHẢI ưu tiên bám đúng các chi tiết đắt và bẫy phân tích trong hồ sơ đó.',
    '3. TUYỆT ĐỐI không bịa đặt câu trích dẫn nguyên văn; nếu không chắc chắn từng chữ nguyên văn, hãy diễn giải chính xác nội dung ý của chi tiết/câu văn đó.',
    '4. Đi thẳng vào luận điểm chính, viết súc tích, rõ ràng, tránh mở bài hay câu chào sáo rỗng. Giới hạn câu trả lời tối đa khoảng 180 từ, TRỪ KHI học sinh yêu cầu viết đoạn văn/bài mẫu hoàn chỉnh hoặc sửa chi tiết cả đoạn văn.',
    '5. Nếu câu hỏi hoàn toàn không liên quan đến văn học, kỹ năng viết hoặc bài học Ngữ văn, hãy từ chối lịch sự đúng 1 câu ngắn và khéo léo kéo học sinh quay lại nội dung ôn văn.',
    'Trình bày bằng văn bản thuần dễ đọc (không dùng dấu ** hay * kiểu Markdown; có thể xuống dòng hoặc gạch đầu dòng ngắn "- ").',
    '',
    activeContextNote,
    '',
    'HỒ SƠ LƯU TRỮ TRỌNG TÂM (ưu tiên bám sát khi liên quan):',
    dossierSection,
  ].join('\n');
}

function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    const rateCheck = isRateLimited(clientIp);
    if (rateCheck.limited) {
      res.setHeader('Retry-After', String(rateCheck.retryAfterSec));
      res.status(429).json({
        error: 'RATE_LIMITED',
        message: 'Bạn đã gửi quá nhiều lượt trong phút này. Vui lòng thử lại sau ít giây.',
      });
      return;
    }

    const rawMessage = req.body?.message;
    if (typeof rawMessage !== 'string') {
      res.status(400).json({
        error: 'INVALID_INPUT',
        message: 'Nội dung câu hỏi không hợp lệ.',
      });
      return;
    }

    const message = rawMessage.trim();
    if (!message) {
      res.status(400).json({
        error: 'EMPTY_MESSAGE',
        message: 'Vui lòng nhập nội dung câu hỏi.',
      });
      return;
    }

    if (message.length > MAX_MESSAGE_CHARS) {
      res.status(400).json({
        error: 'MESSAGE_TOO_LONG',
        message: `Câu hỏi vượt quá giới hạn ${MAX_MESSAGE_CHARS} ký tự.`,
      });
      return;
    }

    const ai = getGenAIClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_UNAVAILABLE',
        message: 'Dịch vụ Gemini chưa sẵn sàng trên máy chủ.',
      });
      return;
    }

    // Sanitize & cap history to the most recent 6 turns
    const rawHistory: IncomingHistoryTurn[] = Array.isArray(req.body?.history)
      ? req.body.history.slice(-MAX_HISTORY_TURNS)
      : [];

    const sanitizedHistory = rawHistory
      .filter(
        (item): item is { role: 'user' | 'assistant'; text: string } =>
          Boolean(item) &&
          (item.role === 'user' || item.role === 'assistant') &&
          typeof item.text === 'string' &&
          item.text.trim().length > 0
      )
      .map((item) => ({
        role: item.role,
        text: item.text.trim().slice(0, MAX_HISTORY_ITEM_CHARS),
      }));

    // Ensure contents sent to Gemini starts with a 'user' turn
    while (sanitizedHistory.length > 0 && sanitizedHistory[0].role !== 'user') {
      sanitizedHistory.shift();
    }

    const contents = [
      ...sanitizedHistory.map((turn) => ({
        role: turn.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: turn.text }],
      })),
      {
        role: 'user',
        parts: [{ text: message }],
      },
    ];

    const systemInstruction = buildSystemInstruction(
      req.body?.activeStory as ActiveStoryPayload,
      message
    );

    const generateWithModel = (model: string, thinkingLevel: ThinkingLevel) =>
      ai.models.generateContent({
        model,
        contents,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel },
        },
      });

    const withTimeout = <T,>(promise: Promise<T>, ms: number): Promise<T> =>
      new Promise<T>((resolve, reject) => {
        const timer = setTimeout(() => {
          const err = new Error('MODEL_TIMEOUT') as Error & { status?: number };
          err.status = 504;
          reject(err);
        }, ms);
        promise.then(
          (val) => {
            clearTimeout(timer);
            resolve(val);
          },
          (err) => {
            clearTimeout(timer);
            reject(err);
          }
        );
      });

    try {
      let response;
      let usedModel = 'gemini-4-hydrogen';
      const now = Date.now();
      const skipPrimary = now < primaryCooldownUntil;

      if (!skipPrimary) {
        try {
          response = await withTimeout(
            generateWithModel('gemini-4-hydrogen', ThinkingLevel.LOW),
            5500
          );
        } catch (primaryErr) {
          const primaryStatus = (primaryErr as { status?: unknown })?.status;
          if (primaryStatus === 400 || primaryStatus === 403) {
            throw primaryErr;
          }
          if (primaryStatus === 503 || primaryStatus === 504) {
            primaryCooldownUntil = Date.now() + 45_000;
          }
          usedModel = 'gemini-3.5-flash-lite';
        }
      } else {
        usedModel = 'gemini-3.5-flash-lite';
      }

      if (!response) {
        try {
          response = await withTimeout(
            generateWithModel('gemini-3.5-flash-lite', ThinkingLevel.MINIMAL),
            7000
          );
        } catch (fallbackErr) {
          const fbStatus = (fallbackErr as { status?: unknown })?.status;
          if (fbStatus === 503 || fbStatus === 500 || fbStatus === 504) {
            await new Promise((resolve) => setTimeout(resolve, 450));
            response = await withTimeout(
              generateWithModel('gemini-3.5-flash-lite', ThinkingLevel.MINIMAL),
              7000
            );
          } else {
            throw fallbackErr;
          }
        }
      }

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'EMPTY_AI_RESPONSE',
          message: 'Không nhận được phản hồi từ Gemini.',
        });
        return;
      }

      res.json({ reply: replyText, model: usedModel });
    } catch (err) {
      const status =
        typeof (err as { status?: unknown })?.status === 'number'
          ? (err as { status: number }).status
          : 502;
      const safeStatus =
        status === 429 ? 429 : status === 503 || status === 504 ? 503 : 502;
      res.status(safeStatus).json({
        error:
          safeStatus === 429
            ? 'QUOTA_EXCEEDED'
            : safeStatus === 503
              ? 'GEMINI_UNAVAILABLE'
              : 'UPSTREAM_ERROR',
        message: 'Không thể kết nối Gemini lúc này.',
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    process.env.DISABLE_HMR ??= 'true';
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: { server: httpServer },
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Not Found');
      }
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();

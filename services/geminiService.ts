import { GoogleGenAI } from "@google/genai";

// Use API key from environment variable
const apiKey = process.env.API_KEY || ''; 

const ai = new GoogleGenAI({ apiKey });

// 请求频率限制配置
const RATE_LIMIT = {
  maxRequests: 10,        // 时间窗口内最多请求次数
  windowMs: 60 * 1000,    // 时间窗口（毫秒）：60秒
  storageKey: 'gemini_rate_limit'
};

interface RateLimitData {
  count: number;
  resetTime: number;
}

// 获取当前限流状态
const getRateLimitData = (): RateLimitData => {
  try {
    const stored = localStorage.getItem(RATE_LIMIT.storageKey);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to read rate limit data', e);
  }
  return { count: 0, resetTime: Date.now() + RATE_LIMIT.windowMs };
};

// 保存限流状态
const saveRateLimitData = (data: RateLimitData): void => {
  try {
    localStorage.setItem(RATE_LIMIT.storageKey, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save rate limit data', e);
  }
};

// 检查是否超过频率限制
const checkRateLimit = (): { allowed: boolean; remainingTime?: number } => {
  const now = Date.now();
  let data = getRateLimitData();

  // 如果时间窗口已过，重置计数
  if (now >= data.resetTime) {
    data = {
      count: 0,
      resetTime: now + RATE_LIMIT.windowMs
    };
    saveRateLimitData(data);
  }

  // 检查是否超过限制
  if (data.count >= RATE_LIMIT.maxRequests) {
    const remainingTime = Math.ceil((data.resetTime - now) / 1000);
    return { allowed: false, remainingTime };
  }

  // 增加计数
  data.count++;
  saveRateLimitData(data);

  return { allowed: true };
};

// 获取剩余请求次数
export const getRemainingRequests = (): { remaining: number; resetTime: number } => {
  const now = Date.now();
  const data = getRateLimitData();

  if (now >= data.resetTime) {
    return { remaining: RATE_LIMIT.maxRequests, resetTime: now + RATE_LIMIT.windowMs };
  }

  return {
    remaining: Math.max(0, RATE_LIMIT.maxRequests - data.count),
    resetTime: data.resetTime
  };
};

export const optimizeText = async (text: string, context: string = "resume"): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key 缺失。请在 .env.local 中设置 GEMINI_API_KEY");
  }

  // 检查频率限制
  const rateLimitCheck = checkRateLimit();
  if (!rateLimitCheck.allowed) {
    throw new Error(
      `请求过于频繁，请在 ${rateLimitCheck.remainingTime} 秒后重试。\n` +
      `（限制：每 ${RATE_LIMIT.windowMs / 1000} 秒最多 ${RATE_LIMIT.maxRequests} 次请求）`
    );
  }

  try {
    
    const prompt = `
      你是一位资深的职业规划师和简历撰写专家。
      你的任务是重写以下文本，使其更加专业、有影响力且简洁。
      请使用强有力的动词和专业词汇（中文）。
      不要虚构事实，仅优化措辞、语气和逻辑流畅度。
      
      上下文：这是简历中 "${context}" 部分的内容。
      
      原始文本：
      "${text}"
      
      请只返回重写后的文本，不要包含任何引号或额外的对话内容。
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text?.trim() || text;
  } catch (error) {
    console.error("Gemini optimization failed:", error);
    throw error;
  }
};
 
import { GoogleGenAI } from '@google/genai';
import { config } from '../config';
import { GEMINI_CONFIG } from '../constants';

// Initialize the official Google Gen AI SDK
export const geminiClient = new GoogleGenAI({
  apiKey: config.geminiApiKey || 'MOCK_KEY_IF_UNDEFINED',
});

// Caching storage for grounded search results across the session
export const searchContextCache = new Map<string, string>();

// Global call counter to track total Gemini API invocations per request
export let geminiCallsCount = 0;

export function resetGeminiCallsCount() {
  geminiCallsCount = 0;
}

/**
 * Promise timeout helper.
 */
function withTimeout<T>(promise: Promise<T>, timeoutMs: number, errorMsg: string): Promise<T> {
  let timeoutId: NodeJS.Timeout;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => {
      reject(new Error(errorMsg));
    }, timeoutMs);
  });

  return Promise.race([
    promise.then((val) => {
      clearTimeout(timeoutId);
      return val;
    }),
    timeoutPromise
  ]);
}

/**
 * Executes a Gemini SDK call with a strict timeout and retry rules.
 * Retries once after 2 seconds if a 503 or UNAVAILABLE error is caught.
 * Fails instantly for invalid API keys (401/400) or malformed queries.
 */
async function executeWithRetryAndTimeout<T>(
  apiCall: () => Promise<T>,
  timeoutMs = 8000
): Promise<T> {
  let attempts = 0;
  
  while (attempts < 3) {
    attempts++;
    try {
      geminiCallsCount++; // Increment calls count for every attempt made
      return await withTimeout(
        apiCall(),
        timeoutMs,
        `Gemini API request timed out after ${timeoutMs}ms.`
      );
    } catch (err: unknown) {
      const errMsg = ((err instanceof Error ? err.message : String(err)) || '').toUpperCase();
      const isRetryable = 
        errMsg.includes('503') || 
        errMsg.includes('UNAVAILABLE') || 
        errMsg.includes('OVERLOAD') || 
        errMsg.includes('TEMPORARILY') ||
        errMsg.includes('429') ||
        errMsg.includes('RESOURCE_EXHAUSTED') ||
        errMsg.includes('RATE');

      // Retry up to 3 attempts for retryable errors
      if (isRetryable && attempts < 3) {
        let sleepMs = 4000;
        const match = errMsg.match(/RETRY IN ([\d.]+)S/);
        
        if (match && match[1]) {
          const seconds = parseFloat(match[1]);
          if (!isNaN(seconds)) {
            sleepMs = Math.min(Math.ceil(seconds * 1000) + 500, 15000);
          }
        } else {
          const isRateLimit = errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED') || errMsg.includes('RATE');
          sleepMs = isRateLimit ? 5000 : 2000;
        }

        console.warn(`[Gemini] Rate-limit or transient error (Attempt ${attempts}/3). Sleeping ${sleepMs / 1000}s before retry...`);
        await new Promise((resolve) => setTimeout(resolve, sleepMs));
        continue;
      }

      // Throw immediately for all other errors (401, 400, etc.) or if retry also failed
      throw err;
    }
  }
  throw new Error('Gemini API call failed after retries.');
}

/**
 * Helper to call the Gemini API and force a structured JSON output.
 */
export async function generateJSON<T>(
  systemInstruction: string,
  prompt: string,
  modelOverride?: string
): Promise<T> {
  const model = modelOverride || GEMINI_CONFIG.DEFAULT_MODEL;

  const apiCall = async () => {
    const response = await geminiClient.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: GEMINI_CONFIG.TEMPERATURE,
        maxOutputTokens: GEMINI_CONFIG.MAX_OUTPUT_TOKENS,
        responseMimeType: 'application/json',
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error('Gemini API returned an empty text response.');
    }

    const cleanText = text.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
    return JSON.parse(cleanText) as T;
  };

  try {
    return await executeWithRetryAndTimeout(apiCall, 8000);
  } catch (err: unknown) {
    throw new Error(`Gemini JSON execution failed: ${(err instanceof Error ? err.message : String(err))}`);
  }
}

/**
 * Helper to perform a web-grounded search query using Gemini.
 * Results are cached in memory to prevent duplicate searches for the same symbol.
 */
export async function performGroundedSearch(query: string): Promise<string> {
  const normalizedQuery = query.toUpperCase().trim();

  // If query context is already cached, return immediately
  if (searchContextCache.has(normalizedQuery)) {
    console.log(`[Cache] Found grounded search context for: "${normalizedQuery}". Reusing.`);
    return searchContextCache.get(normalizedQuery)!;
  }

  const apiCall = async () => {
    const response = await geminiClient.models.generateContent({
      model: GEMINI_CONFIG.DEFAULT_MODEL,
      contents: query,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.2,
      },
    });

    return response.text || 'No information retrieved via Google Grounding.';
  };

  try {
    const result = await executeWithRetryAndTimeout(apiCall, 15000);
    searchContextCache.set(normalizedQuery, result);
    return result;
  } catch (err: unknown) {
    throw new Error(`Gemini Grounded Search failed: ${(err instanceof Error ? err.message : String(err))}`);
  }
}

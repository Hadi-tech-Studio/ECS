export interface Env {
  GEMINI_API_KEY?: string;
  ALLOWED_ORIGINS?: string;
  GEMINI_MODEL?: string;
}

const DEFAULT_MODEL = 'gemini-3.1-flash-lite';
const FALLBACK_MODELS = ['gemini-3.1-flash-lite', 'gemini-3.8-flash', 'gemini-flash-latest'];
const REQUEST_TIMEOUT_MS = 22000;

function getAllowedOrigin(request: Request, env: Env): string {
  const origin = request.headers.get('Origin') || '';
  const allowedList = (env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  if (origin && allowedList.includes(origin)) {
    return origin;
  }
  if (origin && /^https:\/\/[a-z0-9-]+\.workers\.dev$/i.test(origin)) {
    return origin;
  }
  return allowedList[0] || 'https://hadi-tech-studio.github.io';
}

function corsHeaders(origin: string): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Gemini-Api-Key',
    'Access-Control-Max-Age': '86400',
    'Vary': 'Origin'
  };
}

function jsonResponse(
  body: unknown,
  status: number,
  origin: string
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(origin)
    }
  });
}

function resolveApiKey(request: Request, env: Env): string {
  const serverKey = (env.GEMINI_API_KEY || '').trim();
  const clientHeader = (request.headers.get('X-Gemini-Api-Key') || '').trim();
  if (serverKey.length > 20) return serverKey;
  if (clientHeader.length > 20 && clientHeader !== 'SERVER_ENV_KEY') return clientHeader;
  return '';
}

async function callGeminiWithTimeout(
  apiKey: string,
  model: string,
  prompt: string,
  systemInstruction?: string,
  responseMimeType?: string
): Promise<{ ok: boolean; status: number; text?: string; error?: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      model
    )}:generateContent?key=${encodeURIComponent(apiKey)}`;

    const payload: Record<string, unknown> = {
      contents: [{ parts: [{ text: prompt }] }]
    };

    if (systemInstruction) {
      payload.systemInstruction = { parts: [{ text: systemInstruction }] };
    }

    const genConfig: Record<string, unknown> = {
      temperature: 0.2
    };
    if (responseMimeType) {
      genConfig.responseMimeType = responseMimeType;
    }
    if (model.includes('2.5')) {
      genConfig.thinkingConfig = { thinkingBudget: 0 };
    }
    payload.generationConfig = genConfig;

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => null);
      const errMsg =
        (errJson as { error?: { message?: string } } | null)?.error?.message ||
        `Gemini upstream HTTP ${res.status}`;
      return { ok: false, status: res.status, error: errMsg };
    }

    const data = (await res.json().catch(() => null)) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    } | null;

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text || typeof text !== 'string') {
      return { ok: false, status: 502, error: 'Empty or invalid response from Gemini model.' };
    }

    return { ok: true, status: 200, text };
  } catch (err: unknown) {
    const isAbort = err instanceof Error && err.name === 'AbortError';
    return {
      ok: false,
      status: isAbort ? 504 : 502,
      error: isAbort ? 'Upstream Gemini request timed out.' : 'Network failure contacting Gemini.'
    };
  } finally {
    clearTimeout(timer);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = getAllowedOrigin(request, env);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, '');

    if (pathname === '/api/gemini/status') {
      if (request.method !== 'GET') {
        return jsonResponse({ error: 'Method Not Allowed' }, 405, origin);
      }
      const hasServerKey = Boolean(env.GEMINI_API_KEY && env.GEMINI_API_KEY.trim().length > 20);
      return jsonResponse(
        {
          available: hasServerKey,
          hasServerKey,
          preferredModel: env.GEMINI_MODEL || DEFAULT_MODEL,
          supportedModels: FALLBACK_MODELS
        },
        200,
        origin
      );
    }

    if (pathname === '/api/gemini/generate') {
      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method Not Allowed' }, 405, origin);
      }

      const apiKey = resolveApiKey(request, env);
      if (!apiKey) {
        return jsonResponse(
          {
            success: false,
            error: 'GEMINI_API_KEY secret is not configured on the Cloudflare Worker.'
          },
          401,
          origin
        );
      }

      const body = (await request.json().catch(() => null)) as {
        prompt?: string;
        systemInstruction?: string;
        responseMimeType?: string;
        model?: string;
      } | null;

      if (!body || typeof body.prompt !== 'string' || !body.prompt.trim()) {
        return jsonResponse(
          { success: false, error: 'Missing required string parameter: prompt' },
          400,
          origin
        );
      }

      const primaryModel = env.GEMINI_MODEL || DEFAULT_MODEL;
      const requested = body.model && FALLBACK_MODELS.includes(body.model) ? body.model : primaryModel;
      const models = Array.from(new Set([requested, ...FALLBACK_MODELS]));

      let lastStatus = 502;
      let lastError = 'Gemini request failed.';
      const attempts: Array<{ model: string; status: number }> = [];

      for (const model of models) {
        const result = await callGeminiWithTimeout(
          apiKey,
          model,
          body.prompt,
          body.systemInstruction,
          body.responseMimeType
        );
        attempts.push({ model, status: result.status });
        if (result.ok && result.text) {
          return jsonResponse(
            {
              success: true,
              modelUsed: model,
              text: result.text
            },
            200,
            origin
          );
        }
        lastStatus = result.status;
        lastError = result.error || lastError;
        if (result.status === 401 || result.status === 403) {
          return jsonResponse(
            { success: false, error: 'Unauthorized or invalid GEMINI_API_KEY.' },
            401,
            origin
          );
        }
      }

      return jsonResponse({ success: false, error: lastError, attempts }, lastStatus, origin);
    }

    return jsonResponse({ error: 'Not Found' }, 404, origin);
  }
};

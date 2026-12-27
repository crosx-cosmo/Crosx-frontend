/**
 * AI X configuration contract. Credentials stay in the workspace connector;
 * non-secret preferences are scoped to the current admin session.
 */
export type AiProviderId = "gemini";

export type AiProvider = {
  id: AiProviderId;
  label: string;
  vendor: string;
  models: { id: string; label: string }[];
  defaultBaseUrl: string;
};

export const AI_PROVIDERS: AiProvider[] = [
  {
    id: "gemini",
    label: "Google Gemini",
    vendor: "Google",
    models: [
      { id: "gemini-4-argon", label: "Gemini 4 Argon" },
      { id: "gemini-2.5-pro", label: "Gemini 2.5 Pro" },
      { id: "gemini-2.5-flash", label: "Gemini 2.5 Flash" },
      { id: "gemini-2.5-flash-lite", label: "Gemini 2.5 Flash Lite" },
    ],
    defaultBaseUrl: "https://generativelanguage.googleapis.com/v1beta",
  },
];

export type AiConnectionStatus = "not_connected" | "connected" | "error";

export type AiConfig = {
  enabled: boolean;
  provider: AiProviderId;
  model: string;
  baseUrl: string;
  timeoutMs: number;
  temperature: number;
  maxOutputTokens: number;
  /** Never persisted client-side; only sent to a future server function. */
  apiKeyConfigured: boolean;
  status: AiConnectionStatus;
};

export const DEFAULT_AI_CONFIG: AiConfig = {
  enabled: false,
  provider: "gemini",
  model: "gemini-4-argon",
  baseUrl: AI_PROVIDERS[0].defaultBaseUrl,
  timeoutMs: 30000,
  temperature: 0.7,
  maxOutputTokens: 2048,
  apiKeyConfigured: false,
  status: "not_connected",
};

/** True once a backend integration exists. Flip when Gemini is wired up. */
export const AI_BACKEND_AVAILABLE = true;

// Path "/" on purpose: these functions are served outside /admin, so a narrower cookie is never sent back and saved preferences are lost on reload.
export const aiSession = (password: string) => ({ password, name: "crosx-admin-ai", maxAge: 60 * 60 * 8, cookie: { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/" } });

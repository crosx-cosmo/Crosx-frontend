import { z } from "zod";
import { AI_PROVIDERS } from "./ai-config";

/** Shared validation keeps dependency upgrades testable without invoking a server. */
export const configSchema = z.object({
  enabled: z.boolean(),
  provider: z.literal("gemini"),
  model: z.string().refine((value) => AI_PROVIDERS[0].models.some((model) => model.id === value), "Unsupported model"),
  baseUrl: z.literal("https://generativelanguage.googleapis.com/v1beta"),
  timeoutMs: z.number().int().min(1000).max(600000),
  temperature: z.number().min(0).max(2),
  maxOutputTokens: z.number().int().min(1).max(65536),
});
import { z } from "zod";

const text = z.string().trim().min(1);
const id = text.regex(/^[a-z][a-z0-9-]*$/);
const localized = z.strictObject({ en: text, hi: text });
const choice = z.strictObject({ id, label: localized });

export const moduleSchema = z.enum(["phonepe", "sbi", "blinkit", "whatsapp"]);
export const modeSchema = z.enum(["guided", "practice", "safety"]);

const stepSchema = z.strictObject({
  stepId: id,
  screen: localized,
  targetElementId: id,
  instruction: localized,
  voice: localized,
  hint: localized,
  keypad: z.enum(["150", "1234", "123456"]).optional(),
  choices: z.array(choice).min(1),
  scamAlert: z.strictObject({ warning: localized, success: localized }).optional(),
}).refine(({ choices, targetElementId }) => {
  const ids = new Set(choices.map(({ id }) => id));
  return ids.size === choices.length && ids.has(targetElementId);
}, "Use distinct choices and reference an existing target.");

export const lessonSchema = z.strictObject({
  id,
  module: moduleSchema,
  mode: modeSchema,
  title: localized,
  steps: z.array(stepSchema).min(1),
  completion: localized,
}).refine(({ steps }) => new Set(steps.map(s => s.stepId)).size === steps.length,
  "Step IDs must be unique.")
  .refine(({ mode, steps }) => mode !== "safety" || steps.some(s => s.scamAlert),
    "Include scam feedback in safety challenges.");

export const lessonFileSchema = z.tuple([lessonSchema, lessonSchema])
  .refine(([intro, challenge]) =>
    intro.module === challenge.module && intro.mode === "guided" && challenge.mode === "safety",
  "Expected a guided lesson and a safety challenge for the same module.");

export type Lesson = z.infer<typeof lessonSchema>;
export type Mode = z.infer<typeof modeSchema>;
export type Language = keyof z.infer<typeof localized>;
export type ModuleId = Lesson["module"];

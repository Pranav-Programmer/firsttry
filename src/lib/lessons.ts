import phonepe from "../data/lessons/phonepe.json";
import sbi from "../data/lessons/sbi.json";
import blinkit from "../data/lessons/blinkit.json";
import whatsapp from "../data/lessons/whatsapp.json";
import { lessonFileSchema, type ModuleId } from "./schemas/lesson";

function readLessons(module: ModuleId, data: unknown) {
  const [intro, challenge] = lessonFileSchema.parse(data);
  if (intro.module !== module) {
    throw new Error(`Expected an introduction and safety challenge for ${module}`);
  }
  return { intro, challenge };
}

export const lessons = {
  phonepe: readLessons("phonepe", phonepe),
  sbi: readLessons("sbi", sbi),
  blinkit: readLessons("blinkit", blinkit),
  whatsapp: readLessons("whatsapp", whatsapp),
};

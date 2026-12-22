import { z } from "zod";
import phonepe from "../data/lessons/phonepe.json";
import sbi from "../data/lessons/sbi.json";
import blinkit from "../data/lessons/blinkit.json";
import whatsapp from "../data/lessons/whatsapp.json";
import { lessonSchema, type ModuleId } from "./schemas/lesson";

function readLessons(module: ModuleId, data: unknown) {
  const [intro, challenge] = z.tuple([lessonSchema, lessonSchema]).parse(data);
  if (intro.module !== module || challenge.module !== module ||
      intro.mode !== "guided" || challenge.mode !== "safety") {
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

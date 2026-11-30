import type { ComponentType } from "react";
import SafeUpiLesson from "./safe-upi-7-rules";

export const lessonBodies: Record<string, ComponentType> = {
  "safe-upi-7-rules": SafeUpiLesson,
};

export function getLessonBody(slug: string): ComponentType | null {
  return lessonBodies[slug] ?? null;
}

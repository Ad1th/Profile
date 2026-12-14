import { ogCard, ogContentType, ogSize } from "@/lib/og-card";
import { profile } from "@/lib/profile";

export const runtime = "nodejs";
export const alt = "Adith Manikonda resume";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogCard({
    eyebrow: `${profile.name} / PDF`,
    title: "Resume",
    subtitle:
      "One page: internships, projects, patents and awards. Backend and systems.",
    stat: { value: String(profile.resume.pages), label: "Page, A4" },
  });
}

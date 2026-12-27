import { siteConfig } from "@/shared/config"
import experience from "@/shared/data/experience.json"

export function useAboutPage() {
  return {
    name: siteConfig.name,
    title: siteConfig.title,
    bio: siteConfig.description,
    work: experience.work,
    education: experience.education,
  }
}

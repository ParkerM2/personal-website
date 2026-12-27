export type ReleaseStatus = "upcoming" | "available"

export type DownloadPlatform = "windows" | "macos"

export interface SyrniaDownload {
  id: string
  platform: DownloadPlatform
  label: string
  arch: string
  fileName: string
  /** Null until the build is uploaded. */
  url: string | null
  sizeBytes: number | null
  sha256: string | null
  requirements: string
}

export interface SyrniaRelease {
  version: string
  channel: string
  status: ReleaseStatus
  /** ISO date (YYYY-MM-DD) once released. */
  date: string | null
  highlights: string[]
}

export interface SyrniaTextItem {
  title: string
  description: string
}

export interface SyrniaFaqItem {
  question: string
  answer: string
}

export interface SyrniaScreenshot {
  /** WebP still. */
  src: string
  /** JPEG fallback for browsers without WebP. */
  fallbackSrc: string
  alt: string
  caption: string
  width: number
  height: number
}

export interface SyrniaVideo {
  /** The full walkthrough, H.264 and VP9. */
  mp4: string
  webm: string
  /** The short muted loop shown in the hero. */
  loopMp4: string
  loopWebm: string
  /** Full-size poster (WebP), the width of the video. */
  poster: string
  /** An 800 px wide copy: the hero's default source. */
  posterSmall: string
  /** Every poster width, as a `srcset` (480, 800 and 1600 px). */
  posterSrcSet: string
  width: number
  height: number
  durationSeconds: number
  title: string
  description: string
}

export interface SyrniaClientInfo {
  name: string
  tagline: string
  description: string
  disclaimer: string
  iconUrl: string
  release: SyrniaRelease
  downloads: SyrniaDownload[]
  features: SyrniaTextItem[]
  principles: SyrniaTextItem[]
  installSteps: Record<DownloadPlatform, string[]>
  faq: SyrniaFaqItem[]
  screenshots: SyrniaScreenshot[]
  video: SyrniaVideo | null
}

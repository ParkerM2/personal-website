import { useEffect, useRef, useState } from "react"
import { useQuery } from "@tanstack/react-query"

import { syrniaClientQueryOptions } from "@/entities/syrnia-client"
import type { DownloadPlatform, SyrniaDownload } from "@/entities/syrnia-client"

const COPY_RESET_MS = 2000

function detectPlatform(): DownloadPlatform {
  if (typeof navigator === "undefined") return "windows"
  return /Mac|iPhone|iPad/i.test(navigator.userAgent) ? "macos" : "windows"
}

export function formatBytes(bytes: number | null): string | null {
  if (bytes === null) return null
  const mb = bytes / (1024 * 1024)
  return `${mb.toFixed(1)} MB`
}

export function formatReleaseDate(date: string | null): string | null {
  if (date === null) return null
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function useSyrniaPage() {
  const { data: info, isLoading } = useQuery(syrniaClientQueryOptions.info())
  const [platform] = useState<DownloadPlatform>(detectPlatform)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) clearTimeout(resetTimer.current)
    }
  }, [])

  const downloads = info?.downloads ?? []
  const platformDownloads = downloads.filter((d) => d.platform === platform)
  const primaryDownload: SyrniaDownload | null =
    platformDownloads.find((d) => d.url !== null) ??
    platformDownloads[0] ??
    downloads[0] ??
    null
  const hasAnyDownload = downloads.some((d) => d.url !== null)

  async function copyChecksum(download: SyrniaDownload) {
    if (download.sha256 === null) return
    try {
      await navigator.clipboard.writeText(download.sha256)
      setCopiedId(download.id)
      if (resetTimer.current !== null) clearTimeout(resetTimer.current)
      resetTimer.current = setTimeout(() => setCopiedId(null), COPY_RESET_MS)
    } catch {
      setCopiedId(null)
    }
  }

  return {
    info,
    isLoading,
    platform,
    primaryDownload,
    hasAnyDownload,
    copiedId,
    copyChecksum,
  }
}

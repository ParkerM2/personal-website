import { Apple, Check, Copy, Download, Monitor } from "lucide-react"

import type { SyrniaDownload } from "@/entities/syrnia-client"
import { cn } from "@/lib/utils"
import { Badge, Button } from "@/shared/ui"

import { formatBytes } from "../model/useSyrniaPage"

interface DownloadCardProps {
  download: SyrniaDownload
  isRecommended: boolean
  isCopied: boolean
  onCopyChecksum: (download: SyrniaDownload) => void
}

export function DownloadCard({
  download,
  isRecommended,
  isCopied,
  onCopyChecksum,
}: DownloadCardProps) {
  const PlatformIcon = download.platform === "macos" ? Apple : Monitor
  const size = formatBytes(download.sizeBytes)
  const isAvailable = download.url !== null

  return (
    <div
      className={cn(
        "relative flex flex-col gap-5 border-2 bg-bg-surface p-5 transition-colors",
        isRecommended ? "border-accent" : "border-border hover:border-fg-muted",
      )}
    >
      {isRecommended ? (
        <span className="absolute -top-3 left-4 bg-accent px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-[#0A0A0A]">
          Your system
        </span>
      ) : null}

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center border border-border bg-bg-elevated">
            <PlatformIcon
              className="h-5 w-5 text-fg"
              aria-hidden="true"
            />
          </span>
          <div>
            <h3 className="font-display text-lg font-bold text-fg">{download.label}</h3>
            <p className="font-mono text-xs text-fg-muted">{download.arch}</p>
          </div>
        </div>
        {isAvailable ? (
          <Badge variant="success">Available</Badge>
        ) : (
          <Badge variant="warning">Coming soon</Badge>
        )}
      </div>

      <p className="text-sm text-fg-secondary">{download.requirements}</p>

      <dl className="flex flex-col gap-2 font-mono text-xs">
        <div className="flex justify-between gap-4">
          <dt className="text-fg-muted">File</dt>
          <dd
            className="truncate text-fg-secondary"
            title={download.fileName}
          >
            {download.fileName}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-fg-muted">Size</dt>
          <dd className="text-fg-secondary">{size ?? "—"}</dd>
        </div>
        <div className="flex flex-col gap-1.5">
          <dt className="text-fg-muted">SHA-256</dt>
          <dd className="flex items-center gap-2">
            <code className="min-w-0 flex-1 truncate border border-border bg-bg px-2 py-1.5 text-[11px] text-fg-secondary">
              {download.sha256 ?? "Published with the release"}
            </code>
            {download.sha256 !== null ? (
              <button
                type="button"
                onClick={() => onCopyChecksum(download)}
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-border text-fg-secondary transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                aria-label={isCopied ? "Checksum copied" : `Copy SHA-256 for ${download.fileName}`}
              >
                {isCopied ? (
                  <Check
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                )}
              </button>
            ) : null}
          </dd>
        </div>
      </dl>

      <div className="mt-auto">
        {isAvailable && download.url !== null ? (
          <Button
            variant={isRecommended ? "primary" : "secondary"}
            className="w-full gap-2"
            asChild
          >
            <a
              href={download.url}
              download
            >
              <Download
                className="h-4 w-4"
                aria-hidden="true"
              />
              Download
            </a>
          </Button>
        ) : (
          <Button
            variant="secondary"
            className="w-full"
            disabled
          >
            Not yet available
          </Button>
        )}
      </div>
    </div>
  )
}

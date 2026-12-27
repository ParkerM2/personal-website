import type { DownloadPlatform } from "@/entities/syrnia-client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui"

interface InstallGuideProps {
  steps: Record<DownloadPlatform, string[]>
  defaultPlatform: DownloadPlatform
}

const PLATFORM_LABELS: Record<DownloadPlatform, string> = {
  windows: "Windows",
  macos: "macOS",
}

const VERIFY_COMMANDS: Record<DownloadPlatform, string> = {
  windows: "Get-FileHash -Algorithm SHA256 .\\SyrniaClient-Setup-*.exe",
  macos: 'shasum -a 256 ~/Downloads/"Syrnia Client-"*.dmg',
}

export function InstallGuide({ steps, defaultPlatform }: InstallGuideProps) {
  const platforms = Object.keys(steps) as DownloadPlatform[]

  return (
    <Tabs defaultValue={defaultPlatform}>
      <TabsList>
        {platforms.map((p) => (
          <TabsTrigger
            key={p}
            value={p}
          >
            {PLATFORM_LABELS[p]}
          </TabsTrigger>
        ))}
      </TabsList>

      {platforms.map((p) => (
        <TabsContent
          key={p}
          value={p}
          className="mt-6"
        >
          <ol className="flex flex-col gap-4">
            {steps[p].map((step, i) => (
              <li
                key={step}
                className="flex gap-4"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-accent font-mono text-xs font-bold text-[#0A0A0A]">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <p className="pt-0.5 text-fg-secondary leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>

          <div className="mt-6 border border-border bg-bg-surface p-4">
            <p className="font-mono text-xs uppercase tracking-widest text-fg-muted">
              Verify the checksum
            </p>
            <code className="mt-2 block break-all font-mono text-sm text-accent">
              {VERIFY_COMMANDS[p]}
            </code>
            <p className="mt-2 text-xs text-fg-muted">
              The value it prints should match the SHA-256 on the download card.
            </p>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}

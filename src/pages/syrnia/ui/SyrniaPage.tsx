import { Link } from "@tanstack/react-router"
import { ArrowDown, Download, Lock, MessageSquare, ShieldCheck } from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Container,
  SectionLabel,
  Skeleton,
} from "@/shared/ui"

import { formatReleaseDate, useSyrniaPage } from "../model/useSyrniaPage"
import { AppWindowMock } from "./AppWindowMock"
import { DemoVideo } from "./DemoVideo"
import { DownloadCard } from "./DownloadCard"
import { HeroLoop } from "./HeroLoop"
import { InstallGuide } from "./InstallGuide"

const PRINCIPLE_ICONS = [ShieldCheck, Lock, MessageSquare]

export function SyrniaPage() {
  const { info, isLoading, platform, primaryDownload, hasAnyDownload, copiedId, copyChecksum } =
    useSyrniaPage()

  if (isLoading || info === undefined) {
    return (
      <Container
        size="lg"
        className="py-16"
      >
        <Skeleton className="h-12 w-2/3" />
        <Skeleton className="mt-4 h-6 w-1/2" />
        <Skeleton className="mt-10 h-72 w-full" />
      </Container>
    )
  }

  const { release } = info
  const releaseDate = formatReleaseDate(release.date)

  return (
    <div className="relative overflow-x-hidden">
      {/* ── Hero ── */}
      <section className="border-b border-border">
        <Container
          size="lg"
          className="grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{release.channel}</Badge>
              <Badge variant="muted">v{release.version}</Badge>
              {releaseDate !== null ? <Badge variant="muted">{releaseDate}</Badge> : null}
            </div>

            <div className="flex items-center gap-4">
              <img
                src={info.iconUrl}
                alt=""
                className="h-14 w-14 border-2 border-border bg-bg-elevated p-1.5"
              />
              <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-fg sm:text-5xl">
                {info.name}
              </h1>
            </div>

            <p className="max-w-xl text-lg leading-relaxed text-fg-secondary">{info.tagline}</p>

            <div className="flex flex-wrap gap-4">
              {primaryDownload !== null && primaryDownload.url !== null ? (
                <Button
                  size="lg"
                  className="gap-2"
                  asChild
                >
                  <a
                    href={primaryDownload.url}
                    download
                  >
                    <Download
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                    Download for {primaryDownload.label}
                  </a>
                </Button>
              ) : (
                <Button
                  size="lg"
                  className="gap-2"
                  asChild
                >
                  <a href="#downloads">
                    <ArrowDown
                      className="h-5 w-5"
                      aria-hidden="true"
                    />
                    Tester builds
                  </a>
                </Button>
              )}
              <Button
                variant="secondary"
                size="lg"
                asChild
              >
                <a href="#features">What it tracks</a>
              </Button>
            </div>

            <p className="font-mono text-xs text-fg-muted">{info.disclaimer}</p>
          </div>

          {info.video !== null ? (
            <HeroLoop
              video={info.video}
              className="w-[calc(100%-0.75rem)] max-w-2xl justify-self-center lg:justify-self-end lg:mr-3"
            />
          ) : (
            <AppWindowMock
              iconUrl={info.iconUrl}
              name={info.name}
              className="w-[calc(100%-0.75rem)] max-w-xl justify-self-center lg:justify-self-end lg:mr-3"
            />
          )}
        </Container>
      </section>

      <Container
        size="lg"
        className="flex flex-col gap-24 py-20"
      >
        {/* ── About ── */}
        <section className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <SectionLabel
            label="ABOUT"
            title="Like RuneLite, but for Syrnia"
          />
          <p className="text-lg leading-relaxed text-fg-secondary lg:pt-8">{info.description}</p>
        </section>

        {/* ── Principles ── */}
        <section className="grid gap-4 md:grid-cols-3">
          {info.principles.map((item, i) => {
            const Icon = PRINCIPLE_ICONS[i] ?? ShieldCheck
            return (
              <div
                key={item.title}
                className="flex flex-col gap-3 border-2 border-border bg-bg-surface p-6"
              >
                <Icon
                  className="h-6 w-6 text-accent"
                  aria-hidden="true"
                />
                <h3 className="font-display text-lg font-bold text-fg">{item.title}</h3>
                <p className="text-sm leading-relaxed text-fg-secondary">{item.description}</p>
              </div>
            )
          })}
        </section>

        {/* ── Features ── */}
        <section
          id="features"
          className="scroll-mt-24"
        >
          <SectionLabel
            label="FEATURES"
            title="What it tracks"
          />
          <div className="mt-8 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {info.features.map((feature, i) => (
              <div
                key={feature.title}
                className="group flex flex-col gap-2 bg-bg p-6 transition-colors hover:bg-bg-surface"
              >
                <span className="font-mono text-xs text-fg-muted group-hover:text-accent">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <h3 className="font-display font-bold text-fg">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-fg-secondary">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Demo ── */}
        {info.video !== null ? (
          <section
            id="demo"
            className="scroll-mt-24"
          >
            <SectionLabel
              label="DEMO"
              title="See it running"
            />
            <DemoVideo
              video={info.video}
              className="mt-8"
            />
          </section>
        ) : null}

        {/* ── Screenshots ── */}
        {info.screenshots.length > 0 ? (
          <section>
            <SectionLabel
              label="SCREENSHOTS"
              title="In action"
            />
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {info.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="flex flex-col gap-2"
                >
                  <picture>
                    <source
                      srcSet={shot.src}
                      type="image/webp"
                    />
                    <img
                      src={shot.fallbackSrc}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                      className="block aspect-video h-auto w-full border-2 border-border object-cover"
                    />
                  </picture>
                  <figcaption className="text-sm text-fg-secondary">{shot.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {/* ── Downloads ── */}
        <section
          id="downloads"
          className="scroll-mt-24"
        >
          <SectionLabel
            label="DOWNLOAD"
            title={`${release.channel} — v${release.version}`}
          />
          {hasAnyDownload ? null : (
            <div className="mt-8 border-l-4 border-warning bg-warning/5 px-5 py-4">
              <p className="font-semibold text-fg">The first tester build is on its way.</p>
              <p className="mt-1 text-sm text-fg-secondary">
                Installers go up here once they have been built and tested by hand on a clean
                machine. Want to be told when it's ready?{" "}
                <Link
                  to="/contact"
                  className="text-accent hover:underline"
                >
                  Get in touch
                </Link>
                .
              </p>
            </div>
          )}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {info.downloads.map((download) => (
              <DownloadCard
                key={download.id}
                download={download}
                isRecommended={download.id === primaryDownload?.id}
                isCopied={copiedId === download.id}
                onCopyChecksum={(d) => {
                  void copyChecksum(d)
                }}
              />
            ))}
          </div>
        </section>

        {/* ── What's new + Install ── */}
        <section className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionLabel
              label="CHANGELOG"
              title={`What's in v${release.version}`}
            />
            <ul className="mt-8 flex flex-col gap-4">
              {release.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-fg-secondary"
                >
                  <span className="mt-2 h-2 w-2 shrink-0 bg-accent" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionLabel
              label="INSTALL"
              title="Getting set up"
            />
            <div className="mt-8">
              <InstallGuide
                steps={info.installSteps}
                defaultPlatform={platform}
              />
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <SectionLabel
            label="FAQ"
            title="Tester questions"
          />
          <Accordion
            type="single"
            collapsible
            className="w-full lg:pt-6"
          >
            {info.faq.map((item) => (
              <AccordionItem
                key={item.question}
                value={item.question}
              >
                <AccordionTrigger className="text-left text-base">{item.question}</AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* ── Feedback CTA ── */}
        <section className="relative isolate">
          <div className="absolute inset-0 -z-10 translate-x-2 translate-y-2 bg-accent" />
          <div className="flex flex-col items-start justify-between gap-6 border-2 border-fg bg-bg-surface p-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-bold text-fg">
                Found a bug? Have an idea?
              </h2>
              <p className="mt-2 text-fg-secondary">
                Tester feedback shapes what gets built next. Include the diagnostics from Settings →
                About so it can be reproduced.
              </p>
            </div>
            <Button
              size="lg"
              className="shrink-0 whitespace-nowrap"
              asChild
            >
              <Link to="/contact">Send feedback</Link>
            </Button>
          </div>
        </section>
      </Container>
    </div>
  )
}

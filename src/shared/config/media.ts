/** Filled in by the build, from `scripts/media-versions.ts`. */
declare const __MEDIA_VERSIONS__: Record<string, string>

const versions = __MEDIA_VERSIONS__

/**
 * The address of a picture or video in `public`, with a version that changes when the file does.
 * Cloudflare and browsers keep these for a day, so a retaken picture needs a new address.
 */
export function mediaUrl(address: string): string {
  const version = versions[address]
  return version === undefined ? address : `${address}?v=${version}`
}

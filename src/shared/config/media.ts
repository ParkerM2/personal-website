/** Filled in by the build, from `scripts/media-versions.ts`. */
declare const __MEDIA_VERSIONS__: Record<string, string>

/** Adds the file's version, if it has one, to its address. */
export function withVersion(versions: Record<string, string>, address: string): string {
  const version = versions[address]
  return version === undefined ? address : `${address}?v=${version}`
}

/**
 * The address of a picture or video in `public`, with a version that changes when the file does.
 * Cloudflare and browsers keep these for a day, so a retaken picture needs a new address.
 */
export const mediaUrl = (address: string) => withVersion(__MEDIA_VERSIONS__, address)

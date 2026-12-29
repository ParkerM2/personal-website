/**
 * A picture or a video. Its files are `<folder>/<id>.webp` and a small `<id>-s.webp`; a video adds
 * `<id>.mp4`, and its `.webp` is the poster.
 */
export interface Media {
  id: string
  /** "image" or "video". A string, because that is what a JSON import gives. */
  kind: string
  label: string
  alt: string
  width: number
  height: number
}

export interface Feature {
  /** Also the page's `#hash` for it. */
  id: string
  title: string
  text: string
  more?: string
  points?: string[]
  use?: string
  note?: string
  media?: Media[]
}

import { useState } from "react"

import { Thumb } from "@/shared/ui/Thumb"

interface Shot {
  id: string
  label: string
  alt: string
}

const WIDTH = 1920
const HEIGHT = 1290

/** Screens of the app: one large, and a small one of each to switch to. */
export function Shots({ shots }: { shots: Shot[] }) {
  const [shotId, setShotId] = useState(shots[0].id)
  const shot = shots.find((item) => item.id === shotId) ?? shots[0]
  const src = `/tether/${shot.id}.webp`

  return (
    <>
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        title="Open full size"
        className="block"
      >
        <img
          src={src}
          alt={shot.alt}
          width={WIDTH}
          height={HEIGHT}
          loading="lazy"
          className="h-auto w-full border-[3px] border-fg"
        />
      </a>
      <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-x-3 gap-y-4">
        {shots.map((item) => (
          <Thumb
            key={item.id}
            src={`/tether/${item.id}-s.webp`}
            label={item.label}
            width={WIDTH}
            height={HEIGHT}
            isCurrent={item === shot}
            onPick={() => {
              setShotId(item.id)
            }}
          />
        ))}
      </ul>
    </>
  )
}

export interface Box {
  left: number
  top: number
  width: number
  height: number
}

const GAP = 14

/**
 * Where the tooltip goes: beside, under or over its target where it fits, else inside the target's
 * bottom right corner. Always whole on the screen.
 */
export function placeCallout(
  target: Box,
  size: { width: number; height: number },
  view: { width: number; height: number },
): { left: number; top: number } {
  const right = target.left + target.width
  const bottom = target.top + target.height
  const keep = (value: number, length: number, limit: number) =>
    Math.max(GAP, Math.min(value, limit - length - GAP))
  const top = keep(target.top, size.height, view.height)
  const left = keep(target.left, size.width, view.width)
  const fits = {
    left: target.left - size.width - 2 * GAP >= 0,
    right: right + size.width + 2 * GAP <= view.width,
    above: target.top - size.height - 2 * GAP >= 0,
    below: bottom + size.height + 2 * GAP <= view.height,
  }
  if (fits.left) return { left: target.left - size.width - GAP, top }
  if (fits.right) return { left: right + GAP, top }
  if (fits.above) return { left, top: target.top - size.height - GAP }
  if (fits.below) return { left, top: bottom + GAP }
  return {
    left: keep(right - size.width - GAP, size.width, view.width),
    top: keep(bottom - size.height - GAP, size.height, view.height),
  }
}

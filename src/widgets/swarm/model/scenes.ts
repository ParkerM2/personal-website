/** A scene's edges, measured from the top of the screen. */
export interface SceneBox {
  top: number
  bottom: number
}

/**
 * The scene the visitor is reading: the last one whose top has passed the line, a share of the
 * screen's height. Before the first one, it is the first.
 */
export function activeScene(boxes: SceneBox[], screenHeight: number, line: number): number {
  let active = 0
  boxes.forEach((box, i) => {
    if (box.top <= screenHeight * line) active = i
  })
  return active
}

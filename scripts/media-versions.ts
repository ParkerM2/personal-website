import { createHash } from "node:crypto"
import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"

const FOLDERS = ["brain", "syrnia", "tether"]
const publicDir = path.join(import.meta.dirname, "..", "public")

/** A short hash of each picture and video in `public`, by its address: `{ "/tether/home.webp": "1a2b3c4d" }`. */
export function mediaVersions(): Record<string, string> {
  return Object.fromEntries(
    FOLDERS.flatMap((folder) =>
      readdirSync(path.join(publicDir, folder), { recursive: true, encoding: "utf8" })
        .filter((file) => /\.(webp|mp4|png)$/.test(file))
        .map((file) => [
          `/${folder}/${file.replaceAll("\\", "/")}`,
          createHash("sha256")
            .update(readFileSync(path.join(publicDir, folder, file)))
            .digest("hex")
            .slice(0, 8),
        ]),
    ),
  )
}

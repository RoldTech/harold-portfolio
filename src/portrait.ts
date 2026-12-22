/**
 * Head-tracking portrait variants.
 *
 * Drop your edited photos into src/assets/portrait/ and name them by where the face looks:
 *
 *   center   right   left   up   down   up-right   up-left   down-right   down-left
 *
 * (.png, .jpg, .jpeg, .webp or .avif; any extra images are ignored.) You do not need all nine:
 * a missing direction falls back to a neighbouring one, then to "center".
 */
export const DIRECTIONS = ['right', 'down-right', 'down', 'down-left', 'left', 'up-left', 'up', 'up-right'] as const
export type Direction = (typeof DIRECTIONS)[number]
export type VariantName = Direction | 'center'

const files = import.meta.glob('./assets/portrait/*.{png,jpg,jpeg,webp,avif}', { eager: true, import: 'default' }) as Record<string, string>

const ALIASES: Record<string, VariantName> = {
  center: 'center', centre: 'center', front: 'center', straight: 'center', middle: 'center',
  right: 'right', left: 'left', up: 'up', top: 'up', down: 'down', bottom: 'down',
  'up-right': 'up-right', 'right-up': 'up-right', 'top-right': 'up-right',
  'up-left': 'up-left', 'left-up': 'up-left', 'top-left': 'up-left',
  'down-right': 'down-right', 'right-down': 'down-right', 'bottom-right': 'down-right',
  'down-left': 'down-left', 'left-down': 'down-left', 'bottom-left': 'down-left',
}

export const variants: Partial<Record<VariantName, string>> = {}
for (const [path, url] of Object.entries(files)) {
  const base = path.split('/').pop()!.replace(/\.[^.]+$/, '').toLowerCase().replace(/[_\s]+/g, '-')
  const name = ALIASES[base]
  if (name && !variants[name]) variants[name] = url
}

export const hasPortrait = Object.keys(variants).length > 0

/** Which image to show for a direction, falling back to neighbours and then to the centre. */
export function resolve(dir: VariantName | null): VariantName {
  const base: VariantName = variants.center ? 'center' : ((Object.keys(variants)[0] as VariantName) ?? 'center')
  if (!dir || dir === 'center') return base
  if (variants[dir]) return dir
  const i = DIRECTIONS.indexOf(dir)
  for (const step of [1, -1]) {
    const n = DIRECTIONS[(i + step + 8) % 8]
    if (i % 2 === 1 && variants[n]) return n // diagonal -> adjacent cardinal
  }
  return base
}

import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

function collectSourceFiles(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      collectSourceFiles(full, out)
      continue
    }
    if ((entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) && !entry.name.includes('.test.')) {
      out.push(full)
    }
  }
  return out
}

function getLoadedIcons(): Set<string> {
  const layout = readFileSync(join(process.cwd(), 'app', 'layout.tsx'), 'utf8')
  const match = layout.match(/icon_names=([^&"]+)/)
  return new Set(match?.[1]?.split(',') ?? [])
}

function extractUsedIcons(source: string): string[] {
  const found: string[] = []
  for (const m of source.matchAll(/material-symbols-outlined[^>]*>\s*([a-z0-9_]+)\s*</g)) {
    if (m[1]) found.push(m[1])
  }
  for (const m of source.matchAll(/<Icon\s+name="([a-z0-9_]+)"/g)) {
    if (m[1]) found.push(m[1])
  }
  for (const m of source.matchAll(/\bicon(?:Name)?\s*[:=]\s*['"]([a-z0-9_]+)['"]/g)) {
    if (m[1]) found.push(m[1])
  }
  return found
}

describe('material symbols subset guard', () => {
  it('loads every icon name used across app and src in layout.tsx', () => {
    const loaded = getLoadedIcons()
    const files = [
      ...collectSourceFiles(join(process.cwd(), 'app')),
      ...collectSourceFiles(join(process.cwd(), 'src')),
    ]
    const missing = files.flatMap((file) =>
      extractUsedIcons(readFileSync(file, 'utf8')).filter((icon) => !loaded.has(icon))
    )
    expect(loaded.size).toBeGreaterThan(0)
    expect(missing).toEqual([])
  })
})

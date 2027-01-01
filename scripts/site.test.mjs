// Checks the built site, so run `npm run build` first.
import assert from 'node:assert/strict'
import { existsSync, globSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

const pages = globSync('dist/**/*.html')

test('every page has a title, a description, a canonical link and one h1', () => {
  assert.ok(pages.length > 0, 'dist has no pages')
  for (const page of pages) {
    const html = readFileSync(page, 'utf8')
    for (const pattern of [
      /<title>[^<]+<\/title>/,
      /<meta name="description" content="[^"]+"/,
      /<link rel="canonical" href="https:\/\/[^"]+"/,
    ]) {
      assert.match(html, pattern, page)
    }
    assert.equal(html.match(/<h1[ >]/g)?.length, 1, page)
  }
})

test('every internal link has a target', () => {
  for (const page of pages) {
    for (const [, path] of readFileSync(page, 'utf8').matchAll(/href="(\/[^"#?]*)/g)) {
      const file = path.endsWith('/') ? `dist${path}index.html` : `dist${path}`
      assert.ok(existsSync(file), `${page} links to ${path}`)
    }
  }
})

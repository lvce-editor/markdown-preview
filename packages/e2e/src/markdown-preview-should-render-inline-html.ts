import type { Test } from '@lvce-editor/test-with-playwright'

import { expectMarkdownPreview } from './_markdown-preview.ts'

export const name = 'markdown-preview-should-render-inline-html'

export const test: Test = async ({ Command, expect, FileSystem, Locator }) => {
  await expectMarkdownPreview(
    { Command, expect, FileSystem, Locator },
    '<section><span data-kind="custom">custom html</span></section>',
  )
}

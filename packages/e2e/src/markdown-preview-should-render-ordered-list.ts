import type { Test } from '@lvce-editor/test-with-playwright'

import { expectMarkdownPreview } from './_markdown-preview.ts'

export const name = 'markdown-preview-should-render-ordered-list'

export const test: Test = async ({ Command, expect, FileSystem, Locator }) => {
  await expectMarkdownPreview({ Command, expect, FileSystem, Locator }, '1. first\n2. second\n3. third')
}

import type { Test } from '@lvce-editor/test-with-playwright'

import { expectMarkdownPreview } from './_markdown-preview.ts'

export const name = 'markdown-preview-should-preserve-escaped-markdown'

export const test: Test = async ({ Command, expect, FileSystem, Locator }) => {
  await expectMarkdownPreview({ Command, expect, FileSystem, Locator }, '\\*literal asterisks\\* and \\# literal hash')
}

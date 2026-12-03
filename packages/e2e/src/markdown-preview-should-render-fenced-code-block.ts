import type { Test } from '@lvce-editor/test-with-playwright'

import { expectMarkdownPreview } from './_markdown-preview.ts'

export const name = 'markdown-preview-should-render-fenced-code-block'

export const test: Test = async ({ Command, expect, FileSystem, Locator }) => {
  const markdown = ['```javascript', 'const answer = 42', '```'].join('\n')
  await expectMarkdownPreview({ Command, expect, FileSystem, Locator }, markdown)
}

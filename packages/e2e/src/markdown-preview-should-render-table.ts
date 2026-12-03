import type { Test } from '@lvce-editor/test-with-playwright'

import { expectMarkdownPreview } from './_markdown-preview.ts'

export const name = 'markdown-preview-should-render-table'

export const test: Test = async ({ Command, expect, FileSystem, Locator }) => {
  const markdown = '| Name | Value |\n| --- | --- |\n| alpha | 1 |\n| beta | 2 |'
  await expectMarkdownPreview({ Command, expect, FileSystem, Locator }, markdown)
}

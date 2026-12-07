import type { RegisteredHighlighter, Theme } from '@pierre/highlights/core'
import { createHighlighter } from '@pierre/highlights/core'
import rust from '@pierre/highlights/langs/rust'
import shellscript from '@pierre/highlights/langs/shellscript'
import tsx from '@pierre/highlights/langs/tsx'
import githubDark from '@pierre/highlights/themes/github-dark'

export const HIGHLIGHT_THEME = 'github-dark'

const commentStyle = { color: '#8b949e' }
const theme: Theme = {
  ...githubDark,
  style: {
    ...githubDark.style,
    syntax: {
      ...githubDark.style.syntax,
      'comment': commentStyle,
      'comment.doc': commentStyle,
      'comment.documentation': commentStyle,
    },
  },
}

let highlighter: Promise<RegisteredHighlighter> | null = null

export async function getHighlighter(): Promise<RegisteredHighlighter> {
  highlighter ??= createHighlighter({ themes: [theme], langs: [rust, shellscript, tsx] })
  return highlighter
}

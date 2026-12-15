/**
 * Shared look of every highlighted code block (landing CodeBlock, docs Snippet,
 * Markdown fences). Shiki renders with `defaultColor: false`, so colours come
 * from the --shiki-light / --shiki-dark variables; the backgrounds are the
 * GitHub Light and Catppuccin Frappé bases.
 */
export const codeBlockClasses = {
  frame: 'overflow-hidden border border-border bg-card',
  header: 'border-b border-border bg-card px-3 py-1.5 font-mono text-[11px] text-muted-foreground',
  body: 'overflow-x-auto text-[13px] leading-relaxed [&_pre]:m-0 [&_pre]:min-w-fit [&_pre]:bg-[#F6F8FA]! [&_pre]:font-mono [&_pre]:text-(--shiki-light) dark:[&_pre]:bg-[#303446]! dark:[&_pre]:text-(--shiki-dark) [&_span]:text-(--shiki-light) dark:[&_span]:text-(--shiki-dark)',
} as const

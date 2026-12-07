import ReactMarkdown, { type Components } from 'react-markdown'

/**
 * Renders post markdown safely: react-markdown never emits raw HTML (it is shown as text) and its default
 * URL transform drops `javascript:` and similar schemes. Headings are shifted so the page keeps one h1.
 */
const components: Components = {
  h1: ({ children }) => <h2 className="mt-10 text-2xl font-extrabold">{children}</h2>,
  h2: ({ children }) => <h2 className="mt-10 text-2xl font-extrabold">{children}</h2>,
  h3: ({ children }) => <h3 className="mt-8 text-xl font-bold">{children}</h3>,
  p: ({ children }) => <p className="mt-4 text-lg leading-relaxed">{children}</p>,
  ul: ({ children }) => <ul className="mt-4 list-disc space-y-2 pl-6 text-lg">{children}</ul>,
  ol: ({ children }) => <ol className="mt-4 list-decimal space-y-2 pl-6 text-lg">{children}</ol>,
  a: ({ href, children }) => {
    const external = /^https?:/i.test(href ?? '')
    return (
      <a href={href} className="text-link underline" {...(external ? { rel: 'noopener noreferrer', target: '_blank' } : {})}>
        {children}
      </a>
    )
  },
}

export function Markdown({ children }: { children: string }) {
  return <ReactMarkdown components={components}>{children}</ReactMarkdown>
}

import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface IArticleContent {
  content: string;
  headingMap: any;
}

const ArticleContent = ({ content, headingMap }: IArticleContent) => {
  return (
    <Markdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ node, ...props }) => {
          const text = props.children?.toString() || "";
          return (
            <h1
              {...props}
              id={text ? headingMap[text] : undefined}
              className="mt-10 mb-4 scroll-mt-28 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-3xl"
            >
              {props.children}
            </h1>
          );
        },
        h2: ({ node, ...props }) => {
          const text = props.children?.toString() || "";
          return (
            <h2
              {...props}
              id={text ? headingMap[text] : undefined}
              className="mt-9 mb-3 scroll-mt-28 font-display text-xl font-semibold tracking-[-0.025em] text-[var(--text-primary)] sm:text-2xl"
            >
              {props.children}
            </h2>
          );
        },
        h3: ({ node, ...props }) => {
          const text = props.children?.toString() || "";
          return (
            <h3
              {...props}
              id={text ? headingMap[text] : undefined}
              className="mt-7 mb-2 scroll-mt-28 font-display text-lg font-semibold text-[var(--text-primary)] sm:text-xl"
            >
              {props.children}
            </h3>
          );
        },
        p: ({ node, ...props }) => (
          <p
            {...props}
            className="my-4 text-[15.5px] leading-[1.75] text-[var(--text-secondary)] sm:text-[16.5px]"
          >
            {props.children}
          </p>
        ),
        a: ({ node, ...props }) => (
          <a
            {...props}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--accent-amber)] underline decoration-[var(--accent-amber)]/45 underline-offset-4 transition-colors hover:decoration-[var(--accent-amber)]"
          >
            {props.children}
          </a>
        ),
        blockquote: ({ node, ...props }) => (
          <blockquote
            {...props}
            className="my-6 rounded-r-2xl border-l-4 border-[var(--accent-amber)] bg-[var(--bg-surface)] py-3 pr-4 pl-5 italic text-[var(--text-secondary)]"
          >
            {props.children}
          </blockquote>
        ),
        ul: ({ node, ...props }) => (
          <ul
            {...props}
            className="my-4 list-outside list-disc space-y-2 pl-6 text-[15.5px] text-[var(--text-secondary)]"
          >
            {props.children}
          </ul>
        ),
        ol: ({ node, ...props }) => (
          <ol
            {...props}
            className="my-4 list-outside list-decimal space-y-2 pl-6 text-[15.5px] text-[var(--text-secondary)]"
          >
            {props.children}
          </ol>
        ),
        pre: ({ node, ...props }) => (
          <pre
            {...props}
            className="my-6 overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-viewport)] p-4 font-mono text-xs text-[var(--text-primary)] sm:text-sm"
          >
            {props.children}
          </pre>
        ),
        code: ({ node, className, ...props }: any) => {
          const isInline = !className;
          if (isInline) {
            return (
              <code
                {...props}
                className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-1.5 py-0.5 font-mono text-[13px] text-[var(--accent-amber)]"
              >
                {props.children}
              </code>
            );
          }
          return (
            <code className={className} {...props}>
              {props.children}
            </code>
          );
        },
        table: ({ node, ...props }) => (
          <div className="my-6 overflow-x-auto rounded-2xl border border-[var(--border-subtle)]">
            <table
              {...props}
              className="w-full border-collapse text-left text-xs sm:text-sm"
            >
              {props.children}
            </table>
          </div>
        ),
        th: ({ node, ...props }) => (
          <th
            {...props}
            className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-2)] px-4 py-3 font-mono text-xs font-semibold text-[var(--text-primary)]"
          >
            {props.children}
          </th>
        ),
        td: ({ node, ...props }) => (
          <td
            {...props}
            className="border-b border-[var(--border-subtle)]/60 px-4 py-2.5 text-[var(--text-secondary)]"
          >
            {props.children}
          </td>
        ),
      }}
    >
      {content}
    </Markdown>
  );
};

export default ArticleContent;

"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import CodeBlock from "./CodeBlock";

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeHighlight]}
      components={{
        code({ className, children, ...props }) {
          const isInline = !className;
          if (isInline) {
            return (
              <code
                className="rounded bg-zinc-100 px-1.5 py-0.5 text-sm font-mono text-pink-600 dark:bg-zinc-800 dark:text-pink-400"
                {...props}
              >
                {children}
              </code>
            );
          }
          return (
            <CodeBlock className={className}>
              {children}
            </CodeBlock>
          );
        },
        pre({ children }) {
          return <>{children}</>;
        },
        table({ children }) {
          return (
            <div className="my-3 overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                {children}
              </table>
            </div>
          );
        },
        th({ children }) {
          return (
            <th className="border border-zinc-300 bg-zinc-100 px-3 py-2 text-left font-semibold dark:border-zinc-600 dark:bg-zinc-800">
              {children}
            </th>
          );
        },
        td({ children }) {
          return (
            <td className="border border-zinc-300 px-3 py-2 dark:border-zinc-600">
              {children}
            </td>
          );
        },
        blockquote({ children }) {
          return (
            <blockquote className="my-3 border-l-4 border-zinc-300 pl-4 italic text-zinc-600 dark:border-zinc-600 dark:text-zinc-400">
              {children}
            </blockquote>
          );
        },
        a({ href, children }) {
          return (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-pink-600 underline hover:text-pink-800 dark:text-pink-400"
            >
              {children}
            </a>
          );
        },
        ul({ children }) {
          return <ul className="my-2 ml-6 list-disc space-y-1">{children}</ul>;
        },
        ol({ children }) {
          return <ol className="my-2 ml-6 list-decimal space-y-1">{children}</ol>;
        },
        p({ children }) {
          return <p className="my-2 leading-7">{children}</p>;
        },
        h1({ children }) {
          return <h1 className="mb-3 mt-6 text-2xl font-bold">{children}</h1>;
        },
        h2({ children }) {
          return <h2 className="mb-2 mt-5 text-xl font-bold">{children}</h2>;
        },
        h3({ children }) {
          return <h3 className="mb-2 mt-4 text-lg font-semibold">{children}</h3>;
        },
        strong({ children }) {
          return <strong className="font-semibold">{children}</strong>;
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArticleType } from "@/types";

import { getHeadings, getSingleArticlePage } from "@/lib/NotionService";
import { ImageWithBlur } from "@/components/ImageComponent";
import { BlurImageDataType, getBlurDataImage } from "@/app/actions";
import { formatSlug } from "@/lib/utils";

import ArticleContent from "@/components/ArticleContent";
import ArticleSide from "@/components/ArticleSide";
import Link from "next/link";
import { ArrowLeft, Calendar } from "lucide-react";

export const revalidate = 300;

const ArticlePage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;
  const { article, markdown } = await getSingleArticlePage(slug);
  if (!article) return notFound();

  const blurImageData = (await getBlurDataImage(
    article.cover
  )) as BlurImageDataType;
  const headings = await getHeadings(article.id);
  const headingMap = (headings || []).reduce<Record<string, string>>(
    (acc, heading: any) => {
      if (heading?.text) {
        acc[heading.text] = `h-${formatSlug(heading.text)}`;
      }
      return acc;
    },
    {}
  );

  return (
    <main id="main" className="editorial-wrap py-8 sm:py-12">
      {/* Breadcrumb Back Link */}
      <div className="mb-8 flex items-center gap-2 font-mono text-[12.5px] text-[var(--text-muted)]">
        <Link
          href="/articles"
          className="group inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent-amber)]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>All Articles</span>
        </Link>
        <span>/</span>
        <span className="max-w-[220px] truncate text-[var(--text-secondary)] sm:max-w-sm">
          {article.title}
        </span>
      </div>

      {/* Article Header */}
      <header className="mb-8 space-y-6">
        {article.tags && article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag.id}
                className="rounded-full border border-[var(--accent-amber)]/30 bg-[var(--accent-amber)]/10 px-3 py-1 font-mono text-[11.5px] font-medium text-[var(--accent-amber)]"
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}

        <h1 className="max-w-4xl font-display text-[clamp(32px,4.5vw,58px)] font-semibold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-subtle)] py-4 text-xs text-[var(--text-muted)]">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-[var(--accent-amber)] font-display text-xs font-bold text-[var(--accent-amber-ink)]">
              AR
            </div>
            <div>
              <span className="block text-sm font-semibold text-[var(--text-primary)]">
                {article.author?.name || "Achmad Raihan"}
              </span>
              <span className="font-mono text-[11.5px] text-[var(--text-muted)]">
                ML &amp; Software Engineering · UINSA
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-[12.5px] text-[var(--text-secondary)]">
            <Calendar className="h-4 w-4 text-[var(--accent-amber)]" />
            <time>{article.createdAt}</time>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      {article.cover && (
        <figure className="relative mb-12 aspect-[21/9] w-full overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--bg-viewport)] shadow-xl sm:aspect-[2/1]">
          <ImageWithBlur
            blurImageData={blurImageData}
            alt={article.title}
            fill={true}
            className="object-cover"
            sizes="(max-width: 1200px) 100vw, 1200px"
          />
        </figure>
      )}

      {/* Content Layout with Sticky Sidebar */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
        <div className="w-full max-w-none lg:col-span-8">
          {markdown.parent ? (
            <div className="leading-relaxed">
              <ArticleContent
                content={markdown.parent}
                headingMap={headingMap}
              />
            </div>
          ) : (
            <p className="py-8 italic text-[var(--text-muted)]">Article is Empty</p>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-8">
            <Link
              href="/articles"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to all articles</span>
            </Link>

            <Link
              href="/"
              className="font-mono text-xs font-semibold text-[var(--accent-amber)] hover:underline"
            >
              Back to Portfolio →
            </Link>
          </div>
        </div>

        <div className="hidden lg:col-span-4 lg:block">
          <ArticleSide title={article.title} headings={headings || []} />
        </div>
      </div>
    </main>
  );
};

const extractArticleDescription = (
  markdownText?: string,
  title?: string
): string => {
  if (!markdownText) {
    return title
      ? `Read ${title} by Achmad Raihan. Technical insights, machine learning architectures, and software engineering.`
      : "Technical article and research by Achmad Raihan.";
  }

  const clean = markdownText
    .replace(/!\[.*?\]\(.*?\)/g, "")
    .replace(/\[([^\]]+)\]\(.*?\)/g, "$1")
    .replace(/#{1,6}\s+/g, "")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/`{1,3}[\s\S]*?`{1,3}/g, "")
    .replace(/>\s+/g, "")
    .replace(/[-*+]\s+/g, "")
    .replace(/\d+\.\s+/g, "")
    .replace(/[\r\n]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (clean.length > 160) {
    return clean.slice(0, 157).trim() + "...";
  }

  return (
    clean ||
    (title
      ? `Read ${title} by Achmad Raihan.`
      : "Technical article and research by Achmad Raihan.")
  );
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const { slug } = await params;
  const data = await getSingleArticlePage(slug);
  const article = data?.article as ArticleType | undefined;
  const markdown = data?.markdown;

  if (!article) return {};

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://achmad-portfolio.vercel.app";
  const articleUrl = `${siteUrl}/articles/${slug}`;
  const title = `${article.title} | Achmad Raihan`;
  const description = extractArticleDescription(markdown?.parent, article.title);

  const rawCover = article.cover || `${siteUrl}/profile.jpg`;
  const coverUrl = rawCover.startsWith("http://")
    ? rawCover.replace("http://", "https://")
    : rawCover;

  const imageMimeType = coverUrl.toLowerCase().includes(".png")
    ? "image/png"
    : coverUrl.toLowerCase().includes(".webp")
    ? "image/webp"
    : "image/jpeg";

  return {
    title,
    description,
    authors: [{ name: article.author?.name || "Achmad Raihan" }],
    keywords: [
      article.title,
      ...(article.tags?.map((tag) => tag.name) || []),
      "Achmad Raihan",
      "Machine Learning",
      "Article",
    ],
    alternates: {
      canonical: articleUrl,
    },
    openGraph: {
      title,
      description,
      url: articleUrl,
      siteName: "Achmad Raihan Portfolio",
      locale: "en_US",
      type: "article",
      publishedTime: article.createdAt,
      authors: [article.author?.name || "Achmad Raihan"],
      tags: article.tags?.map((tag) => tag.name) || [],
      images: [
        {
          url: coverUrl,
          secureUrl: coverUrl,
          width: 1200,
          height: 630,
          alt: article.title,
          type: imageMimeType,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [coverUrl],
    },
  };
};

export default ArticlePage;

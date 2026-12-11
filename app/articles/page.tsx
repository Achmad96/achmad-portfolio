import type { Metadata } from "next";
import { ArticleFormType } from "@/types";
import { getPublishedArticles } from "@/lib/NotionService";

import ArticleCard from "@/components/ArticleCard";
import PaginationComponent from "@/components/PaginationComponent";
import { isValidUUID } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Articles & Notes | Achmad Raihan",
  description:
    "Deep-dives, architecture breakdowns, machine learning experiments, and engineering notes by Achmad Raihan.",
  alternates: {
    canonical: "/articles",
  },
  openGraph: {
    title: "Articles & Notes | Achmad Raihan",
    description:
      "Deep-dives, architecture breakdowns, machine learning experiments, and engineering notes.",
    url: "/articles",
    siteName: "Achmad Raihan Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Achmad Raihan Articles & Notes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Articles & Notes | Achmad Raihan",
    description:
      "Deep-dives, architecture breakdowns, machine learning experiments, and engineering notes.",
    images: ["/profile.jpg"],
  },
};

const PAGE_SIZE = 6;

export const revalidate = 300;

interface IArticlesPage {
  searchParams: Promise<{
    startCursor?: string;
  }>;
}

const ArticlesPage = async ({ searchParams }: IArticlesPage) => {
  const resolvedParams = await searchParams;
  const startCursor = resolvedParams?.startCursor;
  const { articles, nextCursor, hasMore } = (await getPublishedArticles(
    PAGE_SIZE,
    isValidUUID(startCursor) ? startCursor : undefined
  )) as ArticleFormType;

  return (
    <main id="main" className="editorial-wrap py-8 sm:py-12">
      <div className="mb-12 flex flex-col items-start space-y-4">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-[12.5px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent-amber)]"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Portfolio</span>
        </Link>

        <p className="editorial-eyebrow">Writing &amp; Technical Notes</p>

        <h1 className="font-display text-[clamp(36px,5vw,66px)] font-semibold leading-[1.02] tracking-[-0.035em] text-[var(--text-primary)]">
          Articles &amp; <em className="editorial-em">Research</em>
        </h1>

        <p className="max-w-2xl text-[16.5px] leading-relaxed text-[var(--text-muted)]">
          Architecture breakdowns, deep learning experiments, Hybrid RAG evaluations, and notes on
          shipping reliable software.
        </p>
      </div>

      {articles.length === 0 ? (
        <div className="bento-card p-12 text-center">
          <BookOpen className="mx-auto h-8 w-8 text-[var(--accent-amber)]" />
          <h2 className="mt-4 font-display text-xl font-semibold text-[var(--text-primary)]">
            No articles published yet
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--text-muted)]">
            Check back soon for upcoming deep dives on computer vision, Hybrid RAG, and backend
            architecture.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={article.id} {...article} />
          ))}
        </div>
      )}

      <PaginationComponent
        articles={articles}
        nextCursor={nextCursor}
        hasMore={hasMore}
        searchParams={startCursor}
      />
    </main>
  );
};

export default ArticlesPage;

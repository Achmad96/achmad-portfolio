import { ArticleType } from "@/types";
import Link from "next/link";
import { BlurImageDataType, getBlurDataImage } from "@/app/actions";
import { ImageWithBlur } from "@/components/ImageComponent";
import { Calendar, ArrowUpRight } from "lucide-react";

const ArticleCard = async (article: ArticleType) => {
  const blurImageData = (await getBlurDataImage(
    article.cover
  )) as BlurImageDataType;

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="bento-card bento-card-hover group flex flex-col overflow-hidden"
    >
      <figure className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-viewport)]">
        <ImageWithBlur
          blurImageData={blurImageData}
          alt={article.title}
          fill={true}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {article.tags && article.tags.length > 0 && (
          <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
            {article.tags.slice(0, 2).map((tag) => (
              <span
                key={tag.id}
                className="rounded-full border border-[var(--border-strong)] bg-[#090a0f]/85 px-2.5 py-1 font-mono text-[10.5px] font-medium text-[var(--text-primary)] backdrop-blur-md"
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}
      </figure>

      <div className="flex flex-1 flex-col justify-between space-y-4 p-6">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 font-mono text-[12px] text-[var(--text-muted)]">
            <Calendar className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
            <time>{article.createdAt}</time>
          </div>

          <h3 className="line-clamp-2 font-display text-xl font-semibold leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-amber)]">
            {article.title}
          </h3>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 font-mono text-[12px]">
          <span className="text-[var(--text-muted)]">
            {article.author?.name || "Achmad Raihan"}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-amber)]">
            <span>Read</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ArticleCard;

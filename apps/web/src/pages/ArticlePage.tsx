import { useParams, Link } from "react-router";
import { articles, categories } from "@/generated/content";

const categoryName = Object.fromEntries(categories.map((c) => [c.slug, c.name]));

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  if (!article) return <p>글을 찾을 수 없습니다</p>;

  const currentIndex = articles.indexOf(article);
  const prev = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const next = currentIndex < articles.length - 1 ? articles[currentIndex + 1] : null;

  return (
    <div data-testid="article-page">
      <Link
        to={`/category/${article.category}`}
        className="inline-flex items-center gap-1 text-[13px] font-medium text-sage-600 hover:text-sage-700 transition-colors"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6" />
        </svg>
        {categoryName[article.category]}
      </Link>

      <h1
        data-testid="article-title"
        className="text-[26px] md:text-[30px] font-bold tracking-tight text-warm-900 leading-tight mt-4 mb-8 md:mb-10"
      >
        {article.title}
      </h1>

      {article.image && (
        <img
          src={article.image}
          alt={article.title}
          className="w-full rounded-xl mb-8 md:mb-10"
          loading="lazy"
        />
      )}

      <div
        className="prose prose-warm max-w-none
          prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-warm-900
          prose-h2:text-[20px] prose-h2:mt-10 prose-h2:mb-4
          prose-p:text-[16px] prose-p:leading-[1.85] prose-p:text-warm-700
          prose-strong:text-warm-800 prose-strong:font-semibold
          prose-a:text-sage-600 prose-a:no-underline hover:prose-a:underline
          prose-blockquote:border-sage-300 prose-blockquote:text-warm-600 prose-blockquote:not-italic
          prose-hr:border-warm-200
          prose-li:text-warm-700 prose-li:text-[16px]"
        dangerouslySetInnerHTML={{ __html: article.html }}
      />

      {(prev || next) && (
        <nav className="mt-12 pt-8 border-t border-warm-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prev ? (
            <Link
              to={`/article/${prev.slug}`}
              className="group rounded-lg border border-warm-200 p-4 hover:border-sage-500/40 hover:bg-sage-50/30 transition-all"
            >
              <span className="text-[12px] text-warm-500">이전 글</span>
              <p className="text-[14px] font-medium text-warm-800 mt-1 group-hover:text-sage-700 transition-colors leading-snug">
                {prev.title}
              </p>
            </Link>
          ) : <div />}
          {next && (
            <Link
              to={`/article/${next.slug}`}
              className="group rounded-lg border border-warm-200 p-4 hover:border-sage-500/40 hover:bg-sage-50/30 transition-all text-right"
            >
              <span className="text-[12px] text-warm-500">다음 글</span>
              <p className="text-[14px] font-medium text-warm-800 mt-1 group-hover:text-sage-700 transition-colors leading-snug">
                {next.title}
              </p>
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}

import { Link } from "react-router";
import { articles, categories } from "@/generated/content";

const categoryName = Object.fromEntries(categories.map((c) => [c.slug, c.name]));

const CATEGORY_EMOJI: Record<string, string> = {
  "category1-직업별번아웃": "briefcase",
  "category2-회복예방루틴": "heart",
  "category3-주변과조직": "users",
};

function CategoryIcon({ category }: { category: string }) {
  const type = CATEGORY_EMOJI[category];
  if (type === "briefcase") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    );
  }
  if (type === "heart") {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div data-testid="home-page">
      <div className="mb-10 md:mb-14">
        <h1 className="text-[28px] md:text-[32px] font-bold tracking-tight text-warm-900 leading-tight">
          번아웃,<br className="md:hidden" /> 제대로 알고 회복하기
        </h1>
        <p className="mt-3 text-[16px] md:text-[17px] text-warm-500 leading-relaxed max-w-lg">
          직업별 번아웃 증상부터 회복 루틴까지.<br className="hidden md:block" />
          지금 나의 상태를 점검해 보세요.
        </p>
      </div>

      <div className="space-y-3">
        {articles.map((a) => (
          <article key={a.slug} data-testid="article-card">
            <Link
              to={`/article/${a.slug}`}
              data-testid="article-link"
              className="group flex gap-4 md:gap-5 rounded-xl border border-warm-200 bg-white p-4 md:p-5 transition-all hover:border-sage-500/40 hover:shadow-[0_2px_12px_rgba(107,143,113,0.08)]"
            >
              {a.image && (
                <img
                  src={`${a.image}&w=200&h=200`}
                  alt=""
                  className="w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover shrink-0"
                  loading="lazy"
                />
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[13px] text-warm-500 mb-1.5">
                  <CategoryIcon category={a.category} />
                  <span>{categoryName[a.category]}</span>
                </div>
                <h2 className="text-[16px] md:text-[17px] font-semibold text-warm-900 group-hover:text-sage-700 transition-colors leading-snug">
                  {a.title}
                </h2>
                <p className="mt-1.5 text-[14px] text-warm-500 leading-relaxed line-clamp-2">
                  {a.excerpt}
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

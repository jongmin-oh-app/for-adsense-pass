import { useParams, Link } from "react-router";
import { articles, categories } from "@/generated/content";

const categoryName = Object.fromEntries(categories.map((c) => [c.slug, c.name]));

const CATEGORY_DESC: Record<string, string> = {
  "category1-직업별번아웃": "개발자, 간호사, 교사, 프리랜서 등 각 직업이 가진 고유한 번아웃 양상을 살펴봅니다.",
  "category2-회복예방루틴": "자가진단부터 수면, 운동, 상담까지 — 실질적인 회복 방법을 안내합니다.",
  "category3-주변과조직": "가족, 팀원, 리더를 위한 번아웃 대처법과 건강한 조직 문화를 다룹니다.",
};

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const filtered = articles.filter((a) => a.category === slug);
  const name = slug ? categoryName[slug] : "";
  const desc = slug ? CATEGORY_DESC[slug] : "";

  return (
    <div data-testid="category-page">
      <div className="mb-8 md:mb-10">
        <h1 data-testid="category-title" className="text-[26px] md:text-[30px] font-bold tracking-tight text-warm-900">
          {name}
        </h1>
        {desc && (
          <p className="mt-2 text-[15px] text-warm-500 leading-relaxed">{desc}</p>
        )}
        <p className="mt-2 text-[13px] text-warm-300">{filtered.length}개의 글</p>
      </div>

      <div className="space-y-3">
        {filtered.map((a) => (
          <article key={a.slug} data-testid="article-card">
            <Link
              to={`/article/${a.slug}`}
              data-testid="article-link"
              className="group flex gap-4 md:gap-5 rounded-xl border border-warm-200 bg-white p-4 md:p-5 transition-all hover:border-sage-500/40 hover:shadow-[0_2px_12px_rgba(107,143,113,0.08)]"
            >
              {a.image && (
                <img
                  src={`${a.image}?auto=format&fit=crop&q=80&w=200&h=200`}
                  alt=""
                  className="w-20 h-20 md:w-24 md:h-24 rounded-lg object-cover shrink-0"
                  loading="lazy"
                />
              )}
              <div className="min-w-0">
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

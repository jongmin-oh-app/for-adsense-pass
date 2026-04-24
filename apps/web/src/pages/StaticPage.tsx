import { useParams } from "react-router";
import { staticPages } from "@/generated/content";

export default function StaticPage() {
  const { slug } = useParams<{ slug: string }>();
  const page = staticPages.find((p) => p.slug === slug);

  if (!page) return <p>페이지를 찾을 수 없습니다</p>;

  return (
    <div data-testid="static-page">
      <div
        className="prose prose-warm max-w-none
          prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-warm-900
          prose-h1:text-[26px] prose-h1:md:text-[30px] prose-h1:mb-6
          prose-h2:text-[19px] prose-h2:mt-8 prose-h2:mb-3
          prose-p:text-[15px] prose-p:leading-[1.8] prose-p:text-warm-700
          prose-strong:text-warm-800
          prose-a:text-sage-600 prose-a:no-underline hover:prose-a:underline
          prose-li:text-warm-700 prose-li:text-[15px]
          prose-hr:border-warm-200"
        dangerouslySetInnerHTML={{ __html: page.html }}
      />
    </div>
  );
}

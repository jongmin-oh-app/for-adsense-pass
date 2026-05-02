import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { build } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DIST_DIR = join(__dirname, "../dist");
const SITE_URL = "https://xn--lk3bu3n36a.com";

async function prerender() {
  // 1. SSR 빌드
  await build({
    root: join(__dirname, ".."),
    build: {
      ssr: "src/entry-server.tsx",
      outDir: "dist-ssr",
      rollupOptions: { input: "src/entry-server.tsx" },
    },
    logLevel: "warn",
  });

  // 2. SSR 모듈 로드
  const { render } = await import(join(__dirname, "../dist-ssr/entry-server.js"));

  // 3. content 데이터 로드
  const contentPath = join(__dirname, "../src/generated/content.ts");
  const contentSrc = readFileSync(contentPath, "utf-8");

  const articleSlugs = [...contentSrc.matchAll(/"slug":\s*"([^"]+)"/g)]
    .map((m) => m[1])
    .filter((_, i, arr) => {
      // articles come first, then staticPages - need to separate them
      // We'll re-extract properly below
      return true;
    });

  // Parse articles and pages from content.ts more reliably
  const articlesMatch = contentSrc.match(/export const articles:.*?=\s*(\[[\s\S]*?\]);\s*\nexport/);
  const pagesMatch = contentSrc.match(/export const staticPages:.*?=\s*(\[[\s\S]*?\]);\s*\nexport/);
  const categoriesMatch = contentSrc.match(/export const categories:.*?=\s*(\[[\s\S]*?\]);\s*$/m);

  const articles: Array<{ slug: string; title: string; excerpt: string; category: string }> = articlesMatch
    ? JSON.parse(articlesMatch[1])
    : [];
  const staticPages: Array<{ slug: string; title: string }> = pagesMatch ? JSON.parse(pagesMatch[1]) : [];
  const categories: Array<{ slug: string; name: string }> = categoriesMatch ? JSON.parse(categoriesMatch[1]) : [];

  // 4. 라우트 목록 생성
  const routes: Array<{ url: string; title: string; description: string }> = [
    {
      url: "/",
      title: "번아웃 정보 블로그 — 직업별 번아웃 증상과 회복 가이드",
      description: "직업별 번아웃 증상, 원인, 회복 방법을 정리한 정보 블로그입니다.",
    },
    ...articles.map((a) => ({
      url: `/article/${a.slug}`,
      title: `${a.title} — 번아웃 정보 블로그`,
      description: a.excerpt,
    })),
    ...categories.map((c) => ({
      url: `/category/${c.slug}`,
      title: `${c.name} — 번아웃 정보 블로그`,
      description: `${c.name} 관련 번아웃 정보 글 모음입니다.`,
    })),
    ...staticPages.map((p) => ({
      url: `/page/${p.slug}`,
      title: `${p.title} — 번아웃 정보 블로그`,
      description: `${p.title} 페이지입니다.`,
    })),
  ];

  // 5. 템플릿 로드
  const template = readFileSync(join(DIST_DIR, "index.html"), "utf-8");

  // 6. 각 라우트 프리렌더
  for (const route of routes) {
    const html = render(route.url);
    const page = template
      .replace("<title>번아웃 정보 블로그 — 직업별 번아웃 증상과 회복 가이드</title>", `<title>${route.title}</title>`)
      .replace(
        '<meta name="description" content="직업별 번아웃 증상, 원인, 회복 방법을 정리한 정보 블로그입니다." />',
        `<meta name="description" content="${route.description.replace(/"/g, "&quot;")}" />`,
      )
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    const filePath = route.url === "/" ? join(DIST_DIR, "index.html") : join(DIST_DIR, route.url, "index.html");
    mkdirSync(dirname(filePath), { recursive: true });
    writeFileSync(filePath, page, "utf-8");
  }

  // 7. sitemap.xml 생성
  const today = new Date().toISOString().split("T")[0];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((r) => `  <url>\n    <loc>${SITE_URL}${encodeURI(r.url)}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`).join("\n")}
</urlset>`;
  writeFileSync(join(DIST_DIR, "sitemap.xml"), sitemap, "utf-8");

  console.log(`Prerendered ${routes.length} pages + sitemap.xml`);
}

prerender();

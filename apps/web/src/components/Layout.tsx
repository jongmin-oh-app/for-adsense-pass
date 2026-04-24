import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { categories } from "@/generated/content";

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen flex flex-col" data-testid="app">
      <header data-testid="header" className="sticky top-0 z-10 bg-warm-50/80 backdrop-blur-md border-b border-warm-200">
        <div className="max-w-[720px] mx-auto px-5 md:px-6">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="text-lg font-semibold tracking-tight text-warm-900 hover:text-sage-600 transition-colors">
              번아웃 정보 블로그
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 -mr-2 text-warm-500 hover:text-warm-800 transition-colors"
              aria-label="메뉴"
              data-testid="menu-toggle"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                {menuOpen ? (
                  <>
                    <line x1="6" y1="6" x2="18" y2="18" />
                    <line x1="6" y1="18" x2="18" y2="6" />
                  </>
                ) : (
                  <>
                    <line x1="4" y1="7" x2="20" y2="7" />
                    <line x1="4" y1="12" x2="20" y2="12" />
                    <line x1="4" y1="17" x2="20" y2="17" />
                  </>
                )}
              </svg>
            </button>

            <nav className="hidden md:flex items-center gap-1 text-[14px]">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  className="px-3 py-1.5 rounded-md text-warm-500 hover:text-warm-800 hover:bg-warm-100 transition-colors"
                >
                  {c.name}
                </Link>
              ))}
              <span className="w-px h-4 bg-warm-200 mx-1" />
              <Link to="/page/about" className="px-3 py-1.5 rounded-md text-warm-500 hover:text-warm-800 hover:bg-warm-100 transition-colors">
                소개
              </Link>
              <Link to="/page/contact" className="px-3 py-1.5 rounded-md text-warm-500 hover:text-warm-800 hover:bg-warm-100 transition-colors">
                문의
              </Link>
            </nav>
          </div>

          {menuOpen && (
            <nav className="md:hidden pb-4 border-t border-warm-200 pt-3 flex flex-col gap-1 text-[15px]" data-testid="mobile-menu">
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to={`/category/${c.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2.5 rounded-md text-warm-700 hover:bg-warm-100 transition-colors"
                >
                  {c.name}
                </Link>
              ))}
              <div className="h-px bg-warm-200 my-1" />
              <Link to="/page/about" onClick={() => setMenuOpen(false)} className="px-3 py-2.5 rounded-md text-warm-700 hover:bg-warm-100 transition-colors">
                소개
              </Link>
              <Link to="/page/contact" onClick={() => setMenuOpen(false)} className="px-3 py-2.5 rounded-md text-warm-700 hover:bg-warm-100 transition-colors">
                문의
              </Link>
            </nav>
          )}
        </div>
      </header>

      <main className="flex-1 w-full">
        <div className={`max-w-[720px] mx-auto px-5 md:px-6 ${isHome ? "py-10 md:py-14" : "py-8 md:py-12"}`}>
          <Outlet />
        </div>
      </main>

      <footer data-testid="footer" className="border-t border-warm-200 bg-warm-100/50">
        <div className="max-w-[720px] mx-auto px-5 md:px-6 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-[13px] text-warm-500">
            <div className="flex gap-4">
              <Link to="/page/privacy" className="hover:text-warm-700 transition-colors">개인정보처리방침</Link>
              <Link to="/page/terms" className="hover:text-warm-700 transition-colors">이용약관</Link>
            </div>
            <span className="sm:ml-auto text-warm-300">&copy; 2026 번아웃 정보 블로그</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

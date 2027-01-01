// src/App.tsx
import React, { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation, useParams } from "react-router-dom";

import HomePage from "./pages/HomePage";
import PrivacyPage from "./pages/PrivacyPage";
import { authService } from "./services/api";
import { readPendingSite } from "./utils/pendingSite";
import PageMeta from "./components/PageMeta";
import { hasThemeChoice, isThemeChoice, setTheme } from "./theme/theme";

// Everything behind the sign-in is loaded when it is needed, so a visitor to the landing page doesn't download the account.
const loadLogin = () => import("./pages/LoginPage");
const LoginPage = lazy(loadLogin);
const AnalyzePage = lazy(() => import("./pages/AnalyzePage"));
const KeywordAnalysisPage = lazy(() => import("./pages/KeywordAnalysisPage"));
const ArticlesDashboardPage = lazy(() => import("./pages/ArticlesDashboardPage"));
const PastArticlesPage = lazy(() => import("./pages/PastArticlesPage"));
const SeoAuditPage = lazy(() => import("./pages/SeoAuditPage"));
const ReferralPage = lazy(() => import("./pages/ReferralPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const SubscriptionPage = lazy(() => import("./pages/SubscriptionPage"));
const PaymentResultPage = lazy(() => import("./pages/PaymentResultPage"));
const KeywordsPage = lazy(() => import("./pages/KeywordsPage"));
const OpportunitiesPage = lazy(() => import("./pages/OpportunitiesPage"));
const ArticlesWrittenPage = lazy(() => import("./pages/ArticlesWrittenPage"));
const ArticlesPublishedPage = lazy(() => import("./pages/ArticlesPublishedPage"));
const AdminLoginPage = lazy(() => import("./pages/AdminLoginPage"));
const TicketsPage = lazy(() => import("./pages/TicketsPage"));
const TicketDetailPage = lazy(() => import("./pages/TicketDetailPage"));
const ApiKeysPage = lazy(() => import("./pages/ApiKeysPage"));
const ApiDocsPage = lazy(() => import("./pages/ApiDocsPage"));
const ImpersonatePage = lazy(() => import("./pages/ImpersonatePage"));
const ProductSeoPage = lazy(() => import("./pages/ProductSeoPage"));
const PageProductSeoPage = lazy(() => import("./pages/PageProductSeoPage"));
const CategorySeoPage = lazy(() => import("./pages/CategorySeoPage"));
const EduWordpressPage = lazy(() => import("./pages/EduWordpressPage"));

const PageLoader: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center bg-canvas" aria-busy="true">
    <span className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-signal motion-reduce:animate-none" />
  </div>
);

/** لینک‌های قدیمی مقاله را به صفحه‌ی واحد Chat Session منتقل می‌کند. */
const LegacyArticleRoute: React.FC = () => {
  const { siteId, ideaId, articleId } = useParams();
  if (!siteId) return <Navigate to="/dashboard" replace />;
  const query = articleId ? `article=${articleId}` : `idea=${ideaId}`;
  return <Navigate to={`/dashboard?site=${siteId}&${query}`} replace state={{ openArticle: true }} />;
};

/**
 * Signed-out visitors get the landing page; everyone else goes straight to work, unless they
 * followed a link to a part of the landing page ("/#pricing").
 */
const HomeRoute: React.FC<{ isAuth: boolean }> = ({ isAuth }) => {
  const { hash } = useLocation();
  return isAuth && !hash ? <Navigate to="/dashboard" replace /> : <HomePage />;
};

// Read once per page load. Switching language re-mounts the app, and a sign-in made in another tab
// must not pull a visitor off the landing page at that moment.
let signedIn = authService.isAuthenticated();

/** The build draws the public pages with a router of its own (src/prerender.tsx). */
const App: React.FC<{ Router?: React.ComponentType<{ children: React.ReactNode }> }> = ({ Router = BrowserRouter }) => {
  const [isAuth, setAuthState] = useState(signedIn);
  const setIsAuth = (value: boolean) => {
    signedIn = value;
    setAuthState(value);
  };

  // On a new browser, start in the mode saved on the account.
  useEffect(() => {
    if (!isAuth || hasThemeChoice()) return;
    void authService.me().then((res) => {
      const saved = res.data?.user?.theme;
      if (!hasThemeChoice() && isThemeChoice(saved)) setTheme(saved);
    });
  }, [isAuth]);

  // Signing in is the visitor's most likely next page.
  useEffect(() => {
    if (isAuth) return;
    const id = window.setTimeout(() => void loadLogin().catch(() => undefined), 3000);
    return () => window.clearTimeout(id);
  }, [isAuth]);

  const handleLogin = (_token: string) => {
    setIsAuth(true);
  };

  const handleLogout = () => {
    setIsAuth(false);
    authService.logout();
  };

  return (
    <Router>
      <PageMeta />
      <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<HomeRoute isAuth={isAuth} />} />

        <Route path="/privacy" element={<PrivacyPage />} />

        {(["login", "signup"] as const).map((mode) => (
          <Route
            key={mode}
            path={`/${mode}`}
            element={
              isAuth ? <Navigate to={readPendingSite() ? "/dashboard?new=1" : "/dashboard"} replace /> : <LoginPage mode={mode} onLogin={handleLogin} />
            }
          />
        ))}
        <Route
          path="/dashboard"
          element={
            isAuth ? <AnalyzePage onLogout={handleLogout} /> : <Navigate to="/login" replace />
          }
        />
        <Route
          path="/admin-login"
          element={
            isAuth ? <Navigate to="/dashboard" replace /> : <AdminLoginPage onLogin={handleLogin} />
          }
        />
        <Route
          path="/impersonate"
          element={<ImpersonatePage onLogin={handleLogin} />}
        />
        {/* صفحه‌ی تحلیل دامنه‌ی جدید — همون AnalyzePage ولی در حالت "شروع تازه" */}
        <Route
          path="/analyze"
          element={
            isAuth ? <AnalyzePage onLogout={handleLogout} /> : <Navigate to="/login" replace />
          }
        />

        {/* سئوی محصولات: ایده‌های محتوا بر اساس محصولات فروشگاه + گفتگوهای kind=product */}
        <Route
          path="/product-seo"
          element={isAuth ? <ProductSeoPage /> : <Navigate to="/login" replace />}
        />

        {/* بهینه‌سازی سئوی صفحه‌ی محصول: تشخیص نقص، تکمیل توضیحات/مشخصات، تأیید و ذخیره در ووکامرس */}
        <Route
          path="/sites/:siteId/page-product-seo"
          element={isAuth ? <PageProductSeoPage /> : <Navigate to="/login" replace />}
        />

        {/* سئوی دسته‌بندی‌ها و برندها: متن صفحه‌ی دسته، عنوان و متای سئو، سوالات متداول */}
        <Route
          path="/sites/:siteId/category-seo"
          element={isAuth ? <CategorySeoPage /> : <Navigate to="/login" replace />}
        />

        {/* پلن‌ها و فعال‌سازی اشتراک */}
        <Route
          path="/subscription"
          element={isAuth ? <SubscriptionPage /> : <Navigate to="/login" replace />}
        />

        {/* back from Stripe Checkout: /payment/result?session_id=... or ?status=cancelled */}
        <Route
          path="/payment/result"
          element={isAuth ? <PaymentResultPage /> : <Navigate to="/login" replace />}
        />

        {/* پشتیبانی: لیست تیکت‌ها و جزئیات یک تیکت */}
        <Route
          path="/support"
          element={isAuth ? <TicketsPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/support/:ticketId"
          element={isAuth ? <TicketDetailPage /> : <Navigate to="/login" replace />}
        />

        {/* ویدیوی آموزش اتصال وردپرس — لینک «ویدیو آموزش» در WordPressConnectionCard به اینجا می‌آید */}
        <Route
          path="/edu-wordpress"
          element={isAuth ? <EduWordpressPage /> : <Navigate to="/login" replace />}
        />

        {/* توسعه‌دهنده: مدیریت کلیدهای API و مستندات — سطح حساب کاربر، مستقل از سایت خاص */}
        <Route
          path="/developer/api-keys"
          element={isAuth ? <ApiKeysPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/developer/api-docs"
          element={isAuth ? <ApiDocsPage /> : <Navigate to="/login" replace />}
        />

        {/* کسب درآمد با معرفی: فرم درخواست همکاری */}
        <Route path="/referral" element={isAuth ? <ReferralPage /> : <Navigate to="/login" replace />} />
        <Route path="/profile" element={isAuth ? <ProfilePage /> : <Navigate to="/login" replace />} />

        {/* آپدیت مقاله‌های گذشته: پست‌های قدیمی خود سایت */}
        <Route
          path="/sites/:siteId/past-articles"
          element={isAuth ? <PastArticlesPage /> : <Navigate to="/login" replace />}
        />

        {/* دکتر سئو: اسکن رایگان سایت و رفع ایرادها */}
        <Route
          path="/sites/:siteId/seo-audit"
          element={isAuth ? <SeoAuditPage /> : <Navigate to="/login" replace />}
        />

        {/* داشبورد مقالات: وضعیت Agent، فرصت‌ها، آمار، تایم‌لاین */}
        <Route
          path="/sites/:siteId/dashboard"
          element={isAuth ? <ArticlesDashboardPage /> : <Navigate to="/login" replace />}
        />

        <Route
          path="/sites/:siteId/keywords"
          element={
            isAuth ? <KeywordAnalysisPage onLogout={handleLogout} /> : <Navigate to="/login" replace />
          }
        />

        {/* صفحات آمار Agent: کلمات کلیدی، فرصت‌ها، مقالات نوشته‌شده/منتشرشده */}
        <Route
          path="/sites/:siteId/keywords-stats"
          element={isAuth ? <KeywordsPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/sites/:siteId/opportunities"
          element={isAuth ? <OpportunitiesPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/sites/:siteId/articles-written"
          element={isAuth ? <ArticlesWrittenPage /> : <Navigate to="/login" replace />}
        />
        <Route
          path="/sites/:siteId/articles-published"
          element={isAuth ? <ArticlesPublishedPage /> : <Navigate to="/login" replace />}
        />
        <Route path="/sites/dashboard" element={<ArticlesDashboardPage />} />
        {/* شروع تولید مقاله از روی یک ایده */}
        <Route
          path="/sites/:siteId/ideas/:ideaId/article"
          element={isAuth ? <LegacyArticleRoute /> : <Navigate to="/login" replace />}
        />
        {/* باز کردن مقاله‌ای که قبلاً ساخته شده */}
        <Route
          path="/sites/:siteId/articles/:articleId"
          element={isAuth ? <LegacyArticleRoute /> : <Navigate to="/login" replace />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </Router>
  );
};

export default App;
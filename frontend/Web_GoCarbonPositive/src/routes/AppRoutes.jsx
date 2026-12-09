import React, { lazy, Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import useAuth from "@contexts/AuthContext";
const BaseLayout = lazy(() => import("@layouts/BaseLayout"));
const UserLayout = lazy(() => import("@layouts/UserLayout"));
const OrgLayout = lazy(() => import("@layouts/OrgLayout"));
const AdminLayout = lazy(() => import("@layouts/AdminLayout"));
import { ORG_DEFAULT_TAB_ID, ORG_TAB_CONFIG } from "@config/orgTabConfig";
import ProtectedRoute from "@shared/components/ProtectedRoute";
const PrivacyPolicy = lazy(() => import("@shared/components/Privacy"));
const TermsAndConditions = lazy(() => import("@shared/components/TermsAndConditions"));
const Home = lazy(() => import("@features/user/pages/Home"));
const HomeUser = lazy(() => import("@features/user/pages/HomeUser"));
const HomeOrganisation = lazy(() => import("@features/user/pages/HomeOrganisation"));
const Engage = lazy(() => import("@features/user/pages/engage"));
const LearnMore = lazy(() => import("@features/user/pages/LearnMore"));
const About = lazy(() => import("@features/user/pages/about"));
const Community = lazy(() => import("@features/user/pages/community"));
const Contact = lazy(() => import("@features/user/pages/contact"));
const CaseStudy = lazy(() => import("@features/user/pages/CaseStudy"));
const Internship = lazy(() => import("@features/user/pages/Internship"));
const IndustrialSolutions = lazy(() => import("@features/user/pages/Industrial"));
const Faq = lazy(() => import("@features/user/pages/FAQ"));
import NotFoundAnimation from "@features/user/pages/NotFoundAnimation";
const UserDashboard = lazy(() => import("@features/user/pages/userDashboard"));
const UserProfile = lazy(() => import("@features/user/components/UserProfile"));
const Login = lazy(() => import("@features/auth/pages/Login"));
const Signup = lazy(() => import("@features/auth/pages/Signup"));
const ForgotPassword = lazy(() => import("@features/auth/pages/ForgotPassword"));
const ResetPassword = lazy(() => import("@features/auth/pages/ResetPassword"));
const JoinOrganisation = lazy(() => import("@features/auth/pages/JoinOrganisation"));
const OAuthSuccess = lazy(() => import("@features/auth/pages/OAuthSuccess"));
const Blog = lazy(() => import("@features/blog/pages/blog"));
const BlogDetailPage = lazy(() => import("@features/blog/pages/blog-detail"));
const Careers = lazy(() => import("@features/careers/pages/Careers"));
const MyCarbonFootprint = lazy(() => import("@features/calculator/pages/MyCarbonFootprint"));
const MarketplacePage = lazy(() => import("@features/marketplace1/pages/MarketplacePage"));
const ListingDetailPage = lazy(() => import("@features/marketplace1/pages/ListingDetailPage"));
const MarketplaceBrowsePage = lazy(() => import("@features/marketplace1/pages/MarketplaceBrowsePage"));
const MarketplaceCheckoutPage = lazy(() => import("@features/marketplace1/pages/MarketplaceCheckoutPage"));
const MarketplaceSellPage = lazy(() => import("@features/marketplace1/pages/MarketplaceSellPage"));
const MarketplaceCreateListingPage = lazy(() => import("@features/marketplace1/pages/MarketplaceCreateListingPage"));
const MarketplacePortfolioPage = lazy(() => import("@features/marketplace1/pages/MarketplacePortfolioPage"));
const MarketplaceMethodologyPage = lazy(() => import("@features/marketplace1/pages/MarketplaceMethodologyPage"));

const LegacyMarketplaceRedirect = () => {
  const location = useLocation();
  const canonicalPath = location.pathname.replace(/^\/marketplace1/, "/marketplace");
  return (
    <Navigate
      to={`${canonicalPath}${location.search}${location.hash}`}
      replace
    />
  );
};

const ViewAssets = lazy(() => import("@shared/pages/ViewAssets"));
const WalletPage = lazy(() => import("@shared/pages/wallet"));
const Upload = lazy(() => import("@shared/pages/upload"));
const ArenaStandalonePage = lazy(() => import("@features/arena/pages/arenaStandalone"));
const ArenaRewardsPage = lazy(() => import("@features/arena/pages/rewards"));
const ArenaHistoryPage = lazy(() => import("@features/arena/pages/history"));
const ArenaLeaderboardPage = lazy(() => import("@features/arena/pages/leaderboard"));
const ArenaQuizPage = lazy(() => import("@features/arena/pages/quiz"));
import OrgDashboard, {
  ORG_DASHBOARD_TAB_COMPONENTS,
} from "@features/org/pages/OrgDashboard";
const OrgProfile = lazy(() => import("@features/org/components/OrgProfile"));
const AddAsset = lazy(() => import("@features/org/components/AddAsset"));
const BlueCarbonPage = lazy(() => import("@features/org/pages/BlueCarbonPage"));
const BlueCarbonOperations = lazy(() => import("@features/org/pages/BlueCarbonOperations"));
const FieldDashboard = lazy(() => import("@features/field/pages/FieldDashboard"));
const AdminOverview = lazy(() => import("@features/admin/pages/Overview"));
const AdminUsers = lazy(() => import("@features/admin/pages/User Management"));
const AdminSupport = lazy(() => import("@features/admin/pages/Support"));
const AdminSecurity = lazy(() => import("@features/admin/pages/Security"));
const AdminConfiguration = lazy(() => import("@features/admin/pages/Configuration"));
const AdminAnalytics = lazy(() => import("@features/admin/pages/Analytics"));
const AdminCareerManagement = lazy(() => import("@features/admin/pages/CareerManagement"));
const AdminCaseStudyManagement = lazy(() => import("@features/admin/pages/CaseStudyManagement"));
const AdminReports = lazy(() => import("@features/admin/pages/Reports"));
const AdminMRVManagement = lazy(() => import("@features/admin/pages/MRVManagement"));
const AdminAssetManagement = lazy(() => import("@features/admin/pages/AssetManagement"));
const AdminContestManagement = lazy(() => import("@features/admin/pages/ContestManagement"));
const AdminOrganizationManagement = lazy(() => import("@features/admin/pages/OrganizationManagement"));
const AdminOrgRequest = lazy(() => import("@features/admin/pages/OrgRequest"));
const AdminOrganizationList = lazy(() => import("@features/admin/pages/OrganizationList"));
const AdminUserCard = lazy(() => import("@features/admin/pages/UserCard"));
const AdminProfile = lazy(() => import("@features/admin/components/AdminProfile"));
const BlueCarbonAdmin = lazy(() => import("@features/admin/pages/BlueCarbonAdmin"));
const BlueCarbonEvidenceReview = lazy(() => import("@features/admin/pages/BlueCarbonEvidenceReview"));

const RoleProfilePage = () => {
  const { role, authLoading } = useAuth();

  if (authLoading) return null;
  if (role === "organization") return <OrgProfile />;
  if (role === "admin") return <AdminProfile />;
  return <UserProfile />;
};

const getOrgTabElement = (tabId) => {
  const Component = ORG_DASHBOARD_TAB_COMPONENTS[tabId];
  if (tabId === "blue-carbon-operations") return <BlueCarbonOperations />;
  if (tabId.startsWith("blue-carbon-")) return <BlueCarbonPage />;
  return Component ? <Component /> : null;
};

class RouteChunkErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" style={{ padding: 32, textAlign: "center" }}>
        <h2>Page failed to load</h2>
        <p>The latest version of this page could not be downloaded.</p>
        <button type="button" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }
}

const AppRoutes = () => {
  return (
    <RouteChunkErrorBoundary>
      <Suspense fallback={<div className="route-loading" role="status">Loading…</div>}>
        <Routes>
      <Route
        path="/arena"
        element={
          <ProtectedRoute requiredRole="user">
            <Navigate to="/arena-standalone" replace />
          </ProtectedRoute>
        }
      />
      <Route
        path="/arena-standalone"
        element={
          <ProtectedRoute requiredRole="user">
            <ArenaStandalonePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/arena/rewards"
        element={
          <ProtectedRoute requiredRole="user">
            <ArenaRewardsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/arena/history"
        element={
          <ProtectedRoute requiredRole="user">
            <ArenaHistoryPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/arena/leaderboard"
        element={
          <ProtectedRoute requiredRole="user">
            <ArenaLeaderboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/arena/quiz"
        element={
          <ProtectedRoute requiredRole="user">
            <ArenaQuizPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/marketplace"
        element={<MarketplacePage />}
      />
      <Route
        path="/marketplace/login"
        element={<MarketplacePage />}
      />
      <Route
        path="/marketplace/logout"
        element={<MarketplacePage />}
      />
      <Route
        path="/marketplace/signup/*"
        element={<MarketplacePage />}
      />
      <Route
        path="/marketplace1"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/marketplace1/login"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/marketplace1/logout"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/marketplace1/signup/*"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/marketplace/browse"
        element={<MarketplaceBrowsePage />}
      />
      <Route
        path="/marketplace1/browse"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/marketplace/listing/:listingId"
        element={<ListingDetailPage />}
      />
      <Route
        path="/marketplace1/listing/:listingId"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/marketplace/checkout/:stepId"
        element={<MarketplaceCheckoutPage />}
      />
      <Route
        path="/marketplace1/checkout/:stepId"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/marketplace/sell"
        element={<MarketplaceSellPage />}
      />
      <Route
        path="/marketplace1/sell"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/sell"
        element={<Navigate to="/marketplace/sell" replace />}
      />
      <Route
        path="/marketplace/create-listing"
        element={<MarketplaceCreateListingPage />}
      />
      <Route
        path="/marketplace/create-listing/:stepId"
        element={<MarketplaceCreateListingPage />}
      />
      <Route
        path="/marketplace1/create-listing"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/marketplace1/create-listing/:stepId"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/create-listing"
        element={<MarketplaceCreateListingPage />}
      />
      <Route
        path="/create-listing/:stepId"
        element={<MarketplaceCreateListingPage />}
      />
      <Route
        path="/marketplace/portfolio"
        element={<MarketplacePortfolioPage />}
      />
      <Route
        path="/marketplace1/portfolio"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/portfolio"
        element={<MarketplacePortfolioPage />}
      />
      <Route
        path="/marketplace/methodology"
        element={<MarketplaceMethodologyPage />}
      />
      <Route
        path="/marketplace1/methodology"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/marketplace/methodologies"
        element={<MarketplaceMethodologyPage />}
      />
      <Route
        path="/marketplace1/methodologies"
        element={<LegacyMarketplaceRedirect />}
      />
      <Route
        path="/methodology"
        element={<MarketplaceMethodologyPage />}
      />
      <Route
        path="/methodologies"
        element={<MarketplaceMethodologyPage />}
      />

      <Route element={<BaseLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/experience/user" element={<HomeUser />} />
        <Route path="/experience/organisation" element={<HomeOrganisation />} />
        <Route path="/engage" element={<Engage />} />
        <Route path="/learn-more" element={<LearnMore />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/join-organisation" element={<JoinOrganisation />} />
        <Route path="/oauth-success" element={<OAuthSuccess />} />
        <Route path="/walletui" element={<WalletPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetailPage />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/careers/internship" element={<Internship />} />
        <Route path="/community" element={<Community />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/case-studies" element={<CaseStudy />} />
        <Route path="/settings" element={<NotFoundAnimation />} />
        <Route path="/privacypolicy" element={<PrivacyPolicy />} />
        <Route path="/termsandconditions" element={<TermsAndConditions />} />
        <Route path="/industrial" element={<IndustrialSolutions />} />
        <Route path="/faq" element={<Faq />} />

        <Route
          path="/upload"
          element={
            <ProtectedRoute allowedRoles={["user", "organization", "admin"]}>
              <Upload />
            </ProtectedRoute>
          }
        />
        <Route
          path="/view-assets"
          element={
            <ProtectedRoute allowedRoles={["user", "organization", "admin"]}>
              <ViewAssets />
            </ProtectedRoute>
          }
        />
        <Route
          path="/wallet"
          element={
            <ProtectedRoute allowedRoles={["user", "organization", "admin"]}>
              <WalletPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-carbon-footprint"
          element={
            <ProtectedRoute allowedRoles={["user", "organization"]}>
              <MyCarbonFootprint />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-asset"
          element={
            <ProtectedRoute requiredRole="organization">
              <AddAsset />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <RoleProfilePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/user/*"
          element={
            <ProtectedRoute requiredRole="user">
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<UserDashboard />} />
          <Route path="profile" element={<UserProfile />} />
          <Route path="" element={<Navigate to="dashboard" replace />} />
        </Route>

        <Route
          path="/org/*"
          element={
            <ProtectedRoute requiredRole="organization">
              <OrgLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<OrgDashboard />}>
            <Route index element={<Navigate to={ORG_DEFAULT_TAB_ID} replace />} />
            <Route path="add-asset" element={<AddAsset />} />
            <Route path="blue-carbon/*" element={<BlueCarbonPage />} />
            <Route path="blue-carbon-operations" element={<BlueCarbonOperations />} />
            {ORG_TAB_CONFIG.map((tab) => (
              <Route
                key={tab.id}
                path={tab.path ?? tab.id}
                element={getOrgTabElement(tab.id)}
              />
            ))}
            <Route path="*" element={<Navigate to={ORG_DEFAULT_TAB_ID} replace />} />
          </Route>
          <Route path="profile" element={<OrgProfile />} />
          <Route path="" element={<Navigate to="dashboard" replace />} />
        </Route>

        <Route
          path="/field/dashboard"
          element={
            <ProtectedRoute
              allowedRoles={["field_user", "enumerator", "community_member"]}
            >
              <FieldDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/*"
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<Navigate to="/admin/overview" replace />} />
          <Route path="overview" element={<AdminOverview />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="support" element={<AdminSupport />} />
          <Route path="security" element={<AdminSecurity />} />
          <Route path="configuration" element={<AdminConfiguration />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route
            path="asset-management"
            element={<Navigate to="/admin/asset-management/user" replace />}
          />
          <Route path="asset-management/user" element={<AdminUserCard />} />
          <Route path="asset-management/organization" element={<AdminAssetManagement />} />
          <Route
            path="asset-management/organization/review"
            element={<Navigate to="/admin/asset-management/organization" replace />}
          />
          <Route
            path="organization-management"
            element={<AdminOrganizationManagement />}
          />
          <Route
            path="organization-management/org-request"
            element={<AdminOrgRequest />}
          />
          <Route
            path="organization-management/organization"
            element={<AdminOrganizationList />}
          />
          <Route path="career-management" element={<AdminCareerManagement />} />
          <Route
            path="case-study-management"
            element={<AdminCaseStudyManagement />}
          />
          <Route path="contest" element={<AdminContestManagement />} />
          <Route path="mrv-management" element={<AdminMRVManagement />} />
          <Route path="blue-carbon" element={<BlueCarbonAdmin />} />
          <Route path="blue-carbon/evidence" element={<BlueCarbonEvidenceReview />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="profile" element={<AdminProfile />} />
          <Route path="" element={<Navigate to="overview" replace />} />
        </Route>

        <Route path="/adminDashboard" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/organization/dashboard" element={<Navigate to="/org/dashboard" replace />} />
        <Route path="/orgDashboard" element={<Navigate to="/org/dashboard" replace />} />
        <Route path="/userDashboard" element={<Navigate to="/user/dashboard" replace />} />
        <Route path="*" element={<NotFoundAnimation />} />
      </Route>
        </Routes>
      </Suspense>
    </RouteChunkErrorBoundary>
  );
};

export default AppRoutes;

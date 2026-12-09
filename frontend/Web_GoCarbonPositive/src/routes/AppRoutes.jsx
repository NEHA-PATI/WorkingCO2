import React, { Suspense } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import useAuth from "@contexts/AuthContext";
import BaseLayout from "@layouts/BaseLayout";
import UserLayout from "@layouts/UserLayout";
import OrgLayout from "@layouts/OrgLayout";
import AdminLayout from "@layouts/AdminLayout";
import { ORG_DEFAULT_TAB_ID, ORG_TAB_CONFIG } from "@config/orgTabConfig";
import ProtectedRoute from "@shared/components/ProtectedRoute";
import PrivacyPolicy from "@shared/components/Privacy";
import TermsAndConditions from "@shared/components/TermsAndConditions";

import Home from "@features/user/pages/Home";
import HomeUser from "@features/user/pages/HomeUser";
import HomeOrganisation from "@features/user/pages/HomeOrganisation";
import LearnMore from "@features/user/pages/LearnMore";
import About from "@features/user/pages/about";
import Community from "@features/user/pages/community";
import Contact from "@features/user/pages/contact";
import CaseStudy from "@features/user/pages/CaseStudy";
import Internship from "@features/user/pages/Internship";
import IndustrialSolutions from "@features/user/pages/Industrial";
import Faq from "@features/user/pages/FAQ";
import NotFoundAnimation from "@features/user/pages/NotFoundAnimation";
import UserDashboard from "@features/user/pages/userDashboard";
import UserProfile from "@features/user/components/UserProfile";

import Login from "@features/auth/pages/Login";
import Signup from "@features/auth/pages/Signup";
import ForgotPassword from "@features/auth/pages/ForgotPassword";
import ResetPassword from "@features/auth/pages/ResetPassword";
import JoinOrganisation from "@features/auth/pages/JoinOrganisation";
import OAuthSuccess from "@features/auth/pages/OAuthSuccess";

import Blog from "@features/blog/pages/blog";
import BlogDetailPage from "@features/blog/pages/blog-detail";
import Careers from "@features/careers/pages/Careers";
import MyCarbonFootprint from "@features/calculator/pages/MyCarbonFootprint";
import MarketplacePage from "@features/marketplace1/pages/MarketplacePage";
import ListingDetailPage from "@features/marketplace1/pages/ListingDetailPage";
import MarketplaceBrowsePage from "@features/marketplace1/pages/MarketplaceBrowsePage";
import MarketplaceCheckoutPage from "@features/marketplace1/pages/MarketplaceCheckoutPage";
import MarketplaceSellPage from "@features/marketplace1/pages/MarketplaceSellPage";
import MarketplaceCreateListingPage from "@features/marketplace1/pages/MarketplaceCreateListingPage";
import MarketplacePortfolioPage from "@features/marketplace1/pages/MarketplacePortfolioPage";
import MarketplaceMethodologyPage from "@features/marketplace1/pages/MarketplaceMethodologyPage";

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

import ViewAssets from "@shared/pages/ViewAssets";
import WalletPage from "@shared/pages/wallet";
import Upload from "@shared/pages/upload";

import ArenaStandalonePage from "@features/arena/pages/arenaStandalone";
import ArenaRewardsPage from "@features/arena/pages/rewards";
import ArenaHistoryPage from "@features/arena/pages/history";
import ArenaLeaderboardPage from "@features/arena/pages/leaderboard";
import ArenaQuizPage from "@features/arena/pages/quiz";


import OrgDashboard, {
  ORG_DASHBOARD_TAB_COMPONENTS,
} from "@features/org/pages/OrgDashboard";
import OrgProfile from "@features/org/components/OrgProfile";
import AddAsset from "@features/org/components/AddAsset";
import BlueCarbonPage from "@features/org/pages/BlueCarbonPage";
import BlueCarbonOperations from "@features/org/pages/BlueCarbonOperations";
import FieldDashboard from "@features/field/pages/FieldDashboard";

const AdminOverview = React.lazy(() => import("@features/admin/pages/Overview"));
const AdminUsers = React.lazy(() => import("@features/admin/pages/User Management"));
const AdminSupport = React.lazy(() => import("@features/admin/pages/Support"));
const AdminSecurity = React.lazy(() => import("@features/admin/pages/Security"));
const AdminConfiguration = React.lazy(() => import("@features/admin/pages/Configuration"));
const AdminAnalytics = React.lazy(() => import("@features/admin/pages/Analytics"));
const AdminCareerManagement = React.lazy(() => import("@features/admin/pages/CareerManagement"));
const AdminCaseStudyManagement = React.lazy(() => import("@features/admin/pages/CaseStudyManagement"));
const AdminReports = React.lazy(() => import("@features/admin/pages/Reports"));
const AdminMRVManagement = React.lazy(() => import("@features/admin/pages/MRVManagement"));
const AdminAssetManagement = React.lazy(() => import("@features/admin/pages/AssetManagement"));
const AdminContestManagement = React.lazy(() => import("@features/admin/pages/ContestManagement"));
const AdminOrganizationManagement = React.lazy(() => import("@features/admin/pages/OrganizationManagement"));
const AdminOrgRequest = React.lazy(() => import("@features/admin/pages/OrgRequest"));
const AdminOrganizationList = React.lazy(() => import("@features/admin/pages/OrganizationList"));
const AdminUserCard = React.lazy(() => import("@features/admin/pages/UserCard"));
const AdminProfile = React.lazy(() => import("@features/admin/components/AdminProfile"));
const BlueCarbonAdmin = React.lazy(() => import("@features/admin/pages/BlueCarbonAdmin"));
const BlueCarbonEvidenceReview = React.lazy(() => import("@features/admin/pages/BlueCarbonEvidenceReview"));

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

const AppRoutes = () => {
  return (
    <Suspense fallback={<div style={{ padding: "2rem", textAlign: "center" }}>Loading…</div>}>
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
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;

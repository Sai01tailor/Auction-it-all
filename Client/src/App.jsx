import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Eagerly loaded landing route & global chrome
import Home from './Pages/Home';
import Footer from './Components/Global/Footer';

// Route-level code splitting for faster mobile initial load & better Core Web Vitals
const SignUp = lazy(() => import('./Pages/Signup&login/SignUp'));
const VerifyEmail = lazy(() => import('./Pages/Signup&login/VerifyEmail'));
const Login = lazy(() => import('./Pages/Signup&login/Login'));
const ForgotPassword = lazy(() => import('./Pages/Signup&login/ForgotPassword'));
const GoogleSuccess = lazy(() => import('./Pages/Signup&login/GoogleSuccess'));
const GoogleFailure = lazy(() => import('./Pages/Signup&login/GoogleFailure'));

// Phase 1 — Discovery & Hype
const ListingGridPage = lazy(() => import('./Pages/ListingGridPage'));
const AuctionDetailPage = lazy(() => import('./Pages/AuctionDetailPage'));

// Phase 2 — Bidding Terminal Console
const BiddingConsolePage = lazy(() => import('./Pages/BiddingConsolePage'));

// Phase 3 — User Verification & Wallet
const WalletPage = lazy(() => import('./Pages/WalletPage'));
const TransactionLedgerPage = lazy(() => import('./Pages/TransactionLedgerPage'));
const KYCPage = lazy(() => import('./Pages/KYCPage'));
const BidderDashboardPage = lazy(() => import('./Pages/BidderDashboardPage'));
const UserSettingsPage = lazy(() => import('./Pages/UserSettingsPage'));

// Phase 4 — Seller Management
const CreateListingPage = lazy(() => import('./Pages/CreateListingPage'));
const DesktopOnlyNoticePage = lazy(() => import('./Pages/DesktopOnlyNoticePage'));
const SellerStudioPage = lazy(() => import('./Pages/SellerStudioPage'));
const SellerProfilePage = lazy(() => import('./Pages/SellerProfilePage'));

// Phase 5 — Closing & Operations
const HandoffRoomPage = lazy(() => import('./Pages/HandoffRoomPage'));
const DisputeCenterPage = lazy(() => import('./Pages/DisputeCenterPage'));
const AdminPanelPage = lazy(() => import('./Pages/AdminPanelPage'));
const LegalHubPage = lazy(() => import('./Pages/LegalHubPage'));
const SitemapPage = lazy(() => import('./Pages/SitemapPage'));
const InvoicePage = lazy(() => import('./Pages/InvoicePage'));
const ContactUS = lazy(() => import('./Pages/ContactUS'));
const AuctionGuidePage = lazy(() => import('./Pages/AuctionGuidePage'));
const HowItWorksPage = lazy(() => import('./Pages/HowItWorksPage'));
const NotFoundPage = lazy(() => import('./Pages/ErrorStatePages').then(m => ({ default: m.NotFoundPage })));
const WithdrawnPage = lazy(() => import('./Pages/ErrorStatePages').then(m => ({ default: m.WithdrawnPage })));
const MaintenancePage = lazy(() => import('./Pages/ErrorStatePages').then(m => ({ default: m.MaintenancePage })));

function PageLoader() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-surface-bg)' }}>
      <div style={{ width: '34px', height: '34px', border: '3px solid rgba(0,35,102,0.12)', borderTopColor: 'var(--color-brand-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    </div>
  );
}

const App = () => {
  return (
    <>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* P01 — Home */}
          <Route path="/" element={<Home />} />

          {/* P02 — Listing Grid */}
          <Route path="/auctions" element={<ListingGridPage />} />

          {/* P03 — Auction Detail */}
          <Route path="/auction/:id" element={<AuctionDetailPage />} />

          {/* Phase 2 — Bidding Terminal Console */}
          <Route path="/auction/:id/console" element={<BiddingConsolePage />} />

          {/* Phase 3 — User Verification & Wallet */}
          <Route path="/wallet" element={<WalletPage />} />
          <Route path="/ledger" element={<TransactionLedgerPage />} />
          <Route path="/kyc" element={<KYCPage />} />
          <Route path="/dashboard" element={<BidderDashboardPage />} />
          <Route path="/settings" element={<UserSettingsPage />} />

          {/* Phase 4 — Seller Management */}
          <Route path="/seller/create" element={<CreateListingPage />} />
          <Route path="/seller/create-desktop-only" element={<DesktopOnlyNoticePage />} />
          <Route path="/seller/studio" element={<SellerStudioPage />} />
          <Route path="/seller/:id" element={<SellerProfilePage />} />

          {/* Phase 5 — Closing & Operations */}
          <Route path="/handoff/:itemId" element={<HandoffRoomPage />} />
          <Route path="/disputes" element={<DisputeCenterPage />} />
          <Route path="/admin" element={<AdminPanelPage />} />
          <Route path="/legal/:section" element={<LegalHubPage />} />
          <Route path="/legal" element={<LegalHubPage />} />
          <Route path="/contact/:type" element={<ContactUS />} />
          <Route path="/contact" element={<ContactUS />} />
          <Route path="/auction-guide" element={<AuctionGuidePage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/sitemap" element={<SitemapPage />} />
          <Route path="/invoice/:itemId" element={<InvoicePage />} />
          <Route path="/withdrawn" element={<WithdrawnPage />} />
          <Route path="/maintenance" element={<MaintenancePage />} />

          {/* Auth pages */}
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/Verify-email" element={<VerifyEmail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/auth/google/success" element={<GoogleSuccess />} />
          <Route path="/auth/google/failure" element={<GoogleFailure />} />

          {/* Catch all 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      <Footer />
      <ToastContainer position="bottom-right" autoClose={3500} theme="colored" />
    </>
  );
};

export default App;

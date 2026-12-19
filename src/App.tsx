import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout";
import Button from "./components/ui/Button";
import AuthModal from "./features/auth/AuthModal";
import {
  CreatePasswordPage,
  OtpPage,
  PasswordPage,
  ResetPage,
} from "./features/auth/AuthPages";
import AvailabilityPage from "./features/bookings/AvailabilityPage";
import BookingsPage from "./features/bookings/BookingsPage";
import ProfilePage from "./features/onboarding/ProfilePage";
import WebsitePreview from "./features/onboarding/WebsitePreview";

function LandingPage() {
  const [authOpen, setAuthOpen] = useState(false);
  const location = useLocation();
  return (
    <main className="landing-page">
      <header className="landing-nav">
        <div className="logo-placeholder" />
        <nav>
          <a href="#nav1">Nav 1</a>
          <a href="#nav2">Nav 2</a>
          <a href="#nav3">Nav 3</a>
          <a href="#nav4">Nav 4</a>
        </nav>
        <div className="nav-actions">
          <button onClick={() => setAuthOpen(true)}>Sign In</button>
          <Button size="small" onClick={() => setAuthOpen(true)}>
            Join as a Creator
          </Button>
        </div>
      </header>
      <section className="landing-hero">
        <p className="eyebrow">P L A C E H O L D E R　E Y E B R O W　T E X T</p>
        <h1>
          Lo-Fi Dummy Headline Goes
          <br />
          Here
        </h1>
        <p className="hero-copy">
          Placeholder supporting copy for the dummy landing page. This
          <br className="desktop-break" /> text stands in for real messaging
          until content is finalized.
        </p>
        <div className="hero-actions">
          <Button size="small" onClick={() => setAuthOpen(true)}>
            Get Started
          </Button>
          <Button
            size="small"
            variant="secondary"
            onClick={() =>
              document
                .getElementById("landing-image")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Learn More
          </Button>
        </div>
        <div id="landing-image" className="landing-image-placeholder">
          IMAGE PLACEHOLDER
        </div>
      </section>
      {location.pathname === "/auth/otp" ? (
        <OtpPage />
      ) : location.pathname === "/onboarding/profile" ? (
        <ProfilePage />
      ) : (
        <AuthModal
          open={
            authOpen ||
            Boolean((location.state as { openAuth?: boolean } | null)?.openAuth)
          }
          onClose={() => setAuthOpen(false)}
        />
      )}
    </main>
  );
}
function DashboardHome() {
  return (
    <div className="placeholder-page">
      <h1>Good afternoon, Aanya</h1>
      <p>Here's what's happening with your page today.</p>
      <Link to="/dashboard/bookings">
        <Button>
          View bookings <ArrowRight size={15} />
        </Button>
      </Link>
    </div>
  );
}
function ComingSoon({ title }: { title: string }) {
  return (
    <div className="placeholder-page">
      <h1>{title}</h1>
      <p>This section is outside the current booking-flow prototype.</p>
      <Link to="/dashboard/bookings">Back to Bookings</Link>
    </div>
  );
}
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth/password" element={<PasswordPage />} />
      <Route path="/auth/create-password" element={<CreatePasswordPage />} />
      <Route path="/auth/reset" element={<ResetPage />} />
      <Route path="/auth/otp" element={<LandingPage />} />
      <Route path="/onboarding/profile" element={<LandingPage />} />
      <Route path="/onboarding/website" element={<WebsitePreview />} />
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="availability" element={<AvailabilityPage />} />
        <Route path="messages" element={<ComingSoon title="Messages" />} />
        <Route path="analytics" element={<ComingSoon title="Analytics" />} />
        <Route path="brands" element={<ComingSoon title="Brands & Work" />} />
        <Route
          path="automation"
          element={<ComingSoon title="DM Automation" />}
        />
        <Route path="posts" element={<ComingSoon title="Scheduling Posts" />} />
        <Route
          path="wallet"
          element={<ComingSoon title="Wallet & Earnings" />}
        />
        <Route path="learn" element={<ComingSoon title="Learn & Earn" />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

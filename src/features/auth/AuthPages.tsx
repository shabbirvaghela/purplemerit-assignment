import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Field from "../../components/ui/Field";

function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="auth-page">
      <Link to="/" className="back-home">
        <ArrowLeft size={16} /> Back
      </Link>
      <section className="auth-card">{children}</section>
    </main>
  );
}
export function PasswordPage() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const contact =
    sessionStorage.getItem("creator-contact") || "aanya@example.com";
  return (
    <AuthShell>
      <button
        type="button"
        className="password-back"
        aria-label="Go back"
        onClick={() => navigate("/", { state: { openAuth: true } })}
      >
        <ArrowLeft size={17} />
      </button>
      <p className="contact-line bg-[#F1F0EC] p-4 rounded-lg text-sm!">
        <span>{contact}</span>
        <Link
          to="/"
          state={{ openAuth: true }}
          className="font-bold text-[#18171D]!"
        >
          Edit
        </Link>
      </p>
      <h1 className="text-lg! mb-1!">Enter your password</h1>
      <p className="muted">Welcome back! Enter your password to continue.</p>
      <div className="password-field-wrap">
        <input
          aria-label="Enter your password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
        />
        <button
          type="button"
          aria-label={showPassword ? "Hide password" : "Show password"}
          onClick={() => setShowPassword((v) => !v)}
        >
          {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>
      </div>
      {error && <p className="field-error">{error}</p>}
      <div className="forgot-row">
        <Link to="/auth/reset" className="font-bold">
          Forgot password?
        </Link>
      </div>
      <Button
        fullWidth
        disabled={password.length < 8}
        onClick={() => {
          if (password.length < 8) {
            setError("Incorrect password. Try again or reset it.");
            return;
          }
          navigate("/onboarding/profile");
        }}
      >
        Log In
      </Button>
    </AuthShell>
  );
}
export function CreatePasswordPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  return (
    <AuthShell>
      <p className="contact-line">
        {sessionStorage.getItem("creator-contact") || "new.creator@example.com"}{" "}
        <Link to="/">Edit</Link>
      </p>
      <h1>Create a password</h1>
      <p className="muted">You're creating a new Creators.app account.</p>
      <Field
        type="password"
        placeholder="Create a password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        hint="Use 8+ characters with a mix of letters, numbers & symbols."
        error={error}
      />
      <Button
        fullWidth
        onClick={() => {
          if (!/(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}/.test(password)) {
            setError(
              "Password must be 8+ characters and include a letter, a number, and a symbol.",
            );
            return;
          }
          navigate("/onboarding/profile");
        }}
      >
        Create Account
      </Button>
    </AuthShell>
  );
}
export function ResetPage() {
  const [sent, setSent] = useState(false);
  return (
    <AuthShell>
      <p className="contact-line">
        {sessionStorage.getItem("creator-contact") || "aanya@example.com"}
      </p>
      <h1>{sent ? "Check your inbox" : "Reset your password"}</h1>
      <p className="muted">
        {sent
          ? "We have sent a password reset link to your email."
          : "We'll send a reset link to the email above."}
      </p>
      <Button fullWidth onClick={() => setSent(true)}>
        {sent ? "Back to Log In" : "Send Reset Link"}
      </Button>
      {sent && (
        <button className="text-link resend" onClick={() => setSent(false)}>
          Didn't get it? Resend link
        </button>
      )}
    </AuthShell>
  );
}
export function OtpPage() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  return (
    <AuthShell>
      <h1>Enter verification code</h1>
      <p className="muted">
        We sent a 6-digit code to +91{" "}
        {sessionStorage.getItem("creator-contact") || "+91 98765 43210"}.
      </p>
      <Field
        inputMode="numeric"
        maxLength={6}
        placeholder="Enter 6-digit code"
        value={code}
        onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))}
        error={error}
      />
      <p className="field-hint">
        Didn't get a code?{" "}
        <button
          className="text-link"
          onClick={() => setError("A new demo code has been sent.")}
        >
          Resend code
        </button>
      </p>
      <Button
        fullWidth
        onClick={() => {
          if (code.length !== 6) {
            setError("Please enter the 6-digit code.");
            return;
          }
          navigate("/onboarding/profile");
        }}
      >
        Verify
      </Button>
      <p className="demo-note">Demo: any 6-digit code works.</p>
    </AuthShell>
  );
}

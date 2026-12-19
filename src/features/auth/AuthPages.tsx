import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Field from "../../components/ui/Field";
import Modal from "../../components/ui/Modal";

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
          {showPassword ? "Hide" : "Show"}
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
  const navigate = useNavigate();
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
      <Button
        fullWidth
        onClick={() => {
          setSent(true);
          if (sent) {
            navigate("/");
          }
        }}
      >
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
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [seconds, setSeconds] = useState(30);
  const [error, setError] = useState("");
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const navigate = useNavigate();
  const contact =
    sessionStorage.getItem("creator-contact") || "+91 98765 43210";
  const code = digits.join("");

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = window.setInterval(
      () => setSeconds((current) => Math.max(0, current - 1)),
      1000,
    );
    return () => window.clearInterval(timer);
  }, [seconds]);

  const updateDigit = (index: number, raw: string) => {
    const value = raw.replace(/\D/g, "");
    if (value.length > 1) {
      const pasted = value.slice(0, 6).split("");
      setDigits((current) => current.map((digit, i) => pasted[i] ?? digit));
      inputs.current[Math.min(pasted.length, 5)]?.focus();
      setError("");
      return;
    }
    setDigits((current) =>
      current.map((digit, i) => (i === index ? value : digit)),
    );
    if (value && index < 5) inputs.current[index + 1]?.focus();
    setError("");
  };

  const resend = () => {
    if (seconds > 0) return;
    setDigits(["", "", "", "", "", ""]);
    setSeconds(30);
    setError("");
    inputs.current[0]?.focus();
  };

  return (
    <Modal
      open
      onClose={() => navigate("/")}
      className="otp-modal"
      showClose={false}
    >
      <div className="otp-content">
        <button
          className="otp-back"
          type="button"
          aria-label="Back"
          onClick={() => navigate("/", { state: { openAuth: true } })}
        >
          <ArrowLeft size={15} />
        </button>
        <h1>Enter verification code</h1>
        <p className="muted">
          We sent a 6-digit code to{" "}
          {contact.startsWith("+") ? contact : `+91 ${contact}`}.
        </p>
        <div
          className="otp-digit-group"
          role="group"
          aria-label="6-digit verification code"
        >
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(node) => {
                inputs.current[index] = node;
              }}
              aria-label={`Digit ${index + 1}`}
              inputMode="numeric"
              autoComplete={index === 0 ? "one-time-code" : "off"}
              maxLength={1}
              value={digit}
              onChange={(event) => updateDigit(index, event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Backspace" && !digits[index] && index > 0)
                  inputs.current[index - 1]?.focus();
                if (event.key === "ArrowLeft" && index > 0)
                  inputs.current[index - 1]?.focus();
                if (event.key === "ArrowRight" && index < 5)
                  inputs.current[index + 1]?.focus();
              }}
            />
          ))}
        </div>
        <div className="otp-resend-line">
          {seconds > 0 ? (
            <>
              Didn't get a code?{" "}
              <span>Resend in 00:{String(seconds).padStart(2, "0")}</span>
            </>
          ) : (
            <>
              Didn't get a code?{" "}
              <button type="button" onClick={resend}>
                Resend code
              </button>
            </>
          )}
        </div>
        {error && <p className="field-error otp-error">{error}</p>}
        <Button
          fullWidth
          disabled={code.length !== 6}
          onClick={() => {
            if (code.length !== 6) {
              setError("Please enter all 6 digits.");
              return;
            }
            navigate("/onboarding/profile");
          }}
        >
          Verify
        </Button>
      </div>
    </Modal>
  );
}

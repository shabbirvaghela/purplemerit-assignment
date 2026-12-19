import { Apple, Mail } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Field from "../../components/ui/Field";
import Modal from "../../components/ui/Modal";

export default function AuthModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [method, setMethod] = useState<"email" | "phone">("email");
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const continueAuth = () => {
    const valid =
      method === "email"
        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        : /^\+?[0-9\s-]{10,15}$/.test(value);
    if (!valid) {
      setError(
        method === "email"
          ? "Please enter a valid email address."
          : "Please enter a valid mobile number.",
      );
      return;
    }
    sessionStorage.setItem("creator-contact", value);
    onClose();
    navigate(method === "email" ? "/auth/password" : "/auth/otp");
  };
  return (
    <Modal open={open} onClose={onClose}>
      <div className="auth-modal">
        <h2 className="text-center welcome-text">Welcome to Creators.app</h2>
        <p className="muted text-center">Please sign in or sign up below.</p>
        <div className="auth-tabs">
          <button
            className={method === "email" ? "active" : ""}
            onClick={() => {
              setMethod("email");
              setError("");
              setValue("");
            }}
          >
            Email
          </button>
          <button
            className={method === "phone" ? "active" : ""}
            onClick={() => {
              setMethod("phone");
              setError("");
              setValue("");
            }}
          >
            Use Mobile Number
          </button>
        </div>
        <Field
          aria-label={method === "email" ? "Email address" : "Mobile number"}
          placeholder={method === "email" ? "you@email.com" : "+91 00000 00000"}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError("");
          }}
          error={error}
        />
        <Button fullWidth onClick={continueAuth}>
          {method === "email" ? "Continue with Email" : "Send Code"}
        </Button>
        <div className="or-divider">
          <span>OR</span>
        </div>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => {
            setError("Social sign-in is a demo in this assignment.");
          }}
        >
          <span className="button-icon">
            <Mail size={16} />
          </span>
          Sign in with Google
        </Button>
        <Button
          variant="secondary"
          fullWidth
          onClick={() => {
            setError("Social sign-in is a demo in this assignment.");
          }}
        >
          <span className="button-icon">
            <Apple size={17} />
          </span>
          Sign in with Apple
        </Button>
        {error && !value && <p className="field-error">{error}</p>}
      </div>
    </Modal>
  );
}

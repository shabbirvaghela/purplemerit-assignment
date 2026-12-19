import { Apple, Chrome } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";

type Method = "email" | "phone";

export default function AuthModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [method, setMethod] = useState<Method>("email");
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const isValid =
    method === "email"
      ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
      : /^\+?[0-9\s-]{10,15}$/.test(value.trim());

  const continueAuth = () => {
    if (!isValid) return;

    sessionStorage.setItem("creator-contact", value.trim());
    onClose();
    navigate(method === "email" ? "/auth/password" : "/auth/otp");
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      className="auth-entry-modal"
      showClose={false}
    >
      <div className="auth-entry">
        <div className="auth-entry-logo" aria-hidden="true">
          <span />
        </div>

        <h2>Welcome to Creators.app</h2>
        <p className="auth-entry-description">
          Please sign in or sign up below.
        </p>

        <div className="auth-entry-method">
          <span>{method === "email" ? "Email" : "Mobile number"}</span>

          <button
            type="button"
            onClick={() => {
              setMethod(method === "email" ? "phone" : "email");
              setValue("");
              setError("");
            }}
          >
            {method === "email" ? "Use Mobile Number" : "Use Email"}
          </button>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            continueAuth();
          }}
        >
          <input
            className="auth-entry-input"
            type={method === "email" ? "email" : "tel"}
            value={value}
            placeholder={
              method === "email" ? "you@email.com" : "+91 00000 00000"
            }
            onChange={(event) => {
              setValue(event.target.value);
              setError("");
            }}
            aria-label={method === "email" ? "Email address" : "Mobile number"}
          />

          {error && <p className="field-error">{error}</p>}

          <Button
            type="submit"
            fullWidth
            disabled={!isValid}
            className="auth-entry-submit h-12! font-semibold!"
          >
            {method === "email" ? "Continue with Email" : "Send Code"}
          </Button>
        </form>

        {method == "email" && (
          <div className="auth-entry-social">
            <Button
              variant="secondary"
              fullWidth
              onClick={() =>
                setError("Google sign-in is a demo in this assignment.")
              }
            >
              <Chrome size={17} />
              Sign in with Google
            </Button>

            <Button
              variant="secondary"
              fullWidth
              onClick={() =>
                setError("Apple sign-in is a demo in this assignment.")
              }
            >
              <Apple size={17} />
              Sign in with Apple
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
}

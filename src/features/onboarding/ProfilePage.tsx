import { ImagePlus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../components/ui/Button";
import Field from "../../components/ui/Field";

export default function ProfilePage() {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [username, setUsername] = useState("");
  const [photo, setPhoto] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const onPhoto = (file?: File) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("This file is too large. Please use a PNG or JPG under 5MB.");
      return;
    }
    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setError("Please upload a PNG or JPG image.");
      return;
    }
    setPhoto(URL.createObjectURL(file));
    setError("");
  };
  return (
    <main className="onboarding-page">
      <section className="profile-form">
        <div className="auth-brand">
          creators<span>.app</span>
        </div>
        <h1>Complete your profile</h1>
        <p className="muted">This is how fans will see you.</p>
        <label className="avatar-upload">
          {photo ? (
            <img src={photo} alt="Profile preview" />
          ) : (
            <>
              <ImagePlus size={25} />
              <span>Add photo</span>
            </>
          )}
          <input
            type="file"
            accept="image/png,image/jpeg"
            onChange={(e) => onPhoto(e.target.files?.[0])}
          />
        </label>
        {error && <p className="field-error">{error}</p>}
        <div className="two-fields">
          <Field
            label="First Name"
            placeholder="First name"
            value={first}
            onChange={(e) => setFirst(e.target.value)}
          />
          <Field
            label="Last Name"
            placeholder="Last name"
            value={last}
            onChange={(e) => setLast(e.target.value)}
          />
        </div>
        <Field
          label="Username"
          placeholder="Choose a username"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value.toLowerCase().replace(/[^a-z0-9._]/g, ""),
            )
          }
          hint={`creators.app/${username || "username"}`}
        />
        <Button
          fullWidth
          onClick={() => {
            if (!photo) {
              setError("A profile photo is required");
              return;
            }
            if (!first.trim() || !last.trim() || username.length < 3) {
              setError(
                "Please complete your name and choose a username with at least 3 characters.",
              );
              return;
            }
            sessionStorage.setItem("creator-name", `${first} ${last}`);
            sessionStorage.setItem("creator-username", username);
            navigate("/onboarding/website");
          }}
        >
          Continue
        </Button>
      </section>
    </main>
  );
}

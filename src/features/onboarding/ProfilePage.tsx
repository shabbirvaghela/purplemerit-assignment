import { X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AddIcon, UserAvatarIcon } from "../../components/icons";
import Button from "../../components/ui/Button";
import Field from "../../components/ui/Field";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function ProfilePage() {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [username, setUsername] = useState("");
  const [photo, setPhoto] = useState("");
  const [sourcePhoto, setSourcePhoto] = useState("");
  const [cropZoom, setCropZoom] = useState(1);
  const [cropOffset, setCropOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [error, setError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const cropImage = useRef<HTMLImageElement>(null);
  const navigate = useNavigate();

  useEffect(
    () => () => {
      if (sourcePhoto.startsWith("blob:")) URL.revokeObjectURL(sourcePhoto);
    },
    [sourcePhoto],
  );

  const onPhoto = (file?: File) => {
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type)) {
      setError("Please upload a PNG or JPG image.");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError("This file is too large. Please use a PNG or JPG under 5MB.");
      return;
    }
    const url = URL.createObjectURL(file);
    const probe = new Image();
    probe.onload = () => {
      if (probe.naturalWidth < 300 || probe.naturalHeight < 300) {
        URL.revokeObjectURL(url);
        setError("For best results, choose an image at least 300 × 300px.");
        return;
      }
      setSourcePhoto(url);
    };
    probe.onerror = () => {
      URL.revokeObjectURL(url);
      setError("We couldn't read this image. Please try another PNG or JPG.");
    };
    probe.src = url;
    setCropZoom(1);
    setCropOffset({ x: 0, y: 0 });
    setError("");
  };

  const saveCrop = () => {
    const image = cropImage.current;
    if (!image || !image.naturalWidth || !image.naturalHeight) return;
    const frameSize = 300;
    const scale =
      Math.max(
        frameSize / image.naturalWidth,
        frameSize / image.naturalHeight,
      ) * cropZoom;
    const renderedWidth = image.naturalWidth * scale;
    const renderedHeight = image.naturalHeight * scale;
    const canvas = document.createElement("canvas");
    canvas.width = frameSize;
    canvas.height = frameSize;
    const context = canvas.getContext("2d");
    if (!context) return;
    const dx = (frameSize - renderedWidth) / 2 + cropOffset.x;
    const dy = (frameSize - renderedHeight) / 2 + cropOffset.y;
    context.drawImage(image, dx, dy, renderedWidth, renderedHeight);
    const cropped = canvas.toDataURL("image/jpeg", 0.92);
    setPhoto(cropped);
    sessionStorage.setItem("creator-photo", cropped);
    setSourcePhoto("");
  };

  const removePhoto = () => {
    setPhoto("");
    sessionStorage.removeItem("creator-photo");
    setSourcePhoto("");
    if (fileInput.current) fileInput.current.value = "";
  };

  return (
    <div
      className="profile-modal-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) navigate("/");
      }}
    >
      <section
        className="profile-form profile-modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="profile-title"
      >
        <h1 id="profile-title" className="text-center text-2xl! font-semibold!">
          Complete your profile
        </h1>
        <p className="muted text-center mt-4! mb-2!">
          This is how fans will see you.
        </p>
        <div className="profile-photo-wrap">
          <button
            type="button"
            className={`relative overflow-visible! avatar-upload ${photo ? "has-photo" : ""}`}
            onClick={() =>
              photo ? fileInput.current?.click() : fileInput.current?.click()
            }
            aria-label={photo ? "Replace photo" : "Add photo"}
          >
            {photo ? (
              <img src={photo} alt="Profile preview" />
            ) : (
              <>
                <UserAvatarIcon />
                <div className="absolute bottom-[3.5%] right-[3.5%]">
                  <AddIcon />
                </div>
                {/* <span>
                  <ImagePlus size={12} /> Add photo
                </span> */}
              </>
            )}
          </button>
          {photo && (
            <button
              type="button"
              className="photo-remove"
              aria-label="Remove photo"
              onClick={removePhoto}
            >
              <X size={12} />
            </button>
          )}
          {photo && (
            <button
              type="button"
              className="photo-replace"
              onClick={() => fileInput.current?.click()}
            >
              Replace Photo
            </button>
          )}
          <input
            ref={fileInput}
            type="file"
            accept="image/png,image/jpeg"
            onChange={(e) => onPhoto(e.target.files?.[0])}
          />
        </div>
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
          variant="purple"
          disabled={
            !first.trim() || !last.trim() || username.length < 3 || !photo
          }
          onClick={() => {
            sessionStorage.setItem("creator-name", `${first} ${last}`);
            sessionStorage.setItem("creator-username", username);
            navigate("/onboarding/website");
          }}
        >
          Continue
        </Button>
      </section>

      {sourcePhoto && (
        <div
          className="crop-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSourcePhoto("");
          }}
        >
          <section
            className="crop-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="crop-title"
          >
            <button
              className="crop-close"
              type="button"
              aria-label="Close crop"
              onClick={() => setSourcePhoto("")}
            >
              <X size={16} />
            </button>
            <h2 id="crop-title">Crop your photo</h2>
            <p>
              For best results, use a PNG or JPG image at least 300 × 300px.
            </p>
            <div
              className="crop-viewport"
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                setDragging(true);
                setDragStart({
                  x: event.clientX - cropOffset.x,
                  y: event.clientY - cropOffset.y,
                });
              }}
              onPointerMove={(event) => {
                if (dragging)
                  setCropOffset({
                    x: Math.max(-55, Math.min(55, event.clientX - dragStart.x)),
                    y: Math.max(-55, Math.min(55, event.clientY - dragStart.y)),
                  });
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
            >
              <img
                ref={cropImage}
                src={sourcePhoto}
                alt="Crop preview"
                style={{
                  transform: `translate(${cropOffset.x}px, ${cropOffset.y}px) scale(${cropZoom})`,
                }}
                draggable={false}
              />
              <div className="crop-circle" />
            </div>
            <div className="crop-zoom">
              <ZoomOut size={15} />
              <input
                aria-label="Zoom photo"
                type="range"
                min="1"
                max="3"
                step="0.05"
                value={cropZoom}
                onChange={(event) => setCropZoom(Number(event.target.value))}
              />
              <ZoomIn size={15} />
            </div>
            <div className="crop-actions">
              <button type="button" onClick={() => setSourcePhoto("")}>
                Cancel
              </button>
              <Button onClick={saveCrop}>Save Photo</Button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  wide?: boolean;
  className?: string;
  showClose?: boolean;
};

export default function Modal({
  open,
  onClose,
  children,
  wide = false,
  className = "",
  showClose = true,
}: ModalProps) {
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onMouseDown={onClose}>
      <section
        role="dialog"
        aria-modal="true"
        className={`modal ${wide ? "modal-wide" : ""} ${className}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {showClose && (
          <button className="modal-close" aria-label="Close" onClick={onClose}>
            <X size={18} />
          </button>
        )}
        {children}
      </section>
    </div>
  );
}

import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "small" | "medium" | "large";
  children: ReactNode;
  fullWidth?: boolean;
};

export default function Button({
  variant = "primary",
  size = "medium",
  fullWidth,
  className = "",
  children,
  ...props
}: Props) {
  return (
    <button
      className={`btn btn-${variant} btn-${size}${fullWidth ? " btn-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

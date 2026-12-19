import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "purple";
  size?: "small" | "medium" | "large";
  children: ReactNode;
  fullWidth?: boolean;
};

const variants: Record<NonNullable<Props["variant"]>, string> = {
  primary:
    "bg-[#19191d] text-white hover:bg-black disabled:bg-[#e5e5e7] disabled:text-[#999]",
  secondary: "border border-[#dedede] bg-white text-[#333] hover:bg-[#f8f8f8]",
  ghost: "bg-transparent text-[#333] hover:bg-[#f4f4f5]",
  danger: "bg-[#c93636] text-white hover:bg-[#aa2929]",
  purple: "bg-[#5730f5] text-white hover:bg-[#4823df] disabled:bg-[#d9d0ff]",
};

const sizes: Record<NonNullable<Props["size"]>, string> = {
  small: "h-[33px] px-3 text-xs",
  medium: "h-[41px] px-5 text-sm",
  large: "h-12 px-6 text-sm",
};

export default function Button({
  variant = "primary",
  size = "medium",
  fullWidth = false,
  className = "",
  children,
  type = "button",
  ...props
}: Props) {
  return (
    <button
      type={type}
      className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff] disabled:cursor-not-allowed ${sizes[size]} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

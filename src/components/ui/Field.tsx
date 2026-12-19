import type { InputHTMLAttributes } from "react";
type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
  hint?: string;
};
export default function Field({ label, error, hint, id, ...props }: Props) {
  const fieldId = id || props.name;
  return (
    <div className="field">
      {label && (
        <label htmlFor={fieldId} className="text-[#5F5F69]! font-medium!">
          {label}
        </label>
      )}
      <input
        id={fieldId}
        className={error ? "input input-error" : "input"}
        {...props}
      />
      {error && <span className="field-error">{error}</span>}
      {hint && !error && (
        <span className="field-hint text-center mt-3">{hint}</span>
      )}
    </div>
  );
}

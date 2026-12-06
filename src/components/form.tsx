"use client";

import { useFormStatus } from "react-dom";

export function Field({
  label,
  name,
  error,
  hint,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; error?: string; hint?: string }) {
  return (
    <label className="block">
      <span className="font-bold text-navy-900">{label}</span>
      <input
        name={name}
        aria-invalid={!!error}
        {...props}
        className={`mt-2 block w-full rounded-xl border bg-ivory px-4 py-3 text-base ${
          error ? "border-red-400" : "border-ivory-200"
        }`}
      />
      {hint && !error ? <span className="mt-1 block text-xs text-ink/55">{hint}</span> : null}
      {error ? <span className="mt-1 block text-sm text-red-700">{error}</span> : null}
    </label>
  );
}

export function SubmitButton({ children, className = "btn-gold w-full text-lg" }: { children: React.ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={`${className} disabled:opacity-60`}>
      {pending ? "لحظة…" : children}
    </button>
  );
}

export function FormError({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p role="alert" className="rounded-xl bg-red-50 p-3 text-red-800">
      {error}
    </p>
  );
}

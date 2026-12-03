"use client";

import { forwardRef } from "react";
import { Icon } from "@/components/ui/Icon";

/** Campo com label visível, ajuda e erro associados por aria-describedby. */
interface BaseProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  warning?: string;
  error?: string;
}

export function describedBy(
  id: string,
  { hint, warning, error }: { hint?: string; warning?: string; error?: string },
) {
  return (
    [hint && `${id}-hint`, warning && `${id}-warning`, error && `${id}-error`]
      .filter(Boolean)
      .join(" ") || undefined
  );
}

export function FieldShell({
  id,
  label,
  required,
  hint,
  warning,
  error,
  children,
}: BaseProps & { children: React.ReactNode }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="field-label">
        {label}{" "}
        {required ? (
          <span className="text-caption text-ink-muted font-normal">(obrigatório)</span>
        ) : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="field-hint mt-1">
          {hint}
        </p>
      ) : null}
      <div className="mt-2">{children}</div>
      {warning && !error ? (
        <p id={`${id}-warning`} className="text-caption text-warning mt-2 flex gap-1.5 font-medium">
          <Icon name="warning" size={16} className="mt-0.5" />
          {warning}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="field-error mt-2">
          <Icon name="alert" size={16} className="mt-0.5" />
          {error}
        </p>
      ) : null}
    </div>
  );
}

type InputProps = BaseProps & Omit<React.InputHTMLAttributes<HTMLInputElement>, "id">;

export const TextField = forwardRef<HTMLInputElement, InputProps>(function TextField(
  { id, label, required, hint, warning, error, ...rest },
  ref,
) {
  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      hint={hint}
      warning={warning}
      error={error}
    >
      <input
        ref={ref}
        id={id}
        name={id}
        className="field-input"
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, { hint, warning, error })}
        {...rest}
      />
    </FieldShell>
  );
});

type SelectProps = BaseProps &
  Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "id"> & {
    options: readonly string[];
    emptyLabel: string;
  };

export const SelectField = forwardRef<HTMLSelectElement, SelectProps>(function SelectField(
  { id, label, required, hint, warning, error, options, emptyLabel, ...rest },
  ref,
) {
  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      hint={hint}
      warning={warning}
      error={error}
    >
      <select
        ref={ref}
        id={id}
        name={id}
        className="field-input"
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, { hint, warning, error })}
        {...rest}
      >
        <option value="">{emptyLabel}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </FieldShell>
  );
});

type TextareaProps = BaseProps & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "id">;

export function TextareaField({
  id,
  label,
  required,
  hint,
  warning,
  error,
  ...rest
}: TextareaProps) {
  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      hint={hint}
      warning={warning}
      error={error}
    >
      <textarea
        id={id}
        name={id}
        rows={5}
        className="field-input min-h-30 resize-y"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, { hint, warning, error })}
        {...rest}
      />
    </FieldShell>
  );
}

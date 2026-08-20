import type { HTMLAttributes, ReactNode } from "react";
import { LabelWithHelp } from "./Tooltip";

type CommonProps = {
  id: string;
  label: string;
  help: string;
  error?: string;
  required?: boolean;
};

export function TextField({
  id,
  label,
  help,
  error,
  required,
  type = "text",
  value,
  onChange,
  autoComplete,
  inputMode,
  placeholder,
}: CommonProps & {
  type?: "text" | "email" | "tel" | "date";
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <LabelWithHelp htmlFor={id} required={required} help={help}>
        {label}
      </LabelWithHelp>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        required={required}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full rounded-md border bg-white px-3 py-2 text-base text-ink ${
          error ? "border-danger" : "border-line"
        }`}
      />
      {error ? (
        <p id={errorId} className="mt-1 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function SelectField({
  id,
  label,
  help,
  error,
  required,
  value,
  onChange,
  children,
}: CommonProps & {
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  const errorId = `${id}-error`;
  return (
    <div>
      <LabelWithHelp htmlFor={id} required={required} help={help}>
        {label}
      </LabelWithHelp>
      <select
        id={id}
        name={id}
        value={value}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full rounded-md border bg-white px-3 py-2 text-base text-ink ${
          error ? "border-danger" : "border-line"
        }`}
      >
        {children}
      </select>
      {error ? (
        <p id={errorId} className="mt-1 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextAreaField({
  id,
  label,
  help,
  error,
  required,
  value,
  onChange,
}: CommonProps & {
  value: string;
  onChange: (value: string) => void;
}) {
  const errorId = `${id}-error`;
  return (
    <div className="sm:col-span-2">
      <LabelWithHelp htmlFor={id} required={required} help={help}>
        {label}
      </LabelWithHelp>
      <textarea
        id={id}
        name={id}
        value={value}
        rows={5}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`w-full rounded-md border bg-white px-3 py-2 text-base text-ink ${
          error ? "border-danger" : "border-line"
        }`}
      />
      {error ? (
        <p id={errorId} className="mt-1 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ChoiceCard({
  name,
  value,
  checked,
  title,
  description,
  onChange,
}: {
  name: string;
  value: string;
  checked: boolean;
  title: string;
  description: string;
  onChange: () => void;
}) {
  const id = `${name}-${value}`;
  return (
    <label
      htmlFor={id}
      className={`block cursor-pointer rounded-xl border-2 p-4 ${
        checked ? "border-teal bg-teal/5" : "border-line bg-white"
      }`}
    >
      <input
        id={id}
        className="sr-only"
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
      />
      <span className="block font-semibold text-ink">{title}</span>
      <span className="mt-1 block text-sm leading-6 text-muted">{description}</span>
    </label>
  );
}

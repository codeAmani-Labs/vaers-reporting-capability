export function LabelWithHelp({
  htmlFor,
  required,
  help,
  children,
}: {
  htmlFor: string;
  required?: boolean;
  help: string;
  children: string;
}) {
  return (
    <span className="mb-1 flex flex-wrap items-center gap-1 text-sm font-semibold text-ink">
      <label htmlFor={htmlFor}>
        {children}
        {required ? (
          <span className="text-danger" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
      </label>
      <span className="group relative inline-flex">
        <button
          type="button"
          className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-teal text-xs font-bold text-teal hover:bg-teal hover:text-white"
          aria-describedby={`${htmlFor}-help`}
          aria-label={`More information about ${children}`}
        >
          ?
        </button>
        <span
          id={`${htmlFor}-help`}
          role="tooltip"
          className="invisible absolute left-6 top-0 z-30 w-64 rounded-md bg-ink px-3 py-2 text-xs font-normal leading-5 text-white opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
        >
          {help}
        </span>
      </span>
    </span>
  );
}

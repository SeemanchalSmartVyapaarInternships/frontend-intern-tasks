export default function Input({
  label,
  placeholder,
  error,
  disabled = false,
  ...props
}) {
  return (
    <div className="w-full max-w-md">
      {label && (
        <label className="mb-2 block text-sm font-medium">
          {label}
        </label>
      )}

      <input
        disabled={disabled}
        placeholder={placeholder}
        className={`
          w-full rounded-xl border
          px-4 py-3
          outline-none
          transition
          bg-white
          dark:bg-zinc-900
          dark:text-white
          ${
            error
              ? "border-red-500"
              : "border-zinc-300 dark:border-zinc-700"
          }
          focus:ring-2
          focus:ring-blue-500
          disabled:opacity-50
        `}
        {...props}
      />

      {error && (
        <p className="mt-2 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
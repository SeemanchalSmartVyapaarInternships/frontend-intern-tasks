export default function Card({
  title,
  description,
  children,
}) {
  return (
    <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-md
    hover:shadow-2xl
    hover:-translate-y-1
    transition-all
    duration-300">
      {title && (
        <h2 className="text-xl font-semibold">
          {title}
        </h2>
      )}

      {description && (
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      )}

      <div className="mt-4">
        {children}
      </div>
    </div>
  );
}
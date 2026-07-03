export default function Alert({
  variant = "info",
  children,
}) {
  const variants = {
    info: "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/30 dark:text-blue-300",
    success: "bg-green-100 text-green-800 border-green-300 dark:bg-green-900/30 dark:text-green-300",
    warning: "bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-900/30 dark:text-yellow-300",
    danger: "bg-red-100 text-red-800 border-red-300 dark:bg-red-900/30 dark:text-red-300",
  };

  return (
    <div
      className={`rounded-xl border px-4 py-3 ${variants[variant]}`}
    >
      {children}
    </div>
  );
}
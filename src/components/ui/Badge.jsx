export default function Badge({
  children,
  variant = "primary",
}) {
  const variants = {
    primary:
      "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",

    success:
      "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",

    warning:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",

    danger:
      "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  };

  return (
    <span
      className={`
        inline-flex
        rounded-full
        px-3
        py-1
        text-sm
        font-medium
        cursor-pointer
        transition-all
        duration-300
        hover:scale-110
        ${variants[variant]}
      `}
    >
      {children}
    </span>
  );
}
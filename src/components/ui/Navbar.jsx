import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            ⚡
          </div>

          <h1 className="text-xl font-bold text-zinc-900 dark:text-white">
            Reusable UI
          </h1>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <a
            href="#buttons"
            className="transition-colors hover:text-blue-500 hover:underline underline-offset-4"
          >
            Components
          </a>

          <a
            href="#cards"
            className="transition-colors hover:text-blue-500 hover:underline underline-offset-4"
          >
            Docs
          </a>

          <a
            href="#sidebar"
            className="transition-colors hover:text-blue-500 hover:underline underline-offset-4"
          >
            Examples
          </a>

          <ThemeToggle />
        </div>

        {/* Mobile Navigation */}
        <div className="flex items-center gap-4 md:hidden">
          <ThemeToggle />

          <button
            className="text-2xl font-bold text-zinc-900 dark:text-white"
            aria-label="Open menu"
          >
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
}
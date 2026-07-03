export default function Sidebar() {
  const items = [
    { icon: "🎨", name: "Buttons", href: "#buttons" },
    { icon: "📄", name: "Cards", href: "#cards" },
    { icon: "⌨️", name: "Inputs", href: "#inputs" },
    { icon: "⚠️", name: "Alerts", href: "#alerts" },
    { icon: "🏷️", name: "Badges", href: "#badges" },
    { icon: "🪟", name: "Modal", href: "#modal" },
  ];

  return (
    <aside className="hidden w-64 rounded-2xl border border-zinc-200 bg-white p-6 lg:block dark:border-zinc-800 dark:bg-zinc-900">
      <h2 className="mb-5 text-lg font-bold text-zinc-900 dark:text-white">
        Components
      </h2>

      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.name}>
            <a
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-3 py-3 font-medium text-zinc-700 transition-all duration-300 hover:translate-x-1 hover:bg-zinc-100 hover:text-blue-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
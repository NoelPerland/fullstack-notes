import { createRootRoute, Link, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex gap-6">
          <Link
            to="/"
            className="font-semibold text-gray-900 hover:text-blue-600"
          >
            Hem
          </Link>
          <Link
            to="/notes"
            className="font-semibold text-gray-900 hover:text-blue-600"
          >
            Anteckningar
          </Link>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="container mx-auto p-4 max-w-2xl mt-10">
      <h1 className="text-4xl font-bold mb-4">Välkommen</h1>
      <p className="text-lg text-gray-600 mb-6">
        En enkel anteckningsapp byggd med Drizzle och MySQL.
      </p>
      <Link
        to="/notes"
        className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 inline-block"
      >
        Gå till anteckningar →
      </Link>
    </div>
  );
}

import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { notesListQueryOptions, useAddNoteMutation } from "../utils/notes";
import { useState, useEffect } from "react";

export const Route = createFileRoute("/notes")({
  component: NotesPage,
  loader: async ({ context }: any) => {
    console.log("📍 Loader called for /notes");
    try {
      const data = await context.queryClient.ensureQueryData(
        notesListQueryOptions()
      );
      console.log("Loader data:", data);
      return data;
    } catch (error) {
      console.error("Loader error:", error);
      throw error;
    }
  },
});

function NotesPage() {
  console.log("🎯 NotesPage component rendering");

  const { data: allNotes } = useSuspenseQuery(notesListQueryOptions());
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const addMutation = useAddNoteMutation();
  const navigate = useNavigate();

  useEffect(() => {
    console.log("📊 allNotes updated:", allNotes);
  }, [allNotes]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    console.log("📝 handleSubmit called with:", { title, content });

    if (!title.trim()) {
      console.warn("⚠️ Title is empty, skipping");
      return;
    }

    try {
      console.log("🚀 Calling addMutation.mutateAsync...");
      const result = await addMutation.mutateAsync({ title, content });
      console.log("success:", result);
      setTitle("");
      setContent("");
    } catch (error) {
      console.error("error:", error);
    }
  };

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Mina Anteckningar</h1>

      {/* Form för att skapa ny anteckning */}
      <form
        onSubmit={handleSubmit}
        className="mb-8 p-4 border rounded-lg bg-gray-50"
      >
        <h2 className="text-xl font-semibold mb-4">Ny Anteckning</h2>

        <input
          type="text"
          placeholder="Titel"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            console.log("Title changed:", e.target.value);
          }}
          className="w-full p-2 mb-3 border rounded"
          disabled={addMutation.isPending}
        />

        <textarea
          placeholder="Innehåll (valfritt)"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full p-2 mb-4 border rounded"
          rows={4}
          disabled={addMutation.isPending}
        />

        <button
          type="submit"
          disabled={addMutation.isPending}
          className={`px-4 py-2 rounded text-white transition ${
            addMutation.isPending
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-500 hover:bg-blue-600"
          }`}
        >
          {addMutation.isPending ? "Sparar..." : "Spara anteckning"}
        </button>

        {addMutation.isError && (
          <p className="text-red-500 mt-2">
            Fel vid sparande: {String(addMutation.error)}
          </p>
        )}
      </form>

      <div className="space-y-3">
        {allNotes && allNotes.length > 0 ? (
          allNotes.map((note) => (
            <Link
              key={note.id}
              to={`/notes/${note.id}`}
              className="block p-4 border rounded-lg hover:bg-gray-100 cursor-pointer transition"
            >
              <h3 className="font-semibold text-lg">{note.title}</h3>
              {note.content && (
                <p className="text-gray-600 truncate">{note.content}</p>
              )}
              {note.createdAt && (
                <p className="text-sm text-gray-400 mt-2">
                  {new Date(note.createdAt).toLocaleDateString("sv-SE")}
                </p>
              )}
            </Link>
          ))
        ) : (
          <p className="text-gray-500">Ingen anteckningar än. Skapa en!</p>
        )}
      </div>
    </div>
  );
}

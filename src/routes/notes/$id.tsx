import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  noteByIdQueryOptions,
  useUpdateNoteMutation,
  useDeleteNoteMutation,
} from "../../utils/notes";
import { useState } from "react";

export const Route = createFileRoute("/notes/$id")({
  component: NoteDetailPage,
  loader: async ({ context, params }: any) => {
    const id = parseInt(params.id, 10);
    return await context.queryClient.ensureQueryData(noteByIdQueryOptions(id));
  },
});

function NoteDetailPage() {
  const { id } = Route.useParams();
  const noteId = parseInt(id, 10);
  const { data: note } = useSuspenseQuery(noteByIdQueryOptions(noteId));
  const updateMutation = useUpdateNoteMutation();
  const deleteMutation = useDeleteNoteMutation();
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");

  const handleSave = async () => {
    if (!title.trim()) return;
    try {
      await updateMutation.mutateAsync({
        id: noteId,
        data: { title, content },
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update note:", error);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    try {
      await deleteMutation.mutateAsync(noteId);
      await navigate({ to: "/notes" });
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  };

  if (!note) {
    return <div className="p-4">Could not find note"</div>;
  }

  return (
    <div className="container mx-auto p-4 max-w-2xl">
      <button
        onClick={() => navigate({ to: "/notes" })}
        className="mb-4 px-3 py-1 bg-gray-300 rounded hover:bg-gray-400"
      >
        ← Tillbaka
      </button>

      {isEditing ? (
        <div className="border rounded-lg p-4 bg-gray-50">
          <h2 className="text-xl font-semibold mb-4">"Edit note"</h2>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 mb-3 border rounded text-lg font-semibold"
            disabled={updateMutation.isPending}
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-2 mb-4 border rounded"
            rows={6}
            disabled={updateMutation.isPending}
          />
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              disabled={!title.trim() || updateMutation.isPending}
              className="px-4 py-2 bg-green-500 text-white rounded disabled:bg-gray-400"
            >
              {updateMutation.isPending ? "Saving..." : "Save"}
            </button>
            <button
              onClick={() => {
                setTitle(note.title);
                setContent(note.content || "");
                setIsEditing(false);
              }}
              className="px-4 py-2 bg-gray-400 text-white rounded"
            >
              Avbryt
            </button>
          </div>
          {updateMutation.isError && (
            <p className="text-red-500 mt-2">Error saving note</p>
          )}
        </div>
      ) : (
        <div>
          <h1 className="text-3xl font-bold mb-2">{note.title}</h1>
          {note.createdAt && (
            <p className="text-sm text-gray-500 mb-4">
              Skapad:{" "}
              {new Date(note.createdAt).toLocaleDateString("sv-SE", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          )}
          <p className="text-gray-700 whitespace-pre-wrap mb-6">
            {note.content || "(Empty note)"}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Redigera
            </button>
            <button
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:bg-gray-400"
            >
              {deleteMutation.isPending ? "Detlete" : "Delete"}
            </button>
          </div>
          {deleteMutation.isError && (
            <p className="text-red-500 mt-2">Fel vid borttagning</p>
          )}
        </div>
      )}
    </div>
  );
}

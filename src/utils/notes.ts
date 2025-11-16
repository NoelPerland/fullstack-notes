import {
  queryOptions,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import {
  getNotes,
  getNoteById,
  addNote,
  updateNote,
  deleteNote,
  type Note,
} from "../server/notes";

export const notesListQueryOptions = () =>
  queryOptions({
    queryKey: ["notes"],
    queryFn: async () => {
      console.log("📡 Calling getNotes from client");
      return await getNotes();
    },
  });

export const noteByIdQueryOptions = (id: number) =>
  queryOptions({
    queryKey: ["notes", id],
    queryFn: async () => {
      console.log("📡 Calling getNoteById from client, id:", id);
      return await getNoteById(id);
    },
  });

export function useAddNoteMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: { title: string; content?: string }) => {
      console.log("📡 Client: Calling addNote with:", data);
      const result = await addNote(data);
      console.log(" Client: addNote returned:", result);
      return result;
    },
    onSuccess: (newNote) => {
      console.log("✅ Mutation success, invalidating cache");
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: (error) => {
      console.error("error:", error);
    },
  });
}

export function useUpdateNoteMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: number;
      data: Partial<Omit<Note, "id" | "createdAt">>;
    }) => {
      return await updateNote(id, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
}

export function useDeleteNoteMutation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      return await deleteNote(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
}

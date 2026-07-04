import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { z } from "zod";
import { FormSchema } from "../schemas/formSchema";

export type Note = z.infer<typeof FormSchema>
const NOTES_STORAGE_KEY = "@coddex:notes";

interface NoteStorageContextData {
  data: Note[]; 
  saveNote: (newNote: Note) => Promise<void>;
  updateNote: (id: number, noteData: Pick<Note, "title" | "content">) => Promise<void>;
  deleteNote: (id: number) => Promise<void>;
}

const NoteStorageContext = createContext<NoteStorageContextData | null>(null);

export function NoteStorageProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Note[]>([]); 

  useEffect(() => {
    async function loadNotes() {
      try {
        const storedNotes = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
        if (!storedNotes) {
          return;
        }

        const parsedNotes = FormSchema.array().safeParse(JSON.parse(storedNotes));

        if (parsedNotes.success) {
          setData(parsedNotes.data);
        } else {
          console.error("Notas salvas em formato inválido", parsedNotes.error.flatten());
        }
      } catch (e) {
        console.error("Erro ao carregar as notas", e);
      }
    }

    loadNotes();
  }, []);

  async function saveNote(newNote: Note) {
    try {
      const storedNotes = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
      const parsedNotes = storedNotes
        ? FormSchema.array().safeParse(JSON.parse(storedNotes))
        : null;
      const existingNotes = parsedNotes?.success ? parsedNotes.data : data;
      const updatedNotes = [...existingNotes, newNote];

      await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(updatedNotes));
      setData(updatedNotes); 
    } catch (e) {
      console.error("Erro ao salvar a nota", e);
      throw e;
    }
  }

  async function updateNote(id: number, noteData: Pick<Note, "title" | "content">) {
    try {
      const storedNotes = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
      const parsedNotes = storedNotes
        ? FormSchema.array().safeParse(JSON.parse(storedNotes))
        : null;
      const existingNotes = parsedNotes?.success ? parsedNotes.data : data;
      const noteExists = existingNotes.some((note) => note.id === id);

      if (!noteExists) {
        throw new Error("Nota nao encontrada");
      }

      const updatedNotes = existingNotes.map((note) =>
        note.id === id ? FormSchema.parse({ ...note, ...noteData }) : note
      );

      await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(updatedNotes));
      setData(updatedNotes);
    } catch (e) {
      console.error("Erro ao atualizar a nota", e);
      throw e;
    }
  }

  async function deleteNote(id: number) {
    try {
      const storedNotes = await AsyncStorage.getItem(NOTES_STORAGE_KEY);
      const parsedNotes = storedNotes
        ? FormSchema.array().safeParse(JSON.parse(storedNotes))
        : null;
      const existingNotes = parsedNotes?.success ? parsedNotes.data : data;
      const updatedNotes = existingNotes.filter((note) => note.id !== id);

      await AsyncStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(updatedNotes));
      setData(updatedNotes);
    } catch (e) {
      console.error("Erro ao excluir a nota", e);
      throw e;
    }
  }

  return (
    <NoteStorageContext.Provider value={{ data, saveNote, updateNote, deleteNote }}>
      {children}
    </NoteStorageContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NoteStorageContext);
  if (!context) {
    throw new Error("useNotes deve ser usado dentro do NoteStorageProvider");
  }
  return context;
}

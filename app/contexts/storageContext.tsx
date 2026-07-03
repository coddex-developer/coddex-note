import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useContext, useState } from "react";

export interface Note {
  title: string;
  content: string;
}

interface NoteStorageContextData {
  data: Note[]; 
  saveNote: (newNote: Note) => Promise<void>;
}

const NoteStorageContext = createContext<NoteStorageContextData | null>(null);

export function NoteStorageProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<Note[]>([]); 

  async function saveNote(newNote: Note) {
    try {
      const existingNotesString = await AsyncStorage.getItem('@coddex:notes');
      const existingNotes = existingNotesString ? JSON.parse(existingNotesString) : [];

      const updatedNotes = [...existingNotes, newNote];

      await AsyncStorage.setItem('@coddex:notes', JSON.stringify(updatedNotes));
      setData(updatedNotes); 
    } catch (e) {
      console.error("Erro ao salvar a nota", e);
    }
  }

  return (
    <NoteStorageContext.Provider value={{ data, saveNote }}>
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
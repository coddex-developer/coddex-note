import { createContext, ReactNode, useContext, useState } from "react";

interface NoteModalContextData {
  modalIsOpen: boolean
  showModal: () => void
}

const NoteModalContext = createContext<NoteModalContextData | null>(null)

export function NoteModalProvider({ children }: { children: ReactNode }) {
  const [modalIsOpen, setModalIsOpen] = useState<boolean>(false)
  function showModal() {
    setModalIsOpen(prevState => !prevState)
  }
  return (
    <NoteModalContext.Provider value={{ modalIsOpen, showModal }}>
      {children}
    </NoteModalContext.Provider>
  )
}

export function useNoteModal() {
  const context = useContext(NoteModalContext)
  if (!context) {
    throw new Error("useNoteModal deve ser utilizado dentro de um NoteModalProvider")
  }
  return context
}
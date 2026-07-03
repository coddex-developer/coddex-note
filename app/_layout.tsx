import "@/app/global.css";
import { Slot } from "expo-router";
import Toast from "react-native-toast-message";
import { NoteModalProvider } from "./contexts/modalContext";

export default function RootLayout() {
  return (
    <NoteModalProvider>
      <Slot />
      <Toast />
    </NoteModalProvider>
  )
}

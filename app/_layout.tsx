import "@/app/global.css";
import { Slot } from "expo-router";
import Toast from "react-native-toast-message";
import HeaderComponent from "./components/HeaderComponent";
import { NoteModalProvider } from "./contexts/modalContext";
import { NoteStorageProvider } from "./contexts/storageContext";

export default function RootLayout() {
  return (
    <NoteStorageProvider>
      <NoteModalProvider>
        <HeaderComponent>
          <Slot />
        </HeaderComponent>
        <Toast />
      </NoteModalProvider>
    </NoteStorageProvider>
  )
}

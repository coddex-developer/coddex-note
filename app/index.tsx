import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import HeaderComponent from "./components/HeaderComponent";
import HistoryNoteComponent from "./components/HistoryNoteComponent";
import ModalComponent from "./components/ModalComponent";
import { useNoteModal } from "./contexts/modalContext";

export default function Index() {
  const { showModal } = useNoteModal()
  return (
    <>
      <HeaderComponent />
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1"
      >

        <View className="py-8 px-6 flex-col gap-10">

          <View className="flex-col gap-6 items-center">
            <TouchableOpacity onPress={showModal} className="bg-blue-600 -left-32 rounded-full py-3 px-8 shadow-sm active:bg-blue-700">
              <Text className="text-white font-bold text-base text-center tracking-wide">
                + Nova Nota
              </Text>
            </TouchableOpacity>
            <Image className="w-60 h-60 p-0 -mb-8 mx-auto flex flex-row" source={require("@/assets/images/notes.png")} resizeMode="contain" />
            <Text className="text-center text-gray-800 font-extrabold text-5xl mt-4">
              Bem-vindo ao {"\n"}CoddeX <Text className="text-blue-500">Note</Text>
            </Text>
          </View>

          <View className="mt-4">
            <Text className="text-gray-700 font-bold text-lg mb-4">
              Histórico de notas
            </Text>
            <HistoryNoteComponent />
          </View>
        </View>
      </ScrollView>
      <ModalComponent />
    </>
  );
}

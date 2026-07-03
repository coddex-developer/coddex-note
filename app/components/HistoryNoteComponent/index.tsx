import { useNotes } from "@/app/contexts/storageContext";
import { FlatList, Text, TouchableOpacity, View } from "react-native";

export default function HistoryNoteComponent() {
    const { data } = useNotes()
    return (
        <>
            <View className="flex-col gap-3">
                <FlatList data={data} keyExtractor={(item, index) => item.title + index} renderItem={({ item }) => (
                    <>
                        <TouchableOpacity className="bg-white border border-blue-100 rounded-2xl p-4 flex-row justify-between items-center shadow-sm">
                            <View className="flex-row items-center gap-3">
                                <View className="w-2 h-8 bg-blue-500 rounded-full" />
                                <Text className="text-gray-800 font-semibold text-base">
                                    {item.title}
                                </Text>
                            </View>

                            <View className="bg-blue-50 p-2 rounded-full">
                                <Text className="text-blue-600 font-bold">{">"}</Text>
                            </View>
                        </TouchableOpacity>
                    </>
                )} />
            </View>
        </>
    )
}
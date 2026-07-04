import { useNotes } from "@/app/contexts/storageContext";
import { Link } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function HistoryNoteComponent() {
    const { data } = useNotes()

    if (data.length === 0) {
        return (
            <Text className="text-gray-500 text-base">
                Nenhuma nota salva ainda.
            </Text>
        )
    }

    return (
        <View className="flex-col gap-3">
            {data.map((item) => (
                <Link key={item.id} href={{ pathname: "/[id]", params: { id: item.id } }} asChild>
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
                </Link>
            ))}
        </View>
    )
}

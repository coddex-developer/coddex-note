import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";
import { useNotes } from "./contexts/storageContext";

export default function NoteDetailsPage() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { data, updateNote, deleteNote } = useNotes();
    const noteId = Number(id);
    const note = data.find((item) => item.id === noteId);
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
        if (note) {
            setTitle(note.title);
            setContent(note.content);
        }
    }, [note]);

    async function handleUpdateNote() {
        try {
            await updateNote(noteId, { title, content });
            setIsEditing(false);
            Toast.show({
                type: "success",
                text1: "Nota atualizada com sucesso!"
            });
        } catch {
            Toast.show({
                type: "error",
                text1: "Erro",
                text2: "Nao foi possivel atualizar a nota."
            });
        }
    }

    async function handleDeleteNote() {
        try {
            await deleteNote(noteId);
            Toast.show({
                type: "success",
                text1: "Nota excluida com sucesso!"
            });
            router.replace("..");
        } catch {
            Toast.show({
                type: "error",
                text1: "Erro",
                text2: "Nao foi possivel excluir a nota."
            });
        }
    }

    function confirmDeleteNote() {
        Alert.alert(
            "Excluir nota",
            "Essa acao nao pode ser desfeita.",
            [
                { text: "Cancelar", style: "cancel" },
                { text: "Excluir", style: "destructive", onPress: handleDeleteNote }
            ]
        );
    }

    return (
        <View className="flex-1 bg-slate-50">

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerClassName="px-6 py-6"
            >
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="self-start flex-row items-center gap-2 bg-white border border-blue-100 rounded-full px-4 py-3 shadow-sm active:bg-blue-50"
                >
                    <Ionicons name="arrow-back" size={18} color="#2563eb" />
                    <Text className="text-blue-600 font-bold">Voltar</Text>
                </TouchableOpacity>

                {note ? (
                    <View className="mt-8">
                        <View className="bg-blue-600 rounded-3xl px-5 py-6 shadow-sm">
                            <View className="flex-row items-center gap-3 mb-5">
                                <View className="w-12 h-12 rounded-2xl bg-white/20 items-center justify-center">
                                    <Ionicons name="document-text-outline" size={26} color="#ffffff" />
                                </View>
                                <View className="flex-1">
                                    <Text className="text-blue-100 font-semibold text-sm">
                                        Nota #{note.id}
                                    </Text>
                                    <Text className="text-white font-extrabold text-3xl mt-1">
                                        {note.title}
                                    </Text>
                                </View>
                            </View>

                            <View className="h-1 w-20 bg-white/40 rounded-full" />
                        </View>

                        <View className="mt-6 bg-white border border-slate-100 rounded-3xl p-5 shadow-sm">
                            {isEditing ? (
                                <View className="gap-4">
                                    <View>
                                        <Text className="text-slate-400 font-bold uppercase text-xs mb-2">
                                            Titulo
                                        </Text>
                                        <TextInput
                                            value={title}
                                            onChangeText={setTitle}
                                            placeholder="Titulo da nota"
                                            placeholderTextColor="#94a3b8"
                                            className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-900 font-bold text-lg"
                                        />
                                    </View>

                                    <View>
                                        <Text className="text-slate-400 font-bold uppercase text-xs mb-2">
                                            Conteudo
                                        </Text>
                                        <TextInput
                                            value={content}
                                            onChangeText={setContent}
                                            placeholder="Escreva o conteudo da nota"
                                            placeholderTextColor="#94a3b8"
                                            multiline
                                            textAlignVertical="top"
                                            className="bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-slate-900 text-base min-h-[180px]"
                                        />
                                    </View>
                                </View>
                            ) : (
                                <>
                                    <Text className="text-slate-400 font-bold uppercase text-xs mb-3">
                                        Conteudo
                                    </Text>
                                    <Text className="text-slate-800 text-lg leading-8">
                                        {note.content || "Esta nota ainda nao tem conteudo."}
                                    </Text>
                                </>
                            )}
                        </View>

                        <View className="mt-6 flex-row gap-3">
                            {isEditing ? (
                                <>
                                    <TouchableOpacity
                                        onPress={handleUpdateNote}
                                        className="flex-1 bg-blue-600 rounded-2xl py-4 items-center active:bg-blue-700"
                                    >
                                        <Text className="text-white font-extrabold text-base">Salvar</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        onPress={() => {
                                            setTitle(note.title);
                                            setContent(note.content);
                                            setIsEditing(false);
                                        }}
                                        className="flex-1 bg-slate-200 rounded-2xl py-4 items-center active:bg-slate-300"
                                    >
                                        <Text className="text-slate-700 font-extrabold text-base">Cancelar</Text>
                                    </TouchableOpacity>
                                </>
                            ) : (
                                <>
                                    <TouchableOpacity
                                        onPress={() => setIsEditing(true)}
                                        className="flex-1 flex-row justify-center items-center gap-2 bg-blue-600 rounded-2xl py-4 active:bg-blue-700"
                                    >
                                        <Ionicons name="create-outline" size={19} color="#ffffff" />
                                        <Text className="text-white font-extrabold text-base">Editar</Text>
                                    </TouchableOpacity>

                                    <TouchableOpacity
                                        onPress={confirmDeleteNote}
                                        className="flex-1 flex-row justify-center items-center gap-2 bg-red-50 border border-red-100 rounded-2xl py-4 active:bg-red-100"
                                    >
                                        <Ionicons name="trash-outline" size={19} color="#dc2626" />
                                        <Text className="text-red-600 font-extrabold text-base">Excluir</Text>
                                    </TouchableOpacity>
                                </>
                            )}
                        </View>
                    </View>
                ) : (
                    <View className="mt-16 bg-white border border-slate-100 rounded-3xl p-8 items-center shadow-sm">
                        <View className="w-16 h-16 rounded-2xl bg-blue-50 items-center justify-center mb-4">
                            <Ionicons name="search-outline" size={30} color="#2563eb" />
                        </View>
                        <Text className="text-slate-900 font-extrabold text-2xl text-center">
                            Nota nao encontrada
                        </Text>
                        <Text className="text-slate-500 text-base text-center mt-3 leading-6">
                            Essa nota pode ter sido removida ou ainda esta carregando.
                        </Text>
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

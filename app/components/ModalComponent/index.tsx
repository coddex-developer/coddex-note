import { useNoteModal } from "@/app/contexts/modalContext";
import { useNotes } from "@/app/contexts/storageContext";
import { FormSchema } from "@/app/schemas/formSchema";
import { useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, Text, TextInput, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";

export default function ModalComponent() {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const { saveNote } = useNotes()
    const { modalIsOpen, showModal } = useNoteModal()
    async function saveData(title: string, content: string) {
        const id = Date.now()
        const formData = FormSchema.safeParse({ id, title, content })
        if (formData.success) {
            try {
                await saveNote(formData.data)
                Toast.show({
                    type: "success",
                    text1: `Nota ${title} salva com sucesso!`
                })
                setTitle("")
                setContent("")
                showModal();
            } catch {
                Toast.show({
                    type: "error",
                    text1: "Erro",
                    text2: "Nao foi possivel salvar a nota.",
                    text2Style: { fontSize: 12 }
                })
            }
            return
        } else {
            const error = formData.error.flatten().fieldErrors
            Toast.show({
                type: "error",
                text1: `Erro`,
                text2: `${error.id ?? error.title ?? error.content}!`,
                text2Style: { fontSize: 12 }
            })
        }
    }
    return (
        <>
            <Modal
                visible={modalIsOpen}
                animationType="slide"
                transparent={true}
                onRequestClose={showModal}
            >

                <View className="flex-1 justify-end bg-neutral-900/60">

                    <KeyboardAvoidingView
                        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                        className="bg-white rounded-t-3xl p-6 shadow-xl"
                    >

                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-2xl font-extrabold text-gray-800">Nova Nota</Text>
                            <TouchableOpacity
                                onPress={showModal}
                                className="bg-gray-100 w-8 h-8 rounded-full items-center justify-center"
                            >
                                <Text className="text-gray-500 font-bold text-lg">X</Text>
                            </TouchableOpacity>
                        </View>

                        <View className="flex-col gap-4 mb-6 pb-32">
                            <TextInput
                                placeholder="Título da nota"
                                placeholderTextColor="#9ca3af"
                                value={title}
                                onChangeText={setTitle}
                                className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-800 font-semibold text-lg"
                            />

                            <TextInput
                                placeholder="Comece a escrever sua ideia..."
                                placeholderTextColor="#9ca3af"
                                value={content}
                                onChangeText={setContent}
                                multiline={true}
                                numberOfLines={4}
                                textAlignVertical="top"
                                className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-gray-800 min-h-[120px]"
                            />

                            <TouchableOpacity
                                className="bg-blue-600 rounded-xl py-4 items-center shadow-sm active:bg-blue-700"
                                onPress={() => saveData(title, content)}
                            >
                                <Text className="text-white font-bold text-lg tracking-wide">
                                    Salvar Nota
                                </Text>
                            </TouchableOpacity>
                        </View>

                    </KeyboardAvoidingView>
                </View>
            </Modal>
        </>
    )
}

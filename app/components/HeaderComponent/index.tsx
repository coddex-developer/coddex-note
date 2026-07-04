import Constants from "expo-constants";
import { ReactNode } from "react";
import { Image, StatusBar, Text, View } from "react-native";
const statusBarHeight = Constants.statusBarHeight
type HeaderProps = {
    children: ReactNode
}
export default function HeaderComponent({ children }: HeaderProps) {
    return (
        <>
            <View style={{ marginTop: statusBarHeight + 8 }} className="bg-neutral-950 flex flex-row justify-between items-center px-3 h-16">
                <StatusBar
                    barStyle="default"
                    backgroundColor="transparent"
                    translucent={false}
                />
                <Image className="w-10 h-10" source={require("@/assets/images/logo.png")} />
                <Text className="text-gray-50 font-bold text-2xl">CoddeX <Text className="text-blue-500 font-bold text-2xl">Note.</Text></Text>
            </View>
            {children}
            <View>
                <Text>Footer</Text>
            </View>
        </>
    )
}
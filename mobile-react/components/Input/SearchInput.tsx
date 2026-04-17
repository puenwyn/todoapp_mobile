import AntDesign from "@expo/vector-icons/AntDesign"
import Feather from "@expo/vector-icons/Feather"
import { LinearGradient } from "expo-linear-gradient"
import { TextInput, TouchableOpacity, View } from "react-native"

type Props = {
    value?: string,
    onChange?: (value: string) => void,
    placeholder?: string
}

export default function SearchInput({ value, onChange, placeholder = "Search..." }: Props) {
    return (
        <View
            style={{
                flexDirection: "row",
                alignItems: "center",
                backgroundColor: "#F9F9F9",
                borderRadius: 30,
                marginTop: 15,
                paddingLeft: 10,
                paddingRight: 5,
            }}
        >
            <TextInput
                value={value}
                onChangeText={onChange}
                placeholder="Search..."
                style={{
                    flex: 1,
                    height: 50,
                    fontSize: 18,
                }}
            />

            {value && value.length > 0 && (
                <TouchableOpacity
                    onPress={() => onChange?.("")}
                    style={{
                        marginRight: 8,
                    }}
                >
                    <AntDesign name="close" size={20} color="black" />
                </TouchableOpacity>
            )}

            {/* Search button */}
            <LinearGradient
                colors={["#6EC1FF", "#A78BFA", "#FBCFE8"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                    height: 40,
                    width: 40,
                    borderRadius: 20,
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <TouchableOpacity>
                    <Feather name="search" size={18} color="white" />
                </TouchableOpacity>
            </LinearGradient>
        </View>
    )
}
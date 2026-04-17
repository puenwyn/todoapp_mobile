import { useDeleteTodo } from "@/hooks/todos/useDeleteTodo";
import { TodoResponse } from "@/schemas/todo.schema";
import Feather from "@expo/vector-icons/Feather";
import { LinearGradient } from "expo-linear-gradient";
import { Alert, Pressable, Text, TouchableOpacity, View } from "react-native";

type Props = {
    data: TodoResponse
}

export default function TodoCard({ data }: Props) {

    const { deleteMutate, loading } = useDeleteTodo({ id: data.id });

    const createdAt = new Date(data.createdAt);

    const dateNow = new Date();
    const checkedDeadline = data.deadline && dateNow >= new Date(data.deadline);

    return (
        <Pressable onLongPress={() => {
            Alert.alert(
                "Todo Options",
                data.title,
                [
                    { text: "Cancel", style: "cancel" },
                    { text: "Delete", style: "destructive", onPress: () => {
                        deleteMutate.mutate();
                    } },
                ]
            );
        }}>
            <View
                style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center", // 🔥 QUAN TRỌNG
                    backgroundColor: "#fff",
                    padding: 12,
                    borderRadius: 12,

                    // shadow
                    elevation: 4,
                    shadowColor: "#000",
                    shadowOpacity: 0.2,
                    shadowOffset: { width: 0, height: 2 },
                    shadowRadius: 4,
                }}
            >
                <View style={{ flex: 1, paddingEnd: 15 }}>
                    <Text
                        numberOfLines={1}
                        ellipsizeMode="tail"
                        style={{ fontSize: 18, fontWeight: "bold" }}
                    >
                        {data.title}
                    </Text>
                    <Text style={{ fontSize: 15 }}>Created at: {createdAt.toDateString()}</Text>
                    {data.deadline && (
                        <View style={{ flexDirection: "row", alignItems: "center", gap: 6, marginTop: 4, }}>
                            <Feather
                                name="clock"
                                size={18}
                                color={checkedDeadline ? "red" : "green"}
                            />

                            <Text style={{ fontSize: 15 }}>
                                {new Date(data.deadline).toDateString()}
                            </Text>
                        </View>
                    )}
                </View>
                <TouchableOpacity style={{ flexShrink: 0 }}>
                    <LinearGradient
                        colors={["#6EC1FF", "#A78BFA", "#FBCFE8"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={{
                            padding: 10,
                            borderRadius: 12,
                            justifyContent: "center",
                            alignItems: "center",
                        }}
                    >
                        <Feather name="edit" size={18} color="white" />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </Pressable >
    )
}
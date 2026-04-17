import { ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import Toast from "react-native-toast-message";
import { SafeAreaView } from "react-native-safe-area-context";
import Feather from '@expo/vector-icons/Feather';
import AntDesign from '@expo/vector-icons/AntDesign';
import { useState } from "react";
import SearchInput from "@/components/Input/SearchInput";
import { TodoResponse } from "@/schemas/todo.schema";
import TodoCard from "@/components/Card/TodoCard";
import DraggableFAB from "@/components/Button/DraggableButton";
import { useGetAllTodos } from "@/hooks/todos/useGetAll";

export default function HomeScreen() {

    const [value, setValue] = useState("");
    const { data } = useGetAllTodos(value);

    // if (!data) return <Text>Loading...</Text>

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }} edges={["top", "bottom"]}>
            <View style={{ flex: 1, paddingHorizontal: 15, paddingVertical: 10 }}>
                <View style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View>
                        <Text style={{ fontSize: 35, fontWeight: 'bold', fontFamily: 'Inter' }}>Todos</Text>
                        <Text>{new Date().toDateString()}</Text>
                    </View>
                    <Feather name="calendar" size={24} color="black" />
                </View>

                <SearchInput value={value} onChange={setValue} />

                <ScrollView
                    nestedScrollEnabled={true}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 5, paddingVertical: 10, gap: 15 }}>
                    {data?.map((todo) => (
                        <TodoCard key={todo.id} data={todo} />
                    ))}
                </ScrollView>

                <DraggableFAB />
            </View>
            <Toast />
        </SafeAreaView>
    )
}
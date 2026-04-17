import { showLocalNotification } from "@/helper/showNotification"
import { todoService } from "@/services/todoService"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { Alert } from "react-native"
import Toast from "react-native-toast-message"

export const useDeleteTodo = ({ id }: { id: string }) => {
    const queryClient = useQueryClient();

    const deleteMutate = useMutation({
        mutationFn: () => todoService.delete(id),
        onSuccess: () => {
            Toast.show({
                type: "success",
                text1: "Xoá thành công",
                text2: "Todo đã được xoá",
            });
            queryClient.invalidateQueries({
                queryKey: ["todos"],
            });
        },

        onError: () => {
            Toast.show({
                type: "error",
                text1: "Xoá không thành công",
                text2: "Todo chưa được xoá",
            });
        },
    })
    return {
        deleteMutate,
        loading: deleteMutate.isPending
    }
}
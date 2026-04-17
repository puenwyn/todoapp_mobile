import { TodoResponse } from "@/schemas/todo.schema";
import { todoService } from "@/services/todoService";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export const useGetAllTodos = (search?: string) => {
    const { data } = useQuery<TodoResponse[]>({
        queryKey: ["todos", search],
        queryFn: () => todoService.getAll(search),
        placeholderData: (prev) => prev
    })
    console.log(todoService.getAll)
    return { data }
}
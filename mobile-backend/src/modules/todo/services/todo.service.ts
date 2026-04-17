import { Injectable, NotFoundException } from "@nestjs/common";
import { TodoRepository } from "../repositories/todo.repository";
import { TodoRequestDTO, TodoResponseDTO } from "../dtos/todo.dto";

@Injectable()
export class TodoService {
    constructor(private readonly todoRepo: TodoRepository) { }

    async getAll(title?: string): Promise<TodoResponseDTO[]> {
        const todos = await this.todoRepo.findTodo(title);
        return todos.map((todo) => ({
            id: todo.id,
            title: todo.title,
            content: todo.content ?? "",
            deadline: todo.deadline ? todo.deadline.toISOString() : "",
            createdAt: todo.createdAt.toISOString()
        }));
    }

    async getById(id: string): Promise<TodoResponseDTO> {
        const todo = await this.todoRepo.findById(id);

        if (!todo) throw new NotFoundException("Todo is not found!");

        return {
            id: todo.id,
            title: todo.title,
            content: todo.content ?? "",
            deadline: todo.deadline ? todo.deadline.toISOString() : "",
            createdAt: todo.createdAt.toISOString()
        }
    }

    async create(data: TodoRequestDTO): Promise<TodoResponseDTO> {
        const todo = await this.todoRepo.create({
            title: data.title,
            content: data.content,
            deadline: data.deadline,
        });

        return {
            id: todo.id,
            title: todo.title,
            content: todo.content ?? "",
            deadline: todo.deadline ? todo.deadline.toISOString() : "",
            createdAt: todo.createdAt.toISOString()
        }
    }

    async update(id: string, data: TodoRequestDTO): Promise<TodoResponseDTO> {
        const todo = await this.todoRepo.findById(id);

        if (!todo) throw new NotFoundException("Todo is not found!");

        const updatedTodo = await this.todoRepo.update(id, data);
        return {
            id: updatedTodo.id,
            title: updatedTodo.title,
            content: updatedTodo.content ?? "",
            deadline: updatedTodo.deadline ? updatedTodo.deadline.toISOString() : "",
            createdAt: updatedTodo.createdAt.toISOString()
        }
    }

    async delete(id: string): Promise<void> {
        const todo = await this.todoRepo.findById(id);

        if (!todo) throw new NotFoundException("Todo is not found!");

        await this.todoRepo.delete(todo.id);
    }
}
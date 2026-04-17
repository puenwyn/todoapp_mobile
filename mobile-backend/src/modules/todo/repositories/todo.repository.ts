import { Injectable } from "@nestjs/common";
import { Prisma, Todo } from "generated/prisma/client";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class TodoRepository {
    constructor(private readonly prisma: PrismaService) { }

    async findById(id: string): Promise<Todo | null> {
        return this.prisma.todo.findUnique({ where: { id } });
    }

    async create(data: Prisma.TodoCreateInput): Promise<Todo> {
        return this.prisma.todo.create({ data });
    }

    async update(id: string, data: Prisma.TodoUpdateInput): Promise<Todo> {
        return this.prisma.todo.update({ where: { id }, data });
    }

    async delete(id: string): Promise<void> {
        await this.prisma.todo.delete({ where: { id } });
    }

    async findTodo(title?: string): Promise<Todo[]> {
        return this.prisma.todo.findMany({
            where: {
                title: {
                    contains: title,
                    mode: 'insensitive'
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        })
    }
}
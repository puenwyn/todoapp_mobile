import { Module } from "@nestjs/common";
import { PrismaModule } from "src/prisma/prisma.module";
import { TodoController } from "./todo.controller";
import { TodoService } from "./services/todo.service";
import { TodoRepository } from "./repositories/todo.repository";

@Module({
    imports: [PrismaModule],
    controllers: [TodoController],
    providers: [TodoService, TodoRepository],
    exports: [TodoService]
})
export class TodoModule { }
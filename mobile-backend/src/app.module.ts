import { Module } from "@nestjs/common";
import { AppConfigModule } from "./config/app-config.module";
import { PrismaModule } from "./prisma/prisma.module";
import { TodoModule } from "./modules/todo/todo.module";

@Module({
    imports: [AppConfigModule, PrismaModule, TodoModule]
})
export class AppModule { }
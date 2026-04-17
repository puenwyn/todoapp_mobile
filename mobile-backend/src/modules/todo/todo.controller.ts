import { Body, Controller, Delete, Get, HttpStatus, Param, Post, Put, Query } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { TodoService } from "./services/todo.service";
import { SearchRequest, TodoRequestDTO } from "./dtos/todo.dto";

@Controller("todo")
@ApiTags("Todo")
export class TodoController {
    constructor(private readonly todoService: TodoService) { }

    @Get()
    @ApiOperation({ summary: "Get list todos" })
    @ApiResponse({ status: HttpStatus.OK, description: "Get todos list successfully!" })
    @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: "There is an error occur!" })
    async getAll(@Query() query: SearchRequest) {
        return await this.todoService.getAll(query.title);
    }

    @Get(":id")
    @ApiOperation({ summary: "Get detail todo" })
    @ApiResponse({ status: HttpStatus.OK, description: "Get detail successfully!" })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: "Todo is not found!" })
    @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: "There is an error occur!" })
    async getById(@Param("id") id: string) {
        return await this.todoService.getById(id);
    }

    @Post()
    @ApiOperation({ summary: "Create new todo" })
    @ApiResponse({ status: HttpStatus.CREATED, description: "Created todo successfully!" })
    @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: "There is an error occur!" })
    async create(@Body() body: TodoRequestDTO) {
        return await this.todoService.create(body);
    }

    @Put(":id")
    @ApiOperation({ summary: "Update todo" })
    @ApiResponse({ status: HttpStatus.OK, description: "Updated todo successfully!" })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: "Todo is not found!" })
    @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: "There is an error occur!" })
    async update(@Param("id") id: string, @Body() body: TodoRequestDTO) {
        return await this.todoService.update(id, body);
    }

    @Delete(":id")
    @ApiOperation({ summary: "Delete todo" })
    @ApiResponse({ status: HttpStatus.OK, description: "Deleted todo successfully!" })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: "Todo is not found!" })
    @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: "There is an error occur!" })
    async delete(@Param("id") id: string) {
        return await this.todoService.delete(id);
    }
}
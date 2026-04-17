import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import { IsDate, IsOptional, IsString } from "class-validator";

export class TodoRequestDTO {
    @ApiProperty({
        example: "Learning NestJS",
        description: "Title of Todo",
        required: true
    })
    @IsString()
    title!: string;

    @ApiPropertyOptional({
        example: "Study swagger integration",
        description: "Content of Todo"
    })
    @IsString()
    @IsOptional()
    content?: string;

    @ApiPropertyOptional({
        example: new Date().toISOString(),
        description: "Deadline of Todo"
    })
    @IsOptional()
    @Transform(({ value }) => (value ? new Date(value) : undefined))
    @IsDate()
    deadline?: Date;
}

export class TodoResponseDTO {
    @ApiProperty({
        description: "Id of Todo"
    })
    @IsString()
    id!: string;

    @ApiProperty({
        description: "Title of Todo"
    })
    @IsString()
    title!: string;

    @ApiProperty({
        description: "Content of Todo"
    })
    @IsString()
    @IsOptional()
    content?: string;

    @ApiProperty({
        description: "Deadline of Todo"
    })
    @IsOptional()
    @IsString()
    deadline?: string;

    @ApiProperty({
        description: "Created date of Todo"
    })
    @IsOptional()
    @IsString()
    createdAt!: string;
}

export class SearchRequest {
    @ApiPropertyOptional({
        example: "abc",
        description: "String to search"
    })
    @IsString()
    @IsOptional()
    title?: string;
}
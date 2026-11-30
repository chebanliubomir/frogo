import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform, Type } from "class-transformer";
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from "class-validator";
import type { MulterFile } from "../interfaces/multer-file";

export class CreatePostDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ default: "Test post" })
  title: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ default: "Test description" })
  description: string;

  @IsOptional()
  @Transform(({ value }) => {
    if (value === "true" || value === true) return true;
    if (value === "false" || value === false) return false;
    return value;
  })
  @IsBoolean()
  @ApiPropertyOptional({ default: false, description: "Hidden post or not" })
  hidden?: boolean = false;

  @Type(() => Number)
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({ default: 0 })
  price: number;

  // Оставляем только @ApiProperty для Swagger. Валидация файла переносится в контроллер!
  @ApiProperty({
    type: "string",
    format: "binary",
    description: "Presentation file",
  })
  presentation: MulterFile;

  @ApiProperty({
    type: "array",
    items: { type: "string", format: "binary" },
    description: "Images file for post",
  })
  postImages: MulterFile[];
}

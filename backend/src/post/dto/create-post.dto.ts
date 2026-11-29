import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsNumber, IsString } from "class-validator";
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

  @IsBoolean()
  @IsNotEmpty()
  @ApiProperty({ default: false })
  hidden: boolean;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({ default: 0 })
  price: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: "string",
    format: "binary",
    description: "Presentation file",
  })
  presentation: MulterFile[];

  @IsNotEmpty()
  @ApiProperty({
    type: "array",
    items: { type: "string", format: "binary" },
    description: "Images file for post",
  })
  postImages: MulterFile[];
}

import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsNotEmpty, IsNumber, IsString } from "class-validator";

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
  @ApiProperty({ default: 'presentation.pptx' })
  presentation: string;

  @IsNotEmpty()
  @ApiProperty({ default: ['images1.jpg', 'images2.jpg', 'images3.jpg'] })
  postImages: string[]
}

import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString, Max, MinLength } from "class-validator";

export class CreateCommentDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({ default: 57 })
  postId: number;

  @IsString()
  @IsNotEmpty()
  @MinLength(1)
  @Max(500)
  @ApiProperty({ default: "Comment for post" })
  comment: string;
}

import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateCommentDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({ default: "User ID" })
  userId: number;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({ default: "Post ID" })
  postId: number;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ default: "Comment for post" })
  comment: string;
}

import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber } from "class-validator";

export class CreateBasketDto {
  @IsNumber()
  @IsNotEmpty()
  @ApiProperty({ default: "Post ID" })
  postId: number;
}

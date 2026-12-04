import { ApiProperty } from "@nestjs/swagger";
import { Baskets } from "../../generated/prisma/client";

export class BasketEntity implements Baskets {
  constructor(partial: Partial<BasketEntity>) {
    Object.assign(this, partial);
  }

  @ApiProperty({ description: "Basket identifier" })
  id: number;
  @ApiProperty({ description: "User basket identifier" })
  userId: number;
  @ApiProperty({ description: "Post identifier then is storage in basket user" })
  postId: number;
}

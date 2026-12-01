import { ApiProperty } from "@nestjs/swagger";
import { Comments } from "../../generated/prisma/client";

export class CommentEntity implements Comments {
  constructor(partial: Partial<CommentEntity>) {
    Object.assign(this, partial);
  }

  @ApiProperty({ description: "Comment identifier", nullable: false })
  id: number;

  @ApiProperty({ description: "Comment content", nullable: false })
  comment: string;

  @ApiProperty({ description: "User identifier", nullable: false })
  userId: number;

  @ApiProperty({ description: "Post identifier", nullable: false })
  postId: number;

  @ApiProperty({ description: "Comment creation date", nullable: false })
  createdAt: Date | null;

  @ApiProperty({ description: "Comment update date", nullable: false })
  updatedAt: Date | null;
}

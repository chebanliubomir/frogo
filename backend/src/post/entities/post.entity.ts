import { ApiProperty } from "@nestjs/swagger";
import { Posts } from "../../generated/prisma/client";

export class PostEntity implements Posts {
  constructor(partial: Partial<PostEntity>) {
    Object.assign(this, partial);
  }

  @ApiProperty({ description: "Post identifier", nullable: false })
  id: number;

  @ApiProperty({ description: "Title", nullable: false })
  title: string;

  @ApiProperty({ description: "Description", nullable: false })
  description: string;

  @ApiProperty({ description: "Views", nullable: false })
  views: number;

  @ApiProperty({ description: "Downloads", nullable: false })
  downloads: number;

  @ApiProperty({ description: "Edited", nullable: false })
  edited: boolean;

  @ApiProperty({ description: "Hidden", nullable: false })
  hidden: boolean;

  @ApiProperty({ description: "Price", nullable: false })
  price: number;

  @ApiProperty({ description: "Purchases", nullable: false })
  purchases: number;

  @ApiProperty({ description: "Post creation data" })
  updatedAt: Date;

  @ApiProperty({ description: "User updated profile" })
  createdAt: Date;

  @ApiProperty({ description: "Array post images" })
  postImages: [];

  @ApiProperty({ description: "Presentation name" })
  presentation: string;

  @ApiProperty({ description: "Array comments for post" })
  comments: [];

  @ApiProperty({ description: "Which baskets is the post in" })
  basketPosts: [];
}

import { ApiProperty } from "@nestjs/swagger";
import { Roles, Users } from "../../generated/prisma/client";
import { Exclude } from "class-transformer";

export class UserEntity implements Users {
  constructor(partial: Partial<UserEntity>) {
    Object.assign(this, partial);
  }

  @ApiProperty({ description: "User identifier", nullable: false })
  id: number;

  @ApiProperty({ description: "User avatar", nullable: true })
  avatar: string;

  @ApiProperty({ description: "User name", nullable: false })
  name: string;

  @ApiProperty({ description: "User surname", nullable: false })
  surname: string;

  @ApiProperty({ description: "User email", nullable: false })
  email: string;

  @ApiProperty({ description: "User password", nullable: false })
  @Exclude()
  password: string;

  @ApiProperty({ description: "User role", enum: Roles, default: Roles.USER })
  role: Roles;

  @ApiProperty({ description: "User is activated status", default: false })
  isActivated: boolean;

  @ApiProperty({ description: "User is activated link", nullable: true })
  activatedLink: string;

  @ApiProperty({ description: "User is reset password link", nullable: true })
  resetPasswordLink: string;

  @ApiProperty({ description: "User creation data" })
  createdAt: Date;

  @ApiProperty({ description: "User updated profile" })
  updatedAt: Date;

  @ApiProperty({ description: "User token" })
  token: string;

  @ApiProperty({ description: "User basket" })
  basket: [];

  @ApiProperty({ description: "All comments by user" })
  comments: [];
}

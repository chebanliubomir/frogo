import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { Users } from "../generated/prisma/client";
import { plainToInstance } from "class-transformer";
import { UserEntity } from "./entities/user.entity";
@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  public async createUser(user: Users): Promise<UserEntity> {
    const createUser = await this.prisma.users.create({
      data: {
        avatar: user.avatar,
        name: user.name,
        surname: user.surname,
        email: user.email,
        password: user.password,
        activatedLink: user.activatedLink,
      },
    });

    return plainToInstance(UserEntity, createUser);
  }

  public async getUserById(id: number): Promise<Users | null> {
    return await this.prisma.users.findUnique({ where: { id } });
  }

  public async getUserByEmail(email: string): Promise<Users | null> {
    return await this.prisma.users.findUnique({ where: { email } });
  }

  public async getUserByActivatedLink(
    activatedLink: string,
  ): Promise<Users | null> {
    return await this.prisma.users.findUnique({
      where: { activatedLink },
    });
  }

  public async getUserByResetPasswordLink(link: string) {
    return this.prisma.users.findUnique({ where: { resetPasswordLink: link } });
  }

  public async updateUser(
    id: number,
    data: Partial<Users>,
  ): Promise<UserEntity> {
    const updatedUser = await this.prisma.users.update({
      where: { id },
      data,
    });

    return plainToInstance(UserEntity, updatedUser);
  }

  public async getAllUsers(): Promise<UserEntity[]> {
    const users = await this.prisma.users.findMany();
    return users.map((user) => plainToInstance(UserEntity, user));
  }
}

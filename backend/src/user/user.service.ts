import { BadRequestException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { Users } from "../generated/prisma/client";

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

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

  public async getAllUsers(): Promise<Users[]> {
    return this.prisma.users.findMany();
  }
}

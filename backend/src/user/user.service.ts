import { BadRequestException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { Users } from "../generated/prisma/client";

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  public async getUserById(id: number): Promise<Users> {
    const user = await this.prisma.users.findUnique({ where: { id } });
    if (!user) {
      throw new BadRequestException({ message: "User not found.", code: 404 });
    }
    return user;
  }

  public async getUserByEmail(email: string): Promise<Users> {
    const user = await this.prisma.users.findUnique({ where: { email } });
    if (!user) {
      throw new BadRequestException({ message: "User not found.", code: 404 });
    }
    return user;
  }

  public async getUserByActivatedLink(activatedLink: string): Promise<Users> {
    const user = await this.prisma.users.findUnique({
      where: { activatedLink },
    });
    if (!user) {
      throw new BadRequestException({ message: "User not found.", code: 404 });
    }
    return user;
  }

  public async getAllUsers():Promise<Users[]> {
    const users = this.prisma.users.findMany();
    if (!users) {
      throw new BadRequestException({ message: "User not found.", code: 404 });
    }
    return users;
  }
}

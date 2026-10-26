import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  public async getUserById(id: number) {
    const user = await this.prisma.users.findUnique({ where: { id } });
    if(!user) {
        return
    }
    console.log(user)
    return
  }
}

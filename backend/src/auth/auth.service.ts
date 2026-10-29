import bcrypt from "bcrypt";
import { ConflictException, Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { UserService } from "../user/user.service";
import { AuthDto } from "./dto/auth.dto";
import { UserEnity } from "../user/entities/user.entity";
import { JwtService } from "@nestjs/jwt";
import { v4 as uuidv4 } from "uuid";
import { plainToInstance } from "class-transformer";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly user: UserService,
    private readonly jwt: JwtService,
  ) {}

  public async registration({ email, password }: AuthDto): Promise<UserEnity> {
    const user = await this.prisma.users.findUnique({ where: { email } });
    if (user) {
      throw new ConflictException({ message: "User exists", code: 409 });
    }

    const hashPassword = await bcrypt.hash(password, 5);

    const createUser = await this.prisma.users.create({
      data: {
        name: "name test",
        surname: "surname test",
        email,
        password: hashPassword,
        activatedLink: uuidv4(),
      },
    });

    return plainToInstance(UserEnity, createUser)

  }

  public async login({ email, password }: AuthDto) {}
}

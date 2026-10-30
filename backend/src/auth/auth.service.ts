import "dotenv/config";
import bcrypt from "bcrypt";
import {
    ConflictException,
    Injectable,
    UnauthorizedException,
} from "@nestjs/common";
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
    ) { }

    public async validateUser(email: string, password: string) {
        const user = await this.user.getUserByEmail(email);
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException({
                message: "Wrong password",
                code: 404,
            });
        }
        return plainToInstance(UserEnity, user);
    }

    public async registration({ email, password }: AuthDto) {
        const user = await this.prisma.users.findUnique({ where: { email } });
        if (user) {
            throw new UnauthorizedException({
                message: "User exists.",
                code: 404,
            });
        }

        const hashPassword = await bcrypt.hash(password, 5)

        const createUser = await this.prisma.users.create({
            data: {
                avatar: 'sddf',
                name: 'test',
                surname: 'test',
                email,
                password: hashPassword,
                activatedLink: uuidv4()
            }
        })

        const payload = plainToInstance(UserEnity, createUser)

        return this.jwt.sign({ ...payload })
    }

    public async login(payload: AuthDto) {
        return this.jwt.sign({ ...payload });
    }
}

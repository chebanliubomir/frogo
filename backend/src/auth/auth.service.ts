import "dotenv/config";
import bcrypt from "bcrypt";
import {
    ConflictException,
    Injectable,
    UnauthorizedException,
} from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { UserService } from "../user/user.service";
import { UserEntity } from "../user/entities/user.entity";
import { JwtService } from "@nestjs/jwt";
import { v4 as uuidv4 } from "uuid";
import { plainToInstance } from "class-transformer";
import { RegistrationDto } from "./dto/registration.dto";
import { LoginDto } from "./dto/login.dto";
import { Token } from "./interfaces/token.interface";

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly user: UserService,
        private readonly jwt: JwtService,
    ) { }

    public async validateUser(email: string, password: string): Promise<UserEntity> {
        const user = await this.user.getUserByEmail(email);
        const isPasswordValid = user ? await bcrypt.compare(password, user.password) : false;
        if (!user || !isPasswordValid) {
            throw new UnauthorizedException({
                message: "Incorrect login or password",
                code: 401,
            });
        }

        return plainToInstance(UserEntity, user);
    }

    public async registration({ name, surname, email, password }: RegistrationDto): Promise<Token> {
        const user = await this.user.getUserByEmail(email);
        if (user) {
            throw new ConflictException({
                message: "User exists.",
                code: 409,
            });
        }

        const hashPassword = await bcrypt.hash(password, 5)

        const activatedLinkUuid = uuidv4()

        const createUser = await this.prisma.users.create({
            data: {
                avatar: 'sddf',
                name,
                surname,
                email,
                password: hashPassword,
                activatedLink: activatedLinkUuid
            }
        })

        const payload = plainToInstance(UserEntity, createUser)

        return {
            accessToken: this.jwt.sign({ ...payload })
        }
    }

    public async login(payload: LoginDto): Promise<Token> {
        return {
            accessToken: this.jwt.sign({ ...payload })
        }
    }
}

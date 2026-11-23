import "dotenv/config";
import bcrypt from "bcrypt";
import {
  BadRequestException,
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { UserService } from "../user/user.service";
import { UserEntity } from "../user/entities/user.entity";
import { JwtService } from "@nestjs/jwt";
import { UUIDTypes, v4 as uuidv4 } from "uuid";
import { plainToInstance } from "class-transformer";
import { RegistrationDto } from "./dto/registration.dto";
import { LoginDto } from "./dto/login.dto";
import { Token } from "./interfaces/token.interface";
import { Users } from "../generated/prisma/browser";
import { Mailer } from "@nestjs/mail";
import { UserConfirmationMail } from "../notifications/user-confirmation.mail";
import { ResetPasswordMail } from "../notifications/reset-password.mail";

@Injectable()
export class AuthService {
  constructor(
    private readonly user: UserService,
    private readonly jwt: JwtService,
    private readonly mailer: Mailer,
  ) {}

  public async validateUser(
    email: string,
    password: string,
  ): Promise<UserEntity> {
    const user = await this.user.getUserByEmail(email);
    const isPasswordValid = user
      ? await bcrypt.compare(password, user.password)
      : false;
    if (!user || !isPasswordValid) {
      throw new UnauthorizedException({
        message: "Incorrect login or password",
        code: 401,
      });
    }

    return plainToInstance(UserEntity, user);
  }

  public async registration({
    name,
    surname,
    email,
    password,
  }: RegistrationDto): Promise<Token> {
    const user = await this.user.getUserByEmail(email);
    if (user) {
      throw new ConflictException({
        message: "User exists.",
        code: 409,
      });
    }

    const hashPassword = await bcrypt.hash(password, 5);

    const activatedLinkUuid = uuidv4();

    const payload = {
      avatar: "sddf",
      name,
      surname,
      email,
      password: hashPassword,
      activatedLink: activatedLinkUuid,
    };

    const createUser = await this.user.createUser({ ...payload } as Users);

    await this.mailer.send(UserConfirmationMail, {
      to: email,
      data: {
        link: activatedLinkUuid,
        email,
      },
    });

    return {
      accessToken: this.jwt.sign({ ...createUser }),
    };
  }

  public async login(payload: LoginDto): Promise<Token> {
    return {
      accessToken: this.jwt.sign({ ...payload }),
    };
  }

  public async activatedUserAccount(link: string): Promise<void> {
    if (!link) {
      throw new BadRequestException({
        message: "The link is missing or does not exist.",
        code: 404,
      });
    }

    const findUser = await this.user.getUserByActivatedLink(link);
    if (!findUser) {
      throw new ConflictException({
        message: "User exists.",
        code: 409,
      });
    }

    await this.user.updateUser(findUser.id, {
      activatedLink: null,
      isActivated: true,
    });
  }

  public async resetPassword(email: string): Promise<void> {
    if (!email) {
      throw new BadRequestException({
        message: "Please provide an email.",
        code: 404,
      });
    }

    const findUser = await this.user.getUserByEmail(email);
    if (!findUser) {
      throw new ConflictException({
        message: "User exists.",
        code: 409,
      });
    }

    if (findUser.resetPasswordLink) {
      throw new ConflictException({
        message: "The link has already been sent.",
        code: 409,
      });
    }

    const genarateUuidResetPasswordLink = uuidv4();

    await this.user.updateUser(findUser.id, {
      resetPasswordLink: genarateUuidResetPasswordLink,
    });

    await this.mailer.send(ResetPasswordMail, {
      to: email,
      data: {
        link: genarateUuidResetPasswordLink,
        email,
      },
    });
  }

  public async confirmNewPassword(
    link: string,
    password: string,
  ): Promise<Token> {
    if (!link || !password) {
      throw new BadRequestException({
        message: "No correct link or password.",
        code: 404,
      });
    }

    const findUser = await this.user.getUserByResetPasswordLink(link);
    if (!findUser) {
      throw new BadRequestException({
        message: "User not found.",
        code: 404,
      });
    }
    //+++++++++++++++++++++++++++++++++++++ ???? +++++++++++++++++++++++++++++++++++
    const comparePasswords = await bcrypt.compare(password, findUser.password);
    if (!comparePasswords) {
      throw new BadRequestException({
        message: "The password is the same as the old one.",
        code: 404,
      });
    }

    const hashPassword: string = await bcrypt.hash(password, 8);

    const updateUserPassword = await this.user.updateUser(findUser.id, {
      password: hashPassword,
      resetPasswordLink: null,
    });

    return {
      accessToken: this.jwt.sign({ ...updateUserPassword }),
    };
  }
}

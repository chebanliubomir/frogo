import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Post,
  Query,
  Req,
  Res,
  UseGuards,
} from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LocalAuthGuard } from "./guards/local-auth.guard";
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import type { RequestUser } from "./interfaces/request-user.interface";
import { RegistrationDto } from "./dto/registration.dto";
import { LoginDto } from "./dto/login.dto";
import { Token } from "./interfaces/token.interface";
import type { Response } from "express";
import { AuthResponseDto } from "./dto/auth-response.dto";

@ApiTags("Authorization")
@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @ApiOperation({ summary: "Registration user" })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Success",
    type: AuthResponseDto,
  })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Post("registration")
  public async registration(
    @Body() registration: RegistrationDto,
  ): Promise<Token> {
    return await this.auth.registration(registration);
  }

  @ApiOperation({ summary: "Login user" })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Success",
    type: AuthResponseDto,
  })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @UseGuards(LocalAuthGuard)
  @Post("login")
  public async login(
    @Body() _body: LoginDto,
    @Req() req: RequestUser,
  ): Promise<Token> {
    return await this.auth.login(req.user);
  }

  @ApiOperation({ summary: "Activate user account" })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Get("activate/:link")
  public async activatedUserAccount(
    @Query("link") link: string,
  ): Promise<void> {
    return await this.auth.activatedUserAccount(link);
  }

  @ApiOperation({ summary: "Reset password user account" })
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        email: {
          type: "string",
          format: "email",
          example: "qwqzx1485@gmail.com",
        },
      },
      required: ["email"],
    },
  })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Post("reset-password")
  public async resetPassword(@Body("email") email: string): Promise<void> {
    return await this.auth.resetPassword(email);
  }

  @ApiOperation({ summary: "Create new password for user account" })
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        password: {
          type: "string",
          format: "password",
          example: "Qwqzx1485!@",
        },
      },
      required: ["password"],
    },
  })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Post("reset-password/:link")
  public async confirmResetPassword(
    @Query("link") link: string,
    @Body("password") password: string,
  ) {
    return await this.auth.confirmNewPassword(link, password);
  }

  @ApiOperation({ summary: "Logout user" })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Post("logout")
  public async logout(@Res({ passthrough: true }) res: Response) {
    res.clearCookie("accessToken");
  }
}

import {
  Body,
  Controller,
  HttpStatus,
  Post,
  Req,
  Request,
  UseGuards,
} from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LocalAuthGuard } from "./guards/local-auth.guard";
import { ApiOperation, ApiResponse } from "@nestjs/swagger";
import { UserEnity } from "../user/entities/user.entity";
import type { RequestUser } from "./interfaces/request-user.interface";
import { RegistrationDto } from "./dto/registration.dto";
import { LoginDto } from "./dto/login.dto";
import { Token } from "./interfaces/token.interface";
import { RoleGuard } from "./guards/role.guard";
@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @ApiOperation({ summary: "Registration user" })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Success",
    type: UserEnity,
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
    type: UserEnity,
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
}

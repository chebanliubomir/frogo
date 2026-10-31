import {
  Body,
  Controller,
  HttpStatus,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LocalAuthGuard } from "./guards/local-auth.guard";
import { ApiOperation, ApiParam, ApiResponse } from "@nestjs/swagger";
import { UserEnity } from "../user/entities/user.entity";
import type { RequestUser } from "./interfaces/request-user.interface";
import { RegistrationDto } from "./dto/registration.dto";
import { LoginDto } from "./dto/login.dto";

@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) { }

  @ApiOperation({ summary: "Registration user" })
  @ApiParam({
    name: "Registration",
    required: true,
    description: "Registration user",
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Success",
    type: UserEnity,
  })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Post("registration")
  public async registration(@Body() registration: RegistrationDto) {
    return await this.auth.registration(registration);
  }

  @ApiOperation({ summary: "Login user" })
  @ApiParam({
    name: "Login",
    required: true,
    description: "Login user",
  })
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
    @Req() req: RequestUser
  ) {
    return await this.auth.login(req.user);
  }
}

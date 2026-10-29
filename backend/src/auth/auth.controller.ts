import { Body, Controller, HttpStatus, Post, Req, UseGuards } from "@nestjs/common";
import { AuthService } from "./auth.service";
import { LocalAuthGuard } from "./guards/local-auth.guard";
import { AuthDto } from "./dto/auth.dto";
import { ApiOperation, ApiParam, ApiResponse } from "@nestjs/swagger";
import { UserEnity } from "../user/entities/user.entity";

@Controller("auth")
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @ApiOperation({ summary: "Registration user" })
  @ApiParam({
    name: "Registration",
    required: true,
    description: "Registration user",
  })
  @ApiResponse({ status: HttpStatus.OK, description: "Success", type: UserEnity })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Post("registration")
  public async registration(@Body() registration: AuthDto): Promise<UserEnity> {
    return await this.auth.registration(registration);
  }

  @UseGuards(LocalAuthGuard)
  @Post("login")
  public async login(@Body() login: AuthDto) {
    return await this.auth.login(login);
  }
}

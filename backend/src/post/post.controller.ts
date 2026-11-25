import {
  Controller,
  Post,
  Body,
  HttpStatus,
  UseGuards,
  UseInterceptors,
  UploadedFile,
} from "@nestjs/common";
import { PostService } from "./post.service";
import { CreatePostDto } from "./dto/create-post.dto";
import {
  ApiConsumes,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { Role } from "../auth/decorators/roles.decorator";
import { Roles } from "../generated/prisma/enums";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RoleGuard } from "../auth/guards/role.guard";
import { PostEntity } from "./entities/post.entity";
import { FileInterceptor } from "@nestjs/platform-express";
import { Multer } from "multer";
import type { MulterFile } from "./interfaces/multer-file";

@ApiTags("Posts")
@Controller("post")
export class PostController {
  constructor(private readonly postService: PostService) {}

  @ApiOperation({ summary: "Crete post" })
  @ApiOkResponse({ description: "Success", type: PostEntity })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Role(Roles.ADMIN)
  @UseGuards(JwtAuthGuard, RoleGuard)
  @UseInterceptors(FileInterceptor("presentation"))
  @ApiConsumes("multipart/form-data")
  @Post("create")
  create(
    @Body() createPostDto: CreatePostDto,
    @UploadedFile() presentation: MulterFile,
  ) {
    return this.postService.create(createPostDto);
  }
}

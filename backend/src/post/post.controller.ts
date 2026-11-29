import {
  Controller,
  Post,
  Body,
  HttpStatus,
  UseGuards,
  UseInterceptors,
  UploadedFiles,
} from "@nestjs/common";
import { PostService } from "./post.service";
import { CreatePostDto } from "./dto/create-post.dto";
import {
  ApiBearerAuth,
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
import { FileFieldsInterceptor } from "@nestjs/platform-express";
import { diskStorage } from "multer";
import { extname } from "node:path";
import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync } from "fs";

@ApiTags("Posts")
@ApiBearerAuth()
@Controller("post")
export class PostController {
  constructor(private readonly postService: PostService) {}

  @ApiOperation({ summary: "Crete post" })
  @ApiOkResponse({ description: "Success", type: PostEntity })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Role(Roles.ADMIN)
  @UseGuards(JwtAuthGuard, RoleGuard)
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: "presentation", maxCount: 1 },
        { name: "postImages", maxCount: 10 },
      ],
      {
        storage: diskStorage({
          destination: (req, file, callback) => {
            const uploadPath = "./uploads";
            if (!existsSync(uploadPath)) {
              mkdirSync(uploadPath, { recursive: true });
            }
            callback(null, uploadPath);
          },
          filename: (req, file, callback) => {
            callback(null, `${randomUUID()}-${extname(file.originalname)}`);
          },
        }),
      },
    ),
  )
  @ApiConsumes("multipart/form-data")
  @Post("create")
  public async create(
    @Body() createPostDto: CreatePostDto,
    @UploadedFiles()
    files: {
      presentation: Express.Multer.File[];
      postImages: Express.Multer.File[];
    },
  ) {
    return this.postService.create(
      createPostDto,
      files.presentation,
      files.postImages,
    );
  }
}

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
import { multerOptions } from "../config/multer.config";
import { FileFormatValidationPipe } from "./pipe/file-format-validator.pipe";
import { FileSizeValidatorPipe } from "./pipe/file-size-validator.pipe";

@ApiTags("Posts")
@ApiBearerAuth()
@Controller("post")
export class PostController {
  constructor(private readonly postService: PostService) {}

  @ApiOperation({ summary: "Create post" })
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
      multerOptions,
    ),
  )
  @ApiConsumes("multipart/form-data")
  @Post("create")
  public async create(
    @Body() createPostDto: CreatePostDto,
    @UploadedFiles(new FileFormatValidationPipe(), new FileSizeValidatorPipe())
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

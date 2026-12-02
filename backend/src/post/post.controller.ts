import {
  Controller,
  Post,
  Body,
  HttpStatus,
  UseGuards,
  UseInterceptors,
  UploadedFiles,
  Param,
  Query,
  ParseIntPipe,
  Get,
  DefaultValuePipe,
  Req,
  Patch,
  Delete,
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
import { OrderByEnum } from "./enum/order-by.enum";
import type { RequestUser } from "../auth/interfaces/request-user.interface";
import { UpdatePostDto } from "./dto/update-post.dto";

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

  @ApiOperation({ summary: "Get all posts" })
  @ApiOkResponse({ description: "Success", type: PostEntity, isArray: true })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Get("get-all")
  public async getAll(
    @Query("limit", new ParseIntPipe()) limit: number,
    @Query("page", new ParseIntPipe()) page: number,
    @Query("orderBy", new DefaultValuePipe(OrderByEnum.DESC))
    orderBy: OrderByEnum,
  ): Promise<PostEntity[]> {
    return this.postService.getAll(limit, page, orderBy);
  }

  @ApiOperation({ summary: "Get one post" })
  @ApiOkResponse({ description: "Success", type: PostEntity })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @UseGuards(JwtAuthGuard)
  @Get("get-one/:postId")
  public async getOne(
    @Param("postId", new ParseIntPipe()) postId: number,
    @Req() request: RequestUser,
  ): Promise<PostEntity> {
    const isAdmin = request.user?.role === Roles.ADMIN;

    return await this.postService.getOne(postId, isAdmin);
  }

  @ApiOperation({ summary: "Update post" })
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
  @Patch("update/:postId")
  public async update(
    @Param("postId", new ParseIntPipe()) postId: number,
    @Body() updatePostDto: UpdatePostDto,
    @UploadedFiles(new FileFormatValidationPipe(), new FileSizeValidatorPipe())
    files: {
      presentation: Express.Multer.File[];
      postImages: Express.Multer.File[];
    },
  ): Promise<PostEntity> {
    return await this.postService.update(
      postId,
      updatePostDto,
      files.presentation,
      files.postImages,
    );
  }

  @ApiOperation({ summary: "Remove one post" })
  @ApiOkResponse({ description: "Success", type: PostEntity })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Role(Roles.ADMIN)
  @UseGuards(JwtAuthGuard, RoleGuard)
  @Delete("remove/:postId")
  public async remove(
    @Param("postId", new ParseIntPipe()) postId: number,
  ): Promise<PostEntity> {
    return await this.postService.remove(postId);
  }
}

import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  UseGuards,
} from "@nestjs/common";
import { PostService } from "./post.service";
import { CreatePostDto } from "./dto/create-post.dto";
import { UpdatePostDto } from "./dto/update-post.dto";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { Role } from "../auth/decorators/roles.decorator";
import { Roles } from "../generated/prisma/enums";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { RoleGuard } from "../auth/guards/role.guard";

@ApiTags("Posts")
@Controller("post")
export class PostController {
  constructor(private readonly postService: PostService) {}

  @ApiOperation({ summary: "Crete post" })
  @ApiResponse({
    status: HttpStatus.OK,
    description: "Success",
    // type: AuthResponseDto,
  })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Role(Roles.ADMIN)
  @UseGuards(JwtAuthGuard, RoleGuard)
  @Post("create")
  create(@Body() createPostDto: CreatePostDto) {
    return this.postService.create(createPostDto);
  }

  @Get("all")
  findAll() {
    return this.postService.findAll();
  }

  @Get("post/:id")
  findOne(@Param("id") id: number) {
    return this.postService.findOne(+id);
  }

  @Patch("update/:id")
  update(@Param("id") id: number, @Body() updatePostDto: UpdatePostDto) {
    return this.postService.update(id, updatePostDto);
  }

  @Delete("remove/:id")
  remove(@Param("id") id: number) {
    return this.postService.remove(id);
  }
}

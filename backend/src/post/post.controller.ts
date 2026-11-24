import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from "@nestjs/common";
import { PostService } from "./post.service";
import { CreatePostDto } from "./dto/create-post.dto";
import { UpdatePostDto } from "./dto/update-post.dto";
import { ApiTags } from "@nestjs/swagger";

@ApiTags("Posts")
@Controller("post")
export class PostController {
  constructor(private readonly postService: PostService) {}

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

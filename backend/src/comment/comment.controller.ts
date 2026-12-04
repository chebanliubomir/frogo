import {
  Controller,
  Post,
  Body,
  Get,
  HttpStatus,
  UseGuards,
  Delete,
  ParseIntPipe,
  Param,
} from "@nestjs/common";
import { CommentService } from "./comment.service";
import { CreateCommentDto } from "./dto/create-comment.dto";
import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { CommentEntity } from "./entities/comment.entity";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { UserId } from "../user/decorators/user-id.decorator";
import { Roles } from "../generated/prisma/browser";
import { RoleGuard } from "../auth/guards/role.guard";
import { Role } from "../auth/decorators/roles.decorator";

@ApiTags("comment")
@ApiBearerAuth()
@Controller("comment")
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @ApiOperation({ summary: "Create a new comment" })
  @ApiOkResponse({ description: "Success", type: CommentEntity })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @UseGuards(JwtAuthGuard)
  @Post("create")
  public async create(
    @UserId() userId: number,
    @Body() createCommentDto: CreateCommentDto,
  ): Promise<CommentEntity> {
    return this.commentService.create(userId, createCommentDto);
  }

  @ApiOperation({ summary: "Remove a comment" })
  @ApiOkResponse({ description: "Success", type: CommentEntity })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @Role(Roles.ADMIN)
  @UseGuards(JwtAuthGuard, RoleGuard)
  @Delete("remove/:id")
  public async remove(
    @UserId() userId: number,
    @Param("id", new ParseIntPipe()) commentId: number
  ): Promise<CommentEntity> {
    return this.commentService.remove(userId, commentId);
  }
}

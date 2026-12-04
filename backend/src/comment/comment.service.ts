import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { CreateCommentDto } from "./dto/create-comment.dto";
import { PrismaService } from "../prisma/prisma.service";
import { CommentEntity } from "./entities/comment.entity";
import { plainToInstance } from "class-transformer";

@Injectable()
export class CommentService {
  constructor(private readonly prisma: PrismaService) {}

  public async create(
    userId: number,
    { postId, comment }: CreateCommentDto,
  ): Promise<CommentEntity> {
    const findPost = await this.prisma.posts.findUnique({
      where: {
        id: postId,
      },
    });

    if (!findPost) {
      throw new BadRequestException("Post not found");
    }

    const createdComment = await this.prisma.comments.create({
      data: {
        userId,
        postId,
        comment,
      },
    });

    return plainToInstance(CommentEntity, createdComment);
  }

  public async remove(
    userId: number,
    commentId: number,
  ): Promise<CommentEntity> {
    const findComment = await this.prisma.comments.findUnique({
      where: { id: commentId },
    });

    if (!findComment) {
      throw new BadRequestException(`Comment with ID ${commentId} not found`);
    }

    if (findComment.userId !== userId) {
      throw new ForbiddenException(
        "You are not authorized to delete this comment",
      );
    }

    return await this.prisma.comments.delete({
      where: { id: commentId },
    });
  }
}

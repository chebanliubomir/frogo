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
    const createdComment = await this.prisma.comments.create({
      data: {
        userId,
        postId,
        comment,
      },
    });

    return plainToInstance(CommentEntity, createdComment);
  }

  public async remove(commentId: number, userId: number): Promise<void> {
    const comment = await this.prisma.comments.findUnique({
      where: { id: commentId },
    });

    if (!comment) {
      throw new BadRequestException(`Comment with ID ${commentId} not found`);
    }

    await this.prisma.comments.delete({
      where: { id: commentId },
    });
  }
}

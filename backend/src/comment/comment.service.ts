import { Injectable } from "@nestjs/common";
import { CreateCommentDto } from "./dto/create-comment.dto";
import { PrismaService } from "../prisma/prisma.service";
import { CommentEntity } from "./entities/comment.entity";
import { plainToInstance } from "class-transformer";

@Injectable()
export class CommentService {
  constructor(private readonly prisma: PrismaService) {}

  public async create(userId: number, { postId, comment }: CreateCommentDto): Promise<CommentEntity> {

    console.log({ userId, postId, comment });

    const createdComment = await this.prisma.comments.create({
      data: {
        userId,
        postId,
        comment,
      },
    });

    return plainToInstance(CommentEntity, createdComment);
  }
}

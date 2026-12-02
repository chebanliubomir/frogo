import { BadRequestException, Injectable } from "@nestjs/common";
import { CreatePostDto } from "./dto/create-post.dto";
import { PrismaService } from "../prisma/prisma.service";
import { PostEntity } from "./entities/post.entity";
import { plainToInstance } from "class-transformer";
import { OrderByEnum } from "./enum/order-by.enum";

@Injectable()
export class PostService {
  constructor(private readonly prisma: PrismaService) {}

  public async create(
    createPostDto: CreatePostDto,
    presentation: Express.Multer.File[],
    postImages: Express.Multer.File[],
  ): Promise<PostEntity> {
    const createPost = await this.prisma.$transaction(async (tx) => {
      const post = await tx.posts.create({
        data: {
          title: createPostDto.title,
          description: createPostDto.description,
          price: Number(createPostDto.price),
          hidden: Boolean(createPostDto.hidden),
        },
      });

      const uploadPresentation = await tx.presentations.create({
        data: {
          presentation: presentation[0].filename,
          weight: Number(presentation[0].size) || 0,
          postId: post.id,
        },
      });

      const postImagesData = postImages.map((file) => ({
        image: file.filename,
        postId: post.id,
      }));

      const uploadPostImages =
        postImagesData.length > 0
          ? await tx.postImages.createManyAndReturn({ data: postImagesData })
          : [];

      return { post, uploadPresentation, uploadPostImages };
    });

    return plainToInstance(PostEntity, createPost);
  }

  public async getAll(
    limit: number,
    page: number,
    orderBy: OrderByEnum,
  ): Promise<PostEntity[]> {
    const currentPage = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));

    const posts = await this.prisma.posts.findMany({
      include: {
        postImages: true,
        _count: {
          select: { comments: true },
        },
      },
      orderBy: { createdAt: orderBy },
      take: pageSize,
      skip: (currentPage - 1) * pageSize,
    });
    return plainToInstance(PostEntity, posts);
  }

  public async getOne(postId: number, isAdmin: boolean): Promise<PostEntity> {
    console.log("isAdmin:", isAdmin);
    const post = await this.prisma.posts.findUnique({
      where: { id: postId },
      include: {
        postImages: true,
        presentation: isAdmin,
        comments: true,
      },
    });

    if (!post) {
      throw new BadRequestException(`Post with ID ${postId} not found`);
    }

    return plainToInstance(PostEntity, post);
  }

  public async update(
    postId: number,
    updatePostDto: CreatePostDto,
    presentation: Express.Multer.File[],
    postImages: Express.Multer.File[],
  ): Promise<PostEntity> {
    const post = await this.prisma.posts.findUnique({
      where: { id: postId },
    });

    if (!post) {
      throw new BadRequestException(`Post with ID ${postId} not found`);
    }

    const updatedPost = await this.prisma.$transaction(async (tx) => {
      const updatedPost = await tx.posts.update({
        where: { id: postId },
        data: {
          title: updatePostDto.title,
          description: updatePostDto.description,
          price: Number(updatePostDto.price),
          hidden: Boolean(updatePostDto.hidden),
        },
      });

      if (presentation.length > 0) {
        await tx.presentations.deleteMany({ where: { postId } });
        await tx.presentations.create({
          data: {
            presentation: presentation[0].filename,
            weight: Number(presentation[0].size) || 0,
            postId: postId,
          },
        });
      }

      if (postImages.length > 0) {
        await tx.postImages.deleteMany({ where: { postId } });
        const postImagesData = postImages.map((file) => ({
          image: file.filename,
          postId: postId,
        }));
        await tx.postImages.createMany({ data: postImagesData });
      }

      return updatedPost;
    });

    return plainToInstance(PostEntity, updatedPost);
  }

  public async remove(postId: number): Promise<PostEntity> {
    const post = await this.prisma.posts.findUnique({
      where: { id: postId },
    });

    if (!post) {
      throw new BadRequestException(`Post with ID ${postId} not found`);
    }

    await this.prisma.$transaction(async (tx) => {
      await tx.postImages.deleteMany({ where: { postId } });
      await tx.presentations.deleteMany({ where: { postId } });
      await tx.comments.deleteMany({ where: { postId } });
      await tx.posts.delete({ where: { id: postId } });
    });

    return plainToInstance(PostEntity, post);
  }
}

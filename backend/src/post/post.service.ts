import { Injectable } from "@nestjs/common";
import { CreatePostDto } from "./dto/create-post.dto";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class PostService {
  constructor(private readonly prisma: PrismaService) {}

  public async create(
    createPostDto: CreatePostDto,
    presentation: Express.Multer.File,
    postImages: Express.Multer.File[],
  ) {
    const isHidden =
      typeof createPostDto.hidden === "boolean"
        ? createPostDto.hidden
        : createPostDto.hidden === "true";

    const presentationFile = Array.isArray(presentation)
      ? presentation[0]
      : presentation;
    const imagesList = Array.isArray(postImages) ? postImages : [];

    const createPost = await this.prisma.$transaction(async (tx) => {
      const post = await tx.posts.create({
        data: {
          title: createPostDto.title,
          description: createPostDto.description,
          price: Number(createPostDto.price),
          hidden: isHidden,
        },
      });

      const createPresentation = presentationFile
        ? await tx.presentations.create({
            data: {
              presentation: presentationFile.filename,
              weight: Number(presentationFile.size) || 0,
              postId: post.id,
            },
          })
        : null;

      const postImagesData = imagesList.map((file) => ({
        image: file.filename,
        postId: post.id,
      }));

      const createPostImages =
        postImagesData.length > 0
          ? await tx.postImages.createManyAndReturn({ data: postImagesData })
          : [];

      return { post, createPresentation, createPostImages };
    });

    return createPost;
  }
}

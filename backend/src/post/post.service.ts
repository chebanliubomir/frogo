import { Injectable } from "@nestjs/common";
import { CreatePostDto } from "./dto/create-post.dto";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class PostService {
  constructor(prisma: PrismaService) {}

  create(createPostDto: CreatePostDto, presentation: Express.Multer.File, postImages: Express.Multer.File[]) {
    console.log(createPostDto, presentation, postImages)
  }
}

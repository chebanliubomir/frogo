import { Injectable } from "@nestjs/common";
import { CreatePostDto } from "./dto/create-post.dto";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class PostService {
  constructor(prisma: PrismaService) {}

  create(createPostDto: CreatePostDto) {
    const { title, description, price, hidden, presentation, postImages } = createPostDto;
    
  }
}

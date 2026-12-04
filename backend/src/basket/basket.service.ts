import { BadRequestException, Injectable } from "@nestjs/common";
import { CreateBasketDto } from "./dto/create-basket.dto";
import { PrismaService } from "../prisma/prisma.service";
import { BasketEntity } from "./entities/basket.entity";

@Injectable()
export class BasketService {
  constructor(private readonly prisma: PrismaService) {}

  public async addBasket(userId: number, createBasketDto: CreateBasketDto): Promise<BasketEntity> {
    const findPost = await this.prisma.posts.findUnique({
      where: {
        id: createBasketDto.postId,
      },
    });

    if (!findPost) {
      throw new BadRequestException("Post not found");
    }

    const addBasketPost = await this.prisma.baskets.create({
      data: {
        userId,
        postId: createBasketDto.postId,
      },
    });
    return addBasketPost;
  }

  public async findAll(userId: number): Promise<BasketEntity[]> {
    const findAllBasketPosts = await this.prisma.baskets.findMany({
      where: {
        userId,
      },
    });

    return findAllBasketPosts;
  }

  public async remove(userId: number, postId: number): Promise<BasketEntity> {
    const findBasketPost = await this.prisma.baskets.findFirst({
      where: {
        postId,
      },
    });

    if (!findBasketPost) {
      throw new BadRequestException("Post not found in basket");
    }

    if (findBasketPost.userId !== userId) {
      throw new BadRequestException(
        "You are not authorized to remove this post from basket",
      );
    }

    const removeBasketPost = await this.prisma.baskets.delete({
      where: {
        postId,
      },
    });

    return removeBasketPost;
  }
}

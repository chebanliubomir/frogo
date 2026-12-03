import { BadRequestException, Injectable } from "@nestjs/common";
import { CreateBasketDto } from "./dto/create-basket.dto";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class BasketService {
  constructor(private readonly prisma: PrismaService) {}

  public async addBasket(userId: number, createBasketDto: CreateBasketDto) {
    const createdBasket = await this.prisma.baskets.create({
      data: {
        userId,
      },
    });

    const createdBasketPost = await this.prisma.basketPosts.create({
      data: {
        basketId: createdBasket.id,
        postId: createBasketDto.postId,
      },
    });
    return { basket: createdBasket, basketPost: createdBasketPost };
  }

  public async findAll(userId: number) {
    const baskets = await this.prisma.baskets.findMany({
      where: { userId },
      include: { basketPosts: true },
    });
    return baskets;
  }

  public async remove(userId: number, basketId: number, postId: number) {
    const basket = await this.prisma.baskets.findUnique({
      where: { id: basketId },
    });

    if (!basket) {
      throw new BadRequestException(`Basket with ID ${basketId} not found`);
    }

    const basketPost = await this.prisma.basketPosts.findFirst({
      where: { basketId, userId },
    });

    if (!basketPost) {
      throw new BadRequestException(
        `Basket post with ID ${basketId} not found`,
      );
    }

    await this.prisma.basketPosts.delete({
      where: { basketId, postId },
    });
  }
}

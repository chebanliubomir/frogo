import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpStatus,
  ParseIntPipe,
  UseGuards,
} from "@nestjs/common";
import { BasketService } from "./basket.service";
import { CreateBasketDto } from "./dto/create-basket.dto";
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { UserId } from "../user/decorators/user-id.decorator";
import { JwtAuthGuard } from "../auth/guards/jwt-auth.guard";
import { BasketEntity } from "./entities/basket.entity";

@ApiTags("Basket")
@ApiBearerAuth()
@Controller("basket")
export class BasketController {
  constructor(private readonly basketService: BasketService) {}

  @ApiOperation({ summary: "Get all posts" })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @UseGuards(JwtAuthGuard)
  @Post("add")
  public async addBasket(
    @UserId() userId: number,
    @Body() createBasketDto: CreateBasketDto,
  ): Promise<BasketEntity> {
    return this.basketService.addBasket(userId, createBasketDto);
  }

  @ApiOperation({ summary: "Get all posts" })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @UseGuards(JwtAuthGuard)
  @Get("all")
  public async findAll(@UserId() userId: number): Promise<BasketEntity[]> {
    return this.basketService.findAll(userId);
  }


  @ApiOperation({ summary: "Remove a post from basket" })
  @ApiResponse({ status: HttpStatus.BAD_REQUEST, description: "Bad Request" })
  @UseGuards(JwtAuthGuard)
  @Delete("remove/:id")
  public async remove(
    @UserId() userId: number,
    @Param("id", new ParseIntPipe()) postId: number,
  ): Promise<BasketEntity> {
    return this.basketService.remove(userId, postId);
  }
}

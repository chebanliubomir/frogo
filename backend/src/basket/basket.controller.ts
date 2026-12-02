import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BasketService } from './basket.service';
import { CreateBasketDto } from './dto/create-basket.dto';
import { UpdateBasketDto } from './dto/update-basket.dto';

@Controller('basket')
export class BasketController {
  constructor(private readonly basketService: BasketService) {}

  @Post('add')
  public async addBasket(@Body() createBasketDto: CreateBasketDto) {
    return this.basketService.addBasket(createBasketDto)
  }

  @Get('all')
  public async findAll() {
    return this.basketService.findAll()
  }

  @Delete('remove/:id')
  public async remove(@Param('id') id: string) {
    return this.basketService.remove(+id)
  }
}

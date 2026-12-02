import { Injectable } from '@nestjs/common';
import { CreateBasketDto } from './dto/create-basket.dto';

@Injectable()
export class BasketService {
  addBasket(createBasketDto: CreateBasketDto) {
    return 'This action adds a new basket';
  }

  findAll() {
    return `This action returns all basket`;
  }

  remove(id: number) {
    return `This action removes a #${id} basket`;
  }
}

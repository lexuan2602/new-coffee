import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CoffeesService } from './coffees.service';
import { Coffee } from './entities/coffees.entity';

@Controller('coffees')
export class CoffeesController {
  constructor(private readonly coffeesService: CoffeesService) {}

  @Get()
  findAll() {
    const coffees = this.coffeesService.findAll();
    return coffees;
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    const coffee = this.coffeesService.findOne(+id);
    if (!coffee) {
      throw new NotFoundException(`Coffee with id ${id} not found`);
    }
    return coffee;
  }

  @Post()
  create(@Body() coffee: Coffee) {
    const newCoffee = this.coffeesService.create(coffee);
    return newCoffee;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() coffee: Coffee) {
    const updatedCoffee = this.coffeesService.update(+id, {
      name: coffee.name,
    } as Coffee);
    return updatedCoffee;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    const result = this.coffeesService.delete(+id);
    if (result === -1) {
      throw new NotFoundException(`Coffee with id ${id} not found`);
    } else {
      return { message: `Coffee with id ${id} has been deleted` };
    }
  }
}

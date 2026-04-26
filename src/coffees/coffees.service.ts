import { Injectable } from '@nestjs/common';
import { Coffee } from './entities/coffees.entity';

@Injectable()
export class CoffeesService {
  private coffees: Coffee[] = [
    {
      id: 1,
      name: 'Shipwreck Roast',
    },
    {
      id: 2,
      name: 'Lighthouse Blend',
    },
    {
      id: 3,
      name: 'Ocean View',
    },
  ];

  create(coffee: Coffee) {
    const newId = this.coffees.length + 1;
    const newCoffee = {
      id: newId,
      name: coffee.name,
    };
    this.coffees.push(newCoffee);
    return newCoffee;
  }

  findAll() {
    return this.coffees;
  }

  findOne(id: number) {
    return this.coffees.find((item) => item.id === id);
  }

  update(id: number, coffee: Coffee) {
    const existingCoffee = this.findOne(id);
    if (existingCoffee) {
      existingCoffee.name = coffee.name;
      return existingCoffee;
    }
  }

  delete(id: number) {
    const index = this.coffees.findIndex((item) => item.id === id);
    if (index !== -1) {
      this.coffees.splice(index, 1);
      return index;
    } else {
      return -1;
    }
  }
}

import { Coffee } from '../entities/coffees.entity';

export class CoffeesBuilder {
  private coffee: Coffee;

  constructor() {
    this.coffee = new Coffee();
  }

  setName(name: string): CoffeesBuilder {
    this.coffee.name = name;
    return this;
  }

  setBrand(brand: string): CoffeesBuilder {
    this.coffee.brand = brand;
    return this;
  }

  setFlavors(flavors: string[]): CoffeesBuilder {
    this.coffee.flavors = flavors;
    return this;
  }

  build(): Coffee {
    return this.coffee;
  }
}

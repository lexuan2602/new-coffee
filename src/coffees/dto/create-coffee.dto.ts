import { IsString, IsArray } from 'class-validator';

export class CreateCoffeeDto {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString()
  readonly name!: string;

  @IsString()
  readonly brand!: string;

  @IsArray()
  @IsString({ each: true })
  readonly flavors!: string[];
}

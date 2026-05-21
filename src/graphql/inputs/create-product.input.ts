import { InputType, Field, Float, ID } from '@nestjs/graphql';
import { IsNotEmpty, IsPositive } from 'class-validator';
@InputType()
export class CreateProductInput {
  @Field()
  @IsNotEmpty()
  name: string;

  @Field(() => Float)
  @IsPositive()
  price: number;
}

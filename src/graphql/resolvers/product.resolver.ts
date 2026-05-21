// import {
//   Resolver,
//   Query,
//   Mutation,
//   Args,
//   ResolveField,
//   Parent,
// } from '@nestjs/graphql';

// import { ProductService } from '../../product/product.service';
// import { CategoryService } from '../../category/category.service';

// @Resolver('Product')
// export class ProductResolver {
//   constructor(
//     private readonly productService: ProductService,
//     private readonly categoryService: CategoryService,
//   ) {}

//   @Query('products')
//   products() {
//     return this.productService.findAll();
//   }

//   @Query('product')
//   product(@Args('id') id: string) {
//     return this.productService.findOne(+id);
//   }

//   @Mutation('createProduct')
//   createProduct(
//     @Args('name') name: string,
//     @Args('price') price: number,
//     @Args('categoryId') categoryId: string,
//   ) {
//     return this.productService.create({
//       name,
//       price,
//       categoryId: +categoryId,
//     });
//   }

//   @ResolveField('category')
//   category(@Parent() product: { categoryId: number }) {
//     return this.categoryService.findOne(product.categoryId);
//   }
// }
import {
  Resolver,
  Query,
  Mutation,
  Args,
  ResolveField,
  Parent,
} from '@nestjs/graphql';

import { ProductService } from '../../product/product.service';

import { CategoryService } from '../../category/category.service';

import { ProductType } from '../types/product.type';

import { CategoryType } from '../types/category.type';

@Resolver(() => ProductType)
export class ProductResolver {
  constructor(
    private readonly productService: ProductService,
    private readonly categoryService: CategoryService,
  ) {}

  @Query(() => [ProductType])
  products() {
    return this.productService.findAll();
  }

  @Query(() => ProductType, {
    nullable: true,
  })
  product(@Args('id') id: string) {
    return this.productService.findOne(Number(id));
  }

  @Mutation(() => ProductType)
  createProduct(
    @Args('name') name: string,
    @Args('price') price: number,
    @Args('categoryId') categoryId: string,
  ) {
    return this.productService.create({
      name,
      price,
      categoryId: Number(categoryId),
    });
  }

  @ResolveField(() => CategoryType)
  category(@Parent() product: any) {
    return this.categoryService.findOne(product.categoryId);
  }
}

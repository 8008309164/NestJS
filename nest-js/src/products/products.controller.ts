import { Body, Controller,Param, Get, Post, Put, ParseIntPipe,Delete } from '@nestjs/common';
import { ProductsService } from './products.service';
// controller
@Controller('orders')
export class ProductsController {

  constructor(
    private readonly productsService: ProductsService,
  ) {}

  @Get()
  getProducts() {
    return this.productsService.getProducts();
  }
  @Get(':id')
  getProductById(@Param('id')id: number ){
    return this.productsService.getProductById(Number(id))
  }

  @Post()
  addProduct(@Body() body: any) {
    return this.productsService.addProduct(body);
  }
  @Put(':id')
  updateProduct(@Param('id',ParseIntPipe) id:number,@Body()body:any,) {
    return this.productsService.updateProduct(id,body)
  }
  @Delete(':id')
deleteProduct(@Param('id', ParseIntPipe) id: number) {
  return this.productsService.deleteProduct(id);
}

}
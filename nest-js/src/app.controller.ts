import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {

  @Get()
  home() {
    return {
      success: true,
      message: 'Welcome to NestJS',
    };
  }

  @Get('products')
  products() {
    return [
      {
        id: 1,
        name: 'PC',
        price: 50000,
      },
      {
        id: 2,
        name: 'Playing',
        price: 25000,
      },
    ];
  }
}
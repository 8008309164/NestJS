import { Module,MiddlewareConsumer,NestModule } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { EmployeesModule } from './employees/employees.module';
import { AuthModule } from './auth/auth.module';
import { EmailModule } from './email/email.module';
import { LoggerMiddleware } from './middlewares/logger.middleware';
@Module({
  imports: [ProductsModule, EmployeesModule, AuthModule,EmailModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule{
  configure(
    consumer:MiddlewareConsumer,
  ) {
    consumer.apply(LoggerMiddleware)
    .forRoutes('*')
  }
}
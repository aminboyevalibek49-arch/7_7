import { Module } from '@nestjs/common';
import { BotUpdate } from './bot.update';
import { UsersModule } from '../users/users.module';
import { CategoriesModule } from '../categories/categories.module';
import { ProductsModule } from '../products/products.module';
import { OrdersModule } from '../orders/orders.module';

@Module({
  imports: [UsersModule, CategoriesModule, ProductsModule, OrdersModule],
  providers: [BotUpdate],
})
export class BotModule {}

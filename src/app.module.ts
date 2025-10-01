import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/users/user.module';
import { CategoryModule } from './modules/categories/category.module';
import { ProductModule } from './modules/products/product.module';
import { ShoppingCartModule } from './modules/shopping-cart/shopping-cart.module';
import { OrderModule } from './modules/orders/order.module';
import { OrderDetailModule } from './modules/order-details/order-detail.module';
import { RoleModule } from './modules/roles/role.module';
import { UserRoleModule } from './modules/user-roles/user-role.module';

@Module({
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env', isGlobal: true }),
    MongooseModule.forRoot(process.env.Mongo_URI || 'mongodb://localhost:27017/ecommerce'),
    AuthModule,
    UserModule,
    CategoryModule,
    ProductModule,
    ShoppingCartModule,
    OrderModule,
    OrderDetailModule,
    RoleModule,
    UserRoleModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

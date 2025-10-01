import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ShoppingCartService } from './shopping-cart.service';
import { ShoppingCartController } from './shopping-cart.controller';
import { ShoppingCart, ShoppingCartSchema } from '../../entities/shopping-cart.entity';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: ShoppingCart.name, schema: ShoppingCartSchema }]),
  ],
  controllers: [ShoppingCartController],
  providers: [ShoppingCartService],
  exports: [ShoppingCartService],
})
export class ShoppingCartModule {}

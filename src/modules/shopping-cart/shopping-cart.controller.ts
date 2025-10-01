import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, ValidationPipe } from '@nestjs/common';
import { ShoppingCartService } from './shopping-cart.service';
import { AddToCartDto, UpdateCartItemDto } from '../../entities/dto/shopping-cart.dto';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';
import { CurrentUser } from '../../decorators/user.decorator';

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class ShoppingCartController {
  constructor(private shoppingCartService: ShoppingCartService) {}

  @Get()
  async findAll(@CurrentUser() user: any) {
    return this.shoppingCartService.findAllByUser(user.userId);
  }

  @Get('total')
  async getCartTotal(@CurrentUser() user: any) {
    return this.shoppingCartService.getCartTotal(user.userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.shoppingCartService.findById(id);
  }

  @Post('add')
  async addToCart(
    @CurrentUser() user: any,
    @Body(ValidationPipe) addToCartDto: AddToCartDto,
  ) {
    return this.shoppingCartService.addToCart(user.userId, addToCartDto);
  }

  @Put(':id')
  async updateCartItem(
    @Param('id') id: string,
    @Body(ValidationPipe) updateCartItemDto: UpdateCartItemDto,
  ) {
    return this.shoppingCartService.updateCartItem(id, updateCartItemDto);
  }

  @Delete(':id')
  async removeCartItem(@Param('id') id: string) {
    return this.shoppingCartService.removeCartItem(id);
  }

  @Delete()
  async clearCart(@CurrentUser() user: any) {
    return this.shoppingCartService.clearCart(user.userId);
  }
}

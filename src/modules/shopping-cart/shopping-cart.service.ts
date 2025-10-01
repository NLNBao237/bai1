import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ShoppingCart, ShoppingCartDocument } from '../../entities/shopping-cart.entity';
import { AddToCartDto, UpdateCartItemDto } from '../../entities/dto/shopping-cart.dto';

@Injectable()
export class ShoppingCartService {
  constructor(
    @InjectModel(ShoppingCart.name) private shoppingCartModel: Model<ShoppingCartDocument>,
  ) {}

  async findAllByUser(userId: string) {
    return this.shoppingCartModel
      .find({ user_id: userId })
      .populate('product_id')
      .exec();
  }

  async findById(id: string) {
    return this.shoppingCartModel
      .findById(id)
      .populate('product_id')
      .exec();
  }

  async findCartItem(userId: string, productId: string) {
    return this.shoppingCartModel
      .findOne({ user_id: userId, product_id: productId })
      .exec();
  }

  async addToCart(userId: string, addToCartDto: AddToCartDto) {
    const { product_id, quantity } = addToCartDto;

    // Check if item already exists in cart
    const existingItem = await this.findCartItem(userId, product_id);
    
    if (existingItem) {
      // Update quantity if item already exists
      existingItem.quantity += quantity;
      return existingItem.save();
    } else {
      // Create new cart item
      const cartItem = new this.shoppingCartModel({
        user_id: userId,
        product_id,
        quantity,
      });
      return cartItem.save();
    }
  }

  async updateCartItem(id: string, updateCartItemDto: UpdateCartItemDto) {
    return this.shoppingCartModel.findByIdAndUpdate(
      id,
      updateCartItemDto,
      { new: true },
    ).populate('product_id').exec();
  }

  async removeCartItem(id: string) {
    return this.shoppingCartModel.findByIdAndDelete(id).exec();
  }

  async clearCart(userId: string) {
    return this.shoppingCartModel.deleteMany({ user_id: userId }).exec();
  }

  async getCartTotal(userId: string) {
    const cartItems = await this.shoppingCartModel
      .find({ user_id: userId })
      .populate('product_id')
      .exec();

    let total = 0;
    for (const item of cartItems) {
      total += (item.product_id as any).price * item.quantity;
    }

    return {
      items: cartItems,
      total,
      itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    };
  }
}

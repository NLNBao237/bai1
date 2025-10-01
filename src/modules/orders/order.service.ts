import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Order, OrderDocument } from '../../entities/order.entity';
import { OrderDetail, OrderDetailDocument } from '../../entities/order-detail.entity';
import { ShoppingCart, ShoppingCartDocument } from '../../entities/shopping-cart.entity';
import { Product, ProductDocument } from '../../entities/product.entity';
import { CreateOrderDto } from '../../entities/dto/order.dto';
import { UpdateOrderStatusDto } from '../../entities/dto/status-update.dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(OrderDetail.name) private orderDetailModel: Model<OrderDetailDocument>,
    @InjectModel(ShoppingCart.name) private shoppingCartModel: Model<ShoppingCartDocument>,
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async findAllByUser(userId: string) {
    return this.orderModel
      .find({ user_id: userId })
      .sort({ orderDate: -1 })
      .exec();
  }

  async findAll() {
    return this.orderModel
      .find()
      .populate('user_id')
      .sort({ orderDate: -1 })
      .exec();
  }

  async findById(id: string) {
    return this.orderModel
      .findById(id)
      .populate('user_id')
      .exec();
  }

  async create(userId: string, createOrderDto: CreateOrderDto) {
    // Get cart items
    const cartItems = await this.shoppingCartModel
      .find({ user_id: userId })
      .populate('product_id')
      .exec();

    if (cartItems.length === 0) {
      throw new Error('Cart is empty');
    }

    // Create order
    const order = new this.orderModel({
      ...createOrderDto,
      user_id: userId,
      orderDate: new Date(),
    });

    const savedOrder = await order.save();

    // Create order details and update product stock
    const orderDetails: OrderDetailDocument[] = [];
    for (const cartItem of cartItems) {
      const product = cartItem.product_id as any;
      
      // Check if product has enough stock
      if (product.stock < cartItem.quantity) {
        throw new Error(`Insufficient stock for product: ${product.name}`);
      }

      // Create order detail
      const orderDetail = new this.orderDetailModel({
        order_id: savedOrder._id,
        product_id: product._id,
        quantity: cartItem.quantity,
        unit_price: product.price,
      });

      const savedOrderDetail = await orderDetail.save();
      orderDetails.push(savedOrderDetail);

      // Update product stock
      await this.productModel.findByIdAndUpdate(
        product._id,
        { $inc: { stock: -cartItem.quantity } },
      );
    }

    // Clear cart after successful order
    await this.shoppingCartModel.deleteMany({ user_id: userId });

    return {
      order: savedOrder,
      orderDetails,
    };
  }

  async updateStatus(id: string, updateOrderStatusDto: UpdateOrderStatusDto) {
    return this.orderModel.findByIdAndUpdate(
      id,
      updateOrderStatusDto,
      { new: true },
    ).populate('user_id').exec();
  }

  async delete(id: string) {
    // Get order details to restore product stock
    const orderDetails = await this.orderDetailModel.find({ order_id: id }).exec();
    
    for (const orderDetail of orderDetails) {
      await this.productModel.findByIdAndUpdate(
        orderDetail.product_id,
        { $inc: { stock: orderDetail.quantity } },
      );
    }

    // Delete order details
    await this.orderDetailModel.deleteMany({ order_id: id });

    // Delete order
    return this.orderModel.findByIdAndDelete(id).exec();
  }

  async getOrderSummary(id: string) {
    const order = await this.findById(id);
    const orderDetails = await this.orderDetailModel
      .find({ order_id: id })
      .populate('product_id')
      .exec();

    let total = 0;
    for (const detail of orderDetails) {
      total += detail.unit_price * detail.quantity;
    }

    return {
      order,
      orderDetails,
      total,
      itemCount: orderDetails.reduce((sum, detail) => sum + detail.quantity, 0),
    };
  }
}

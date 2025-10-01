import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { OrderDetail, OrderDetailDocument } from '../../entities/order-detail.entity';

@Injectable()
export class OrderDetailService {
  constructor(
    @InjectModel(OrderDetail.name) private orderDetailModel: Model<OrderDetailDocument>,
  ) {}

  async findAllByOrder(orderId: string) {
    return this.orderDetailModel
      .find({ order_id: orderId })
      .populate('product_id')
      .exec();
  }

  async findAll() {
    return this.orderDetailModel
      .find()
      .populate('product_id')
      .populate('order_id')
      .exec();
  }

  async findById(id: string) {
    return this.orderDetailModel
      .findById(id)
      .populate('product_id')
      .populate('order_id')
      .exec();
  }

  async findByProduct(productId: string) {
    return this.orderDetailModel
      .find({ product_id: productId })
      .populate('order_id')
      .exec();
  }

  async getOrderDetailStats(orderId: string) {
    const orderDetails = await this.findAllByOrder(orderId);
    
    let totalAmount = 0;
    let totalQuantity = 0;
    
    for (const detail of orderDetails) {
      totalAmount += detail.unit_price * detail.quantity;
      totalQuantity += detail.quantity;
    }

    return {
      orderDetails,
      totalAmount,
      totalQuantity,
      itemCount: orderDetails.length,
    };
  }
}

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { OrderStatus } from '../enums/user-role.enum';

export type OrderDocument = Order & Document;

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true, default: Date.now })
  orderDate: Date;

  @Prop({ required: true })
  receiveDate: Date;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user_id: Types.ObjectId;

  @Prop({ 
    enum: Object.values(OrderStatus),
    default: OrderStatus.PENDING 
  })
  status: OrderStatus;
}

export const OrderSchema = SchemaFactory.createForClass(Order);

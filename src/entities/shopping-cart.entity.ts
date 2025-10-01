import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ShoppingCartDocument = ShoppingCart & Document;

@Schema({ timestamps: true })
export class ShoppingCart {
  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  user_id: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Product', required: true })
  product_id: Types.ObjectId;

  @Prop({ required: true, min: 1 })
  quantity: number;
}

export const ShoppingCartSchema = SchemaFactory.createForClass(ShoppingCart);

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { CategoryStatus } from '../enums/user-role.enum';

export type CategoryDocument = Category & Document;

@Schema({ timestamps: true })
export class Category {
  @Prop({ required: true })
  name: string;

  @Prop({ 
    enum: Object.values(CategoryStatus),
    default: CategoryStatus.ACTIVE 
  })
  status: CategoryStatus;
}

export const CategorySchema = SchemaFactory.createForClass(Category);

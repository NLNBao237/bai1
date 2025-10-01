import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { UserRole } from '../enums/user-role.enum';

export type RoleDocument = Role & Document;

@Schema({ timestamps: true })
export class Role {
  @Prop({ 
    required: true, 
    unique: true,
    enum: Object.values(UserRole),
    default: UserRole.USER
  })
  name: UserRole;
}

export const RoleSchema = SchemaFactory.createForClass(Role);

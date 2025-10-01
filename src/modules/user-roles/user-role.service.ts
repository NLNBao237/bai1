import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UserRole as UserRoleEntity, UserRoleDocument } from '../../entities/user-role.entity';

@Injectable()
export class UserRoleService {
  constructor(
    @InjectModel(UserRoleEntity.name) private userRoleModel: Model<UserRoleDocument>,
  ) {}

  async findAll() {
    return this.userRoleModel.find().populate('user_id').populate('role_id').exec();
  }

  async findByUserId(userId: string) {
    return this.userRoleModel.find({ user_id: userId }).populate('role_id').exec();
  }

  async findByRoleId(roleId: string) {
    return this.userRoleModel.find({ role_id: roleId }).populate('user_id').exec();
  }

  async assignRoleToUser(userId: string, roleId: string) {
    // Check if user already has this role
    const existingUserRole = await this.userRoleModel.findOne({
      user_id: userId,
      role_id: roleId
    }).exec();

    if (existingUserRole) {
      throw new Error('User already has this role');
    }

    const userRole = new this.userRoleModel({
      user_id: userId,
      role_id: roleId
    });

    return userRole.save();
  }

  async removeRoleFromUser(userId: string, roleId: string) {
    return this.userRoleModel.findOneAndDelete({
      user_id: userId,
      role_id: roleId
    }).exec();
  }

  async getUserRoles(userId: string) {
    return this.userRoleModel.find({ user_id: userId }).populate('role_id').exec();
  }
}

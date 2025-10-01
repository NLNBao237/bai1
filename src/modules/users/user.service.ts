import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../../entities/user.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  async findAll() {
    return this.userModel.find().select('-password').exec();
  }

  async findById(id: string) {
    return this.userModel.findById(id).select('-password').exec();
  }

  async findByEmail(email: string) {
    return this.userModel.findOne({ email }).exec();
  }

  async updateStatus(id: string, status: string) {
    return this.userModel.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    ).select('-password').exec();
  }

  async updateUser(id: string, updateData: any) {
    return this.userModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true },
    ).select('-password').exec();
  }
}

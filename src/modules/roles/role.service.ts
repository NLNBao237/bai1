import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Role, RoleDocument } from '../../entities/role.entity';

@Injectable()
export class RoleService {
  constructor(
    @InjectModel(Role.name) private roleModel: Model<RoleDocument>,
  ) {}

  async findAll() {
    return this.roleModel.find().exec();
  }

  async findById(id: string) {
    return this.roleModel.findById(id).exec();
  }

  async findByName(name: string) {
    return this.roleModel.findOne({ name }).exec();
  }

  async create(name: string) {
    const role = new this.roleModel({ name });
    return role.save();
  }

  async createDefaultRoles() {
    const existingRoles = await this.roleModel.find().exec();
    
    if (existingRoles.length === 0) {
      const roles = [
        { name: 'admin' },
        { name: 'user' },
        { name: 'moderator' },
        { name: 'seller' }
      ];

      for (const roleData of roles) {
        const role = new this.roleModel(roleData);
        await role.save();
      }

      console.log('Default roles created successfully');
    }
  }
}

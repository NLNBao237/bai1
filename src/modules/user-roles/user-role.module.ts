import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserRoleService } from './user-role.service';
import { UserRoleController } from './user-role.controller';
import { UserRole, UserRoleSchema } from '../../entities/user-role.entity';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: UserRole.name, schema: UserRoleSchema }]),
  ],
  controllers: [UserRoleController],
  providers: [UserRoleService],
  exports: [UserRoleService],
})
export class UserRoleModule {}

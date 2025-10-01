import { IsEnum } from 'class-validator';
import { UserStatus, CategoryStatus, ProductStatus, OrderStatus } from '../../enums/user-role.enum';

export class UpdateUserStatusDto {
  @IsEnum(UserStatus)
  status: UserStatus;
}

export class UpdateCategoryStatusDto {
  @IsEnum(CategoryStatus)
  status: CategoryStatus;
}

export class UpdateProductStatusDto {
  @IsEnum(ProductStatus)
  status: ProductStatus;
}

export class UpdateOrderStatusDto {
  @IsEnum(OrderStatus)
  status: OrderStatus;
}


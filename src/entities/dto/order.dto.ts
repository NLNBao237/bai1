import { IsNotEmpty, IsString, IsDateString, IsOptional } from 'class-validator';

export class CreateOrderDto {
  @IsNotEmpty()
  @IsDateString()
  receiveDate: string;

  @IsOptional()
  @IsString()
  status?: string;
}

import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, ValidationPipe } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from '../../entities/dto/order.dto';
import { UpdateOrderStatusDto } from '../../entities/dto/status-update.dto';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';
import { CurrentUser } from '../../decorators/user.decorator';

@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll(@CurrentUser() user: any) {
    return this.orderService.findAllByUser(user.userId);
  }

  @Get('admin/all')
  @UseGuards(JwtAuthGuard)
  async findAllAdmin() {
    return this.orderService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string) {
    return this.orderService.findById(id);
  }

  @Get(':id/summary')
  @UseGuards(JwtAuthGuard)
  async getOrderSummary(@Param('id') id: string) {
    return this.orderService.getOrderSummary(id);
  }

  @Post('checkout')
  @UseGuards(JwtAuthGuard)
  async checkout(
    @CurrentUser() user: any,
    @Body(ValidationPipe) createOrderDto: CreateOrderDto,
  ) {
    return this.orderService.create(user.userId, createOrderDto);
  }

  @Put(':id/status')
  @UseGuards(JwtAuthGuard)
  async updateStatus(
    @Param('id') id: string,
    @Body(ValidationPipe) updateOrderStatusDto: UpdateOrderStatusDto,
  ) {
    return this.orderService.updateStatus(id, updateOrderStatusDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  async delete(@Param('id') id: string) {
    return this.orderService.delete(id);
  }
}

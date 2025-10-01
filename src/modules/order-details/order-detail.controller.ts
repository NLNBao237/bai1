import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { OrderDetailService } from './order-detail.service';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';

@Controller('order-details')
export class OrderDetailController {
  constructor(private orderDetailService: OrderDetailService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  async findAll() {
    return this.orderDetailService.findAll();
  }

  @Get('order/:orderId')
  @UseGuards(JwtAuthGuard)
  async findAllByOrder(@Param('orderId') orderId: string) {
    return this.orderDetailService.findAllByOrder(orderId);
  }

  @Get('order/:orderId/stats')
  @UseGuards(JwtAuthGuard)
  async getOrderDetailStats(@Param('orderId') orderId: string) {
    return this.orderDetailService.getOrderDetailStats(orderId);
  }

  @Get('product/:productId')
  @UseGuards(JwtAuthGuard)
  async findByProduct(@Param('productId') productId: string) {
    return this.orderDetailService.findByProduct(productId);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  async findOne(@Param('id') id: string) {
    return this.orderDetailService.findById(id);
  }
}

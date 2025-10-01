import { Controller, Get, Post, Delete, Param, Body, UseGuards, ValidationPipe } from '@nestjs/common';
import { UserRoleService } from './user-role.service';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';

@Controller('user-roles')
@UseGuards(JwtAuthGuard)
export class UserRoleController {
  constructor(private userRoleService: UserRoleService) {}

  @Get()
  async findAll() {
    return this.userRoleService.findAll();
  }

  @Get('user/:userId')
  async findByUserId(@Param('userId') userId: string) {
    return this.userRoleService.findByUserId(userId);
  }

  @Get('role/:roleId')
  async findByRoleId(@Param('roleId') roleId: string) {
    return this.userRoleService.findByRoleId(roleId);
  }

  @Get('user/:userId/roles')
  async getUserRoles(@Param('userId') userId: string) {
    return this.userRoleService.getUserRoles(userId);
  }

  @Post('assign')
  async assignRoleToUser(
    @Body('userId', ValidationPipe) userId: string,
    @Body('roleId', ValidationPipe) roleId: string,
  ) {
    return this.userRoleService.assignRoleToUser(userId, roleId);
  }

  @Delete('remove')
  async removeRoleFromUser(
    @Body('userId', ValidationPipe) userId: string,
    @Body('roleId', ValidationPipe) roleId: string,
  ) {
    return this.userRoleService.removeRoleFromUser(userId, roleId);
  }
}

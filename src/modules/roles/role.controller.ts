import { Controller, Get, Post, Param, Body, UseGuards, ValidationPipe } from '@nestjs/common';
import { RoleService } from './role.service';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';

@Controller('roles')
@UseGuards(JwtAuthGuard)
export class RoleController {
  constructor(private roleService: RoleService) {}

  @Get()
  async findAll() {
    return this.roleService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.roleService.findById(id);
  }

  @Post()
  async create(@Body('name', ValidationPipe) name: string) {
    return this.roleService.create(name);
  }

  @Post('init')
  async initDefaultRoles() {
    await this.roleService.createDefaultRoles();
    return { message: 'Default roles initialized successfully' };
  }
}

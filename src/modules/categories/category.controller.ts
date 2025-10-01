import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, ValidationPipe } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto, UpdateCategoryDto } from '../../entities/dto/category.dto';
import { UpdateCategoryStatusDto } from '../../entities/dto/status-update.dto';
import { JwtAuthGuard } from '../../guards/jwt-auth.guard';

@Controller('categories')
@UseGuards(JwtAuthGuard)
export class CategoryController {
  constructor(private categoryService: CategoryService) {}

  @Get()
  async findAll() {
    return this.categoryService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.categoryService.findById(id);
  }

  @Post()
  async create(@Body(ValidationPipe) createCategoryDto: CreateCategoryDto) {
    return this.categoryService.create(createCategoryDto);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body(ValidationPipe) updateCategoryDto: UpdateCategoryDto,
  ) {
    return this.categoryService.update(id, updateCategoryDto);
  }

  @Put(':id/status')
  async updateStatus(
    @Param('id') id: string,
    @Body(ValidationPipe) updateCategoryStatusDto: UpdateCategoryStatusDto,
  ) {
    return this.categoryService.updateStatus(id, updateCategoryStatusDto.status);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.categoryService.delete(id);
  }
}

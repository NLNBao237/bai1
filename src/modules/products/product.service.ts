import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from '../../entities/product.entity';
import { CreateProductDto, UpdateProductDto } from '../../entities/dto/product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async findAll() {
    return this.productModel.find().populate('category_id').exec();
  }

  async findById(id: string) {
    return this.productModel.findById(id).populate('category_id').exec();
  }

  async findByCategory(categoryId: string) {
    return this.productModel.find({ category_id: categoryId }).populate('category_id').exec();
  }

  async create(createProductDto: CreateProductDto) {
    const product = new this.productModel(createProductDto);
    return product.save();
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    return this.productModel.findByIdAndUpdate(
      id,
      updateProductDto,
      { new: true },
    ).populate('category_id').exec();
  }

  async updateStatus(id: string, status: string) {
    return this.productModel.findByIdAndUpdate(
      id,
      { status },
      { new: true },
    ).populate('category_id').exec();
  }

  async updateStock(id: string, stock: number) {
    return this.productModel.findByIdAndUpdate(
      id,
      { stock },
      { new: true },
    ).populate('category_id').exec();
  }

  async delete(id: string) {
    return this.productModel.findByIdAndDelete(id).exec();
  }
}

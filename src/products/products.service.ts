import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Product, ProductDocument } from '../schemas/product.schema';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  findByCategory(categoryId: Types.ObjectId) {
    return this.productModel.find({ category: categoryId });
  }

  findByName(name: string) {
    return this.productModel.findOne({ name });
  }

  findById(id: string) {
    return this.productModel.findById(id);
  }
}

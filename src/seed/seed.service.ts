import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category, CategoryDocument } from '../schemas/category.schema';
import { Product, ProductDocument } from '../schemas/product.schema';

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectModel(Category.name) private categoryModel: Model<CategoryDocument>,
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async onModuleInit() {
    const count = await this.categoryModel.countDocuments();
    if (count > 0) return; 

    const drinks = await this.categoryModel.create({
      name: 'Ichimliklar',
      key: 'drinks',
    });
    const food = await this.categoryModel.create({
      name: 'Taomlar',
      key: 'food',
    });
    const sweets = await this.categoryModel.create({
      name: 'Shirinliklar',
      key: 'sweets',
      
    });

    await this.productModel.insertMany([
      {
        name: 'Coca-Cola 0.5L',
        price: 8000,
        description: 'Gazlangan ichimlik, sovutilgan holda beriladi',
        imageUrl: '',
        category: drinks._id,
      },
      {
        name: 'Fanta 0.5L',
        price: 8000,
        description: 'Apelsin tamli gazlangan ichimlik',
        imageUrl: '',
        category: drinks._id,
      },
      {
        name: 'Cheeseburger',
        price: 25000,
        description: 'Mol goshti, pishloq, pomidor, salat, maxsus sous',
        imageUrl: '',
        category: food._id,
      },
      {
        name: 'Lavash',
        price: 22000,
        description: 'Tovuq goshti, sabzavotlar, maxsus sous, lavash nonida',
        imageUrl: '',
        category: food._id,
      },
      {
        name: 'Tiramisu',
        price: 18000,
        description: 'Italyancha shirinlik, kofe va mascarpone bilan',
        imageUrl: '',
        category: sweets._id,
      },
    ]);

    this.logger.log('Boshlangich kategoriya va mahsulotlar qoshildi');
  }
}

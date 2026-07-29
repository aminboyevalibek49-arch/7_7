import { OnModuleInit } from '@nestjs/common';
import { Model } from 'mongoose';
import { CategoryDocument } from '../schemas/category.schema';
import { ProductDocument } from '../schemas/product.schema';
export declare class SeedService implements OnModuleInit {
    private categoryModel;
    private productModel;
    private readonly logger;
    constructor(categoryModel: Model<CategoryDocument>, productModel: Model<ProductDocument>);
    onModuleInit(): Promise<void>;
}

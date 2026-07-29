"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const category_schema_1 = require("../schemas/category.schema");
const product_schema_1 = require("../schemas/product.schema");
let SeedService = SeedService_1 = class SeedService {
    constructor(categoryModel, productModel) {
        this.categoryModel = categoryModel;
        this.productModel = productModel;
        this.logger = new common_1.Logger(SeedService_1.name);
    }
    async onModuleInit() {
        const count = await this.categoryModel.countDocuments();
        if (count > 0)
            return;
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
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(category_schema_1.Category.name)),
    __param(1, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], SeedService);
//# sourceMappingURL=seed.service.js.map
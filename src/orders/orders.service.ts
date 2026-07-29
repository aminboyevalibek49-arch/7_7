import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Order, OrderDocument } from '../schemas/order.schema';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
  ) {}

  create(userId: Types.ObjectId, productId: Types.ObjectId, quantity = 1) {
    return this.orderModel.create({ user: userId, product: productId, quantity });
  }
}

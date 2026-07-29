import { Model, Types } from 'mongoose';
import { Order, OrderDocument } from '../schemas/order.schema';
export declare class OrdersService {
    private orderModel;
    constructor(orderModel: Model<OrderDocument>);
    create(userId: Types.ObjectId, productId: Types.ObjectId, quantity?: number): Promise<import("mongoose").Document<unknown, {}, OrderDocument, {}, {}> & Order & import("mongoose").Document<Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: Types.ObjectId;
    }> & {
        __v: number;
    }>;
}

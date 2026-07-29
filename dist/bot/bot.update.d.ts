import { Context } from "telegraf";
import { UsersService } from "../users/users.service";
import { CategoriesService } from "../categories/categories.service";
import { ProductsService } from "../products/products.service";
import { OrdersService } from "../orders/orders.service";
export declare class BotUpdate {
    private readonly usersService;
    private readonly categoriesService;
    private readonly productsService;
    private readonly ordersService;
    constructor(usersService: UsersService, categoriesService: CategoriesService, productsService: ProductsService, ordersService: OrdersService);
    onStart(ctx: Context): Promise<void>;
    onContact(ctx: Context): Promise<void>;
    onLocation(ctx: Context): Promise<void>;
    onText(ctx: Context): Promise<void>;
    onOrder(ctx: Context): Promise<void>;
}

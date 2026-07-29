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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BotUpdate = void 0;
const nestjs_telegraf_1 = require("nestjs-telegraf");
const telegraf_1 = require("telegraf");
const users_service_1 = require("../users/users.service");
const categories_service_1 = require("../categories/categories.service");
const products_service_1 = require("../products/products.service");
const orders_service_1 = require("../orders/orders.service");
const keyboards_1 = require("./keyboards/keyboards");
let BotUpdate = class BotUpdate {
    constructor(usersService, categoriesService, productsService, ordersService) {
        this.usersService = usersService;
        this.categoriesService = categoriesService;
        this.productsService = productsService;
        this.ordersService = ordersService;
    }
    async onStart(ctx) {
        const telegramId = ctx.from.id;
        let user = await this.usersService.findByTelegramId(telegramId);
        if (!user) {
            user = await this.usersService.create(telegramId);
        }
        if (user.step === "done") {
            await ctx.reply(`Xush kelibsiz, ${user.fullName}!Kerakli bo'limni tanlang:`, (0, keyboards_1.mainMenuKeyboard)());
            return;
        }
        await this.usersService.setStep(telegramId, "phone");
        await ctx.reply("Assalomu alaykum! Mini fastfood botiga xush kelibsiz!" +
            "Davom etish uchun telefon raqamingizni yuboring ", (0, keyboards_1.phoneKeyboard)());
    }
    async onContact(ctx) {
        const telegramId = ctx.from.id;
        const user = await this.usersService.findByTelegramId(telegramId);
        if (!user || user.step !== "phone")
            return;
        const contact = ctx.message.contact;
        if (contact.user_id && contact.user_id !== telegramId) {
            await ctx.reply("Iltimos, o‘zingizning telefon raqamingizni yuboring ");
            return;
        }
        await this.usersService.setPhone(telegramId, contact.phone_number);
        await this.usersService.setStep(telegramId, "location");
        await ctx.reply("Rahmat! Endi manzilingizni (lokatsiya) yuboring ", (0, keyboards_1.locationKeyboard)());
    }
    async onLocation(ctx) {
        const telegramId = ctx.from.id;
        const user = await this.usersService.findByTelegramId(telegramId);
        if (!user || user.step !== "location")
            return;
        const location = ctx.message.location;
        await this.usersService.setLocation(telegramId, location.latitude, location.longitude);
        await this.usersService.setStep(telegramId, "name");
        await ctx.reply("Ismingizni yozib yuboring ", {
            reply_markup: { remove_keyboard: true },
        });
    }
    async onText(ctx) {
        const telegramId = ctx.from.id;
        const text = ctx.message.text;
        const user = await this.usersService.findByTelegramId(telegramId);
        if (!user)
            return;
        if (user.step === "name") {
            const fullName = text.trim();
            await this.usersService.setName(telegramId, fullName);
            await this.usersService.setStep(telegramId, "done");
            await ctx.reply(`Rahmat, ${fullName}! Ro'yxatdan muvaffaqiyatli o'tdingiz `, (0, keyboards_1.mainMenuKeyboard)());
            return;
        }
        if (user.step !== "done")
            return;
        if (text === keyboards_1.BACK_LABEL) {
            await ctx.reply("Bosh menyu:", (0, keyboards_1.mainMenuKeyboard)());
            return;
        }
        if (keyboards_1.CATEGORY_LABELS[text]) {
            const key = keyboards_1.CATEGORY_LABELS[text];
            const category = await this.categoriesService.findByKey(key);
            if (!category) {
                await ctx.reply("Bu bo‘lim topilmadi ");
                return;
            }
            const products = await this.productsService.findByCategory(category._id);
            if (!products.length) {
                await ctx.reply("Hozircha bu bo‘limda mahsulot yo‘q ", (0, keyboards_1.mainMenuKeyboard)());
                return;
            }
            await ctx.reply(`${text} ro'yxati (kerakli mahsulot nomini tanlang):`, (0, keyboards_1.productsKeyboard)(products.map((p) => p.name)));
            return;
        }
        const product = await this.productsService.findByName(text);
        if (product) {
            const caption = `<b>${product.name}</b>` +
                ` Narxi: ${product.price.toLocaleString("ru-RU")} so'm` +
                ` Tarkibi: ${product.description || "ma'lumot kiritilmagan"}`;
            if (product.imageUrl) {
                await ctx.replyWithPhoto(product.imageUrl, {
                    caption,
                    parse_mode: "HTML",
                    ...(0, keyboards_1.orderInlineKeyboard)(product._id.toString()),
                });
            }
            else {
                await ctx.reply(caption, {
                    parse_mode: "HTML",
                    ...(0, keyboards_1.orderInlineKeyboard)(product._id.toString()),
                });
            }
            return;
        }
        await ctx.reply("Iltimos, menyudagi tugmalardan birini tanlang ");
    }
    async onOrder(ctx) {
        const telegramId = ctx.from.id;
        const user = await this.usersService.findByTelegramId(telegramId);
        const data = ctx.callbackQuery.data;
        const productId = data.split(":")[1];
        const product = await this.productsService.findById(productId);
        if (!user || !product) {
            await ctx.answerCbQuery("Xatolik yuz berdi ");
            return;
        }
        await this.ordersService.create(user._id, product._id);
        await ctx.answerCbQuery("Buyurtmangiz qabul qilindi ");
        await ctx.reply(`Buyurtmangiz qabul qilindi!` +
            ` ${product.name}` +
            ` ${product.price.toLocaleString("ru-RU")} so'm` +
            ` Tez orada operatorlarimiz siz bilan bog'lanishadi.`);
    }
};
exports.BotUpdate = BotUpdate;
__decorate([
    (0, nestjs_telegraf_1.Start)(),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [telegraf_1.Context]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "onStart", null);
__decorate([
    (0, nestjs_telegraf_1.On)("contact"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [telegraf_1.Context]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "onContact", null);
__decorate([
    (0, nestjs_telegraf_1.On)("location"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [telegraf_1.Context]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "onLocation", null);
__decorate([
    (0, nestjs_telegraf_1.On)("text"),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [telegraf_1.Context]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "onText", null);
__decorate([
    (0, nestjs_telegraf_1.Action)(/order:.+/),
    __param(0, (0, nestjs_telegraf_1.Ctx)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [telegraf_1.Context]),
    __metadata("design:returntype", Promise)
], BotUpdate.prototype, "onOrder", null);
exports.BotUpdate = BotUpdate = __decorate([
    (0, nestjs_telegraf_1.Update)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        categories_service_1.CategoriesService,
        products_service_1.ProductsService,
        orders_service_1.OrdersService])
], BotUpdate);
//# sourceMappingURL=bot.update.js.map
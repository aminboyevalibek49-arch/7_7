import { Ctx, Start, Update, On, Action } from "nestjs-telegraf";
import { Context } from "telegraf";
import { UsersService } from "../users/users.service";
import { CategoriesService } from "../categories/categories.service";
import { ProductsService } from "../products/products.service";
import { OrdersService } from "../orders/orders.service";
import {
  phoneKeyboard,
  locationKeyboard,
  mainMenuKeyboard,
  productsKeyboard,
  orderInlineKeyboard,
  CATEGORY_LABELS,
  BACK_LABEL,
} from "./keyboards/keyboards";

@Update()
export class BotUpdate {
  constructor(
    private readonly usersService: UsersService,
    private readonly categoriesService: CategoriesService,
    private readonly productsService: ProductsService,
    private readonly ordersService: OrdersService,
  ) {}

  @Start()
  async onStart(@Ctx() ctx: Context) {
    const telegramId = ctx.from.id;
    let user = await this.usersService.findByTelegramId(telegramId);

    if (!user) {
      user = await this.usersService.create(telegramId);
    }

    if (user.step === "done") {
      await ctx.reply(
        `Xush kelibsiz, ${user.fullName}!Kerakli bo'limni tanlang:`,
        mainMenuKeyboard(),
      );
      return;
    }

    await this.usersService.setStep(telegramId, "phone");
    await ctx.reply(
      "Assalomu alaykum! Mini fastfood botiga xush kelibsiz!" +
        "Davom etish uchun telefon raqamingizni yuboring ",
      phoneKeyboard(),
    );
  }

  @On("contact")
  async onContact(@Ctx() ctx: Context) {
    const telegramId = ctx.from.id;
    const user = await this.usersService.findByTelegramId(telegramId);
    if (!user || user.step !== "phone") return;

    const contact = (ctx.message as any).contact;

    if (contact.user_id && contact.user_id !== telegramId) {
      await ctx.reply("Iltimos, o‘zingizning telefon raqamingizni yuboring ");
      return;
    }

    await this.usersService.setPhone(telegramId, contact.phone_number);
    await this.usersService.setStep(telegramId, "location");

    await ctx.reply(
      "Rahmat! Endi manzilingizni (lokatsiya) yuboring ",
      locationKeyboard(),
    );
  }

  @On("location")
  async onLocation(@Ctx() ctx: Context) {
    const telegramId = ctx.from.id;
    const user = await this.usersService.findByTelegramId(telegramId);
    if (!user || user.step !== "location") return;

    const location = (ctx.message as any).location;
    await this.usersService.setLocation(
      telegramId,
      location.latitude,
      location.longitude,
    );
    await this.usersService.setStep(telegramId, "name");

    await ctx.reply("Ismingizni yozib yuboring ", {
      reply_markup: { remove_keyboard: true },
    } as any);
  }

  @On("text")
  async onText(@Ctx() ctx: Context) {
    const telegramId = ctx.from.id;
    const text = (ctx.message as any).text as string;
    const user = await this.usersService.findByTelegramId(telegramId);
    if (!user) return;

    if (user.step === "name") {
      const fullName = text.trim();
      await this.usersService.setName(telegramId, fullName);
      await this.usersService.setStep(telegramId, "done");
      await ctx.reply(
        `Rahmat, ${fullName}! Ro'yxatdan muvaffaqiyatli o'tdingiz `,
        mainMenuKeyboard(),
      );
      return;
    }

    if (user.step !== "done") return;

    if (text === BACK_LABEL) {
      await ctx.reply("Bosh menyu:", mainMenuKeyboard());
      return;
    }

    if (CATEGORY_LABELS[text]) {
      const key = CATEGORY_LABELS[text];
      const category = await this.categoriesService.findByKey(key);
      if (!category) {
        await ctx.reply("Bu bo‘lim topilmadi ");
        return;
      }

      const products = await this.productsService.findByCategory(category._id);
      if (!products.length) {
        await ctx.reply(
          "Hozircha bu bo‘limda mahsulot yo‘q ",
          mainMenuKeyboard(),
        );
        return;
      }

      await ctx.reply(
        `${text} ro'yxati (kerakli mahsulot nomini tanlang):`,
        productsKeyboard(products.map((p) => p.name)),
      );
      return;
    }

    const product = await this.productsService.findByName(text);
    if (product) {
      const caption =
        `<b>${product.name}</b>` +
        ` Narxi: ${product.price.toLocaleString("ru-RU")} so'm` +
        ` Tarkibi: ${product.description || "ma'lumot kiritilmagan"}`;

      if (product.imageUrl) {
        await ctx.replyWithPhoto(product.imageUrl, {
          caption,
          parse_mode: "HTML",
          ...orderInlineKeyboard(product._id.toString()),
        } as any);
      } else {
        await ctx.reply(caption, {
          parse_mode: "HTML",
          ...orderInlineKeyboard(product._id.toString()),
        } as any);
      }
      return;
    }

    await ctx.reply("Iltimos, menyudagi tugmalardan birini tanlang ");
  }

  @Action(/order:.+/)
  async onOrder(@Ctx() ctx: Context) {
    const telegramId = ctx.from.id;
    const user = await this.usersService.findByTelegramId(telegramId);
    const data = (ctx.callbackQuery as any).data as string;
    const productId = data.split(":")[1];

    const product = await this.productsService.findById(productId);
    if (!user || !product) {
      await ctx.answerCbQuery("Xatolik yuz berdi ");
      return;
    }

    await this.ordersService.create(user._id, product._id);

    await ctx.answerCbQuery("Buyurtmangiz qabul qilindi ");
    await ctx.reply(
      `Buyurtmangiz qabul qilindi!` +
        ` ${product.name}` +
        ` ${product.price.toLocaleString("ru-RU")} so'm` +
        ` Tez orada operatorlarimiz siz bilan bog'lanishadi.`,
    );
  }
}

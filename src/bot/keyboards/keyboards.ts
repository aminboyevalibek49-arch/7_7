import { Markup } from "telegraf";

export const BACK_LABEL = "Orqaga";

export const CATEGORY_LABELS: Record<string, string> = {
  Ichimliklar: "drinks",
  Taomlar: "food",
  Shirinliklar: "sweets",
};

export const phoneKeyboard = () =>
  Markup.keyboard([Markup.button.contactRequest("Telefon raqamni yuborish")])
    .resize()
    .oneTime();

export const locationKeyboard = () =>
  Markup.keyboard([Markup.button.locationRequest("Manzilni yuborish")])
    .resize()
    .oneTime();

export const mainMenuKeyboard = () =>
  Markup.keyboard([["Ichimliklar", "Taomlar"], ["Shirinliklar"]]).resize();

export const productsKeyboard = (productNames: string[]) =>
  Markup.keyboard([...chunk(productNames, 2), [BACK_LABEL]]).resize();

export const orderInlineKeyboard = (productId: string) =>
  Markup.inlineKeyboard([
    Markup.button.callback("Buyurtma berish", `order:${productId}`),
  ]);

function chunk<T>(arr: T[], size: number): T[][] {
  const res: T[][] = [];
  for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size));
  return res;
}

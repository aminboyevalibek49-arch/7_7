import { Markup } from "telegraf";
export declare const BACK_LABEL = "Orqaga";
export declare const CATEGORY_LABELS: Record<string, string>;
export declare const phoneKeyboard: () => Markup.Markup<import("@telegraf/types").ReplyKeyboardMarkup>;
export declare const locationKeyboard: () => Markup.Markup<import("@telegraf/types").ReplyKeyboardMarkup>;
export declare const mainMenuKeyboard: () => Markup.Markup<import("@telegraf/types").ReplyKeyboardMarkup>;
export declare const productsKeyboard: (productNames: string[]) => Markup.Markup<import("@telegraf/types").ReplyKeyboardMarkup>;
export declare const orderInlineKeyboard: (productId: string) => Markup.Markup<import("@telegraf/types").InlineKeyboardMarkup>;

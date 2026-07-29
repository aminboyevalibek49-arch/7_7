"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderInlineKeyboard = exports.productsKeyboard = exports.mainMenuKeyboard = exports.locationKeyboard = exports.phoneKeyboard = exports.CATEGORY_LABELS = exports.BACK_LABEL = void 0;
const telegraf_1 = require("telegraf");
exports.BACK_LABEL = "Orqaga";
exports.CATEGORY_LABELS = {
    Ichimliklar: "drinks",
    Taomlar: "food",
    Shirinliklar: "sweets",
};
const phoneKeyboard = () => telegraf_1.Markup.keyboard([telegraf_1.Markup.button.contactRequest("Telefon raqamni yuborish")])
    .resize()
    .oneTime();
exports.phoneKeyboard = phoneKeyboard;
const locationKeyboard = () => telegraf_1.Markup.keyboard([telegraf_1.Markup.button.locationRequest("Manzilni yuborish")])
    .resize()
    .oneTime();
exports.locationKeyboard = locationKeyboard;
const mainMenuKeyboard = () => telegraf_1.Markup.keyboard([["Ichimliklar", "Taomlar"], ["Shirinliklar"]]).resize();
exports.mainMenuKeyboard = mainMenuKeyboard;
const productsKeyboard = (productNames) => telegraf_1.Markup.keyboard([...chunk(productNames, 2), [exports.BACK_LABEL]]).resize();
exports.productsKeyboard = productsKeyboard;
const orderInlineKeyboard = (productId) => telegraf_1.Markup.inlineKeyboard([
    telegraf_1.Markup.button.callback("Buyurtma berish", `order:${productId}`),
]);
exports.orderInlineKeyboard = orderInlineKeyboard;
function chunk(arr, size) {
    const res = [];
    for (let i = 0; i < arr.length; i += size)
        res.push(arr.slice(i, i + size));
    return res;
}
//# sourceMappingURL=keyboards.js.map
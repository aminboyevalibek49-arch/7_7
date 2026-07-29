# 🍔 Mini Fastfood Yetkazib Berish Boti (NestJS + Mongoose + Telegraf)

## Ishlash mantiqi

1. **/start** bosilganda:
   - Foydalanuvchidan **telefon raqami** so'raladi (contact tugmasi orqali).
   - Keyin **lokatsiya (manzil)** so'raladi.
   - Keyin **ism** oddiy matn xabari orqali so'raladi va bazaga saqlanadi.
   - Ro'yxatdan o'tgach, bosh menyu (**🥤 Ichimliklar / 🍔 Taomlar / 🍰 Shirinliklar**) ko'rsatiladi.
2. Kategoriya tanlanganda o'sha kategoriyadagi barcha mahsulotlar reply-keyboard tugmalari sifatida chiqadi.
3. Mahsulot tanlanganda: **nomi, narxi, rasmi, tarkibi** ko'rsatiladi va pastida **"🛒 Buyurtma berish"** inline tugmasi chiqadi.
4. Tugma bosilganda buyurtma bazaga (`Order` collection) yoziladi va foydalanuvchiga tasdiq xabari yuboriladi.

## O'rnatish

```bash
npm install
cp .env.example .env
```

`.env` faylini to'ldiring:

```
BOT_TOKEN=BotFather'dan olingan token
MONGO_URI=mongodb://localhost:27017/fastfood-bot
PORT=3000
```

MongoDB lokal yoki Atlas'da ishga tushirilgan bo'lishi kerak.

## Ishga tushirish

```bash
npm run start:dev
```

Birinchi marta ishga tushganda `SeedService` avtomatik ravishda 3 ta kategoriya
(Ichimliklar, Taomlar, Shirinliklar) va namunaviy 5 ta mahsulotni bazaga qo'shadi.
O'zingizning mahsulotlaringizni MongoDB orqali to'g'ridan-to'g'ri qo'shishingiz yoki
`src/seed/seed.service.ts` faylini o'zgartirishingiz mumkin.

## Loyiha tuzilishi

```
src/
 ├─ app.module.ts
 ├─ main.ts
 ├─ schemas/          # User, Category, Product, Order (Mongoose sxemalari)
 ├─ users/            # foydalanuvchi CRUD (telefon, lokatsiya, ism, step)
 ├─ categories/        # kategoriya CRUD
 ├─ products/          # mahsulot CRUD
 ├─ orders/            # buyurtma yaratish
 ├─ seed/              # boshlang'ich ma'lumotlarni bazaga qo'shish
 └─ bot/
     ├─ bot.module.ts
     ├─ bot.update.ts      # barcha /start, matn, contact, location, callback handlerlari
     └─ keyboards/keyboards.ts
```

## Mahsulot rasm qo'shish

`imageUrl` maydoniga:
- ochiq URL manzil qo'yishingiz mumkin (https://...jpg), yoki
- botga rasm yuborib, Telegram qaytargan `file_id`ni saqlab, o'sha `file_id`ni yozishingiz mumkin (tavsiya etiladi — tezroq va ishonchli).

## Kengaytirish g'oyalari

- Admin panel/bot orqali mahsulot qo'shish, tahrirlash, o'chirish.
- Buyurtma holatini (`status`) operator tomonidan o'zgartirish va foydalanuvchiga xabar yuborish.
- Savatcha (bir nechta mahsulotni bitta buyurtmaga yig'ish) va miqdor tanlash.
- To'lov integratsiyasi (Payme, Click).
- Guruh/kanalga yangi buyurtmalar haqida avtomatik xabar yuborish.

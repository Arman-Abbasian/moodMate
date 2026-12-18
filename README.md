# Mood Mate 📱✨

اپلیکیشن موبایل (و نسخه وب) مدیریت و پایش وضعیت روحی روزانه، ساخته شده با **React Native (Expo SDK 53)**، **TypeScript**، **NativeWind**، **Redux Toolkit** و بک‌اند **Node.js / Express / MongoDB**.

---

## 🔗 دسترسی و دمو (Demo & Download)

> لینک‌های زیر را بعد از دیپلوی روی Vercel و ساخت APK با EAS جایگزین کنید:

- 🌐 **نسخه وب (Live Demo):** [مشاهده آنلاین در مرورگر](https://YOUR-VERCEL-LINK.vercel.app)
- 📱 **نسخه اندروید (قابل نصب روی گوشی):** [دانلود فایل APK](https://github.com/Arman-Abbasian/moodMate/releases/latest)
- 🔐 **حساب تست دمو (اختیاری):** `demo@example.com` / `123456`

---

## 📸 اسکرین‌شات‌های نسخه موبایل

> پیشنهاد می‌شود ۳ تا ۴ اسکرین‌شات واقعی از گوشی (صفحه ورود، ثبت مود، آمار و نمودارها، پخش موزیک) در پوشه `docs/screenshots` قرار دهید و اینجا لینک بدهید.

---

## ✨ امکانات کلیدی

- ثبت و دسته‌بندی حال‌وهوای روزانه
- نمودارهای آماری و تحلیل روند مودها (پشتیبانی اختصاصی موبایل و وب)
- پخش‌کننده موزیک متناسب با وضعیت روحی (نسخه Native با `expo-av` و نسخه Web)
- احراز هویت با JWT و ذخیره‌سازی امن (`expo-secure-store` در موبایل و `AsyncStorage` در وب)
- بک‌اند اختصاصی با Express، MongoDB (Mongoose) و اعتبارسنجی Zod

---

## 🛠 تکنولوژی‌ها

- **Mobile & Web Frontend:** React Native, Expo (SDK 53), Expo Router, TypeScript, NativeWind (Tailwind CSS), Redux Toolkit, React Hook Form + Zod, Axios
- **Backend:** Node.js, Express 5, TypeScript, MongoDB, Mongoose, JWT, bcryptjs

---

## 🚀 اجرا و بیلد پروژه

### اجرای فرانت‌اند (`frontend`)
```bash
cd frontend
npm install
npm start
```

### گرفتن خروجی وب استاتیک
```bash
cd frontend
npm run build:web
```

### ساخت فایل نصب اندروید (APK) با Expo EAS
```bash
cd frontend
npx eas-cli login
npm run build:apk
```

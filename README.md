# Mood Mate 📱✨

اپلیکیشن موبایل (و نسخه وب) مدیریت و پایش وضعیت روحی روزانه، ساخته شده با **React Native (Expo SDK 53)**، **TypeScript**، **NativeWind**، **Redux Toolkit** و بک‌اند **Node.js / Express / MongoDB**.

---

## 🔗 دسترسی و دمو (Demo & Download)

- 🌐 **نسخه وب (Live Demo روی Netlify):** [مشاهده آنلاین در مرورگر](https://YOUR-NETLIFY-LINK.netlify.app)
- 📱 **نسخه اندروید (قابل نصب روی گوشی):** [دانلود آخرین فایل APK](https://github.com/Arman-Abbasian/moodMate/releases/latest)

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
- ساخت خودکار APK با GitHub Actions و انتشار در GitHub Releases

---

## 🛠 تکنولوژی‌ها

- **Mobile & Web Frontend:** React Native, Expo (SDK 53), Expo Router, TypeScript, NativeWind (Tailwind CSS), Redux Toolkit, React Hook Form + Zod, Axios
- **Backend:** Node.js, Express 5, TypeScript, MongoDB, Mongoose, JWT, bcryptjs
- **CI/CD & Hosting:** GitHub Actions (Android APK Build), Netlify (Web Demo)

---

## 🚀 اجرا و بیلد پروژه

### اجرای فرانت‌اند (`frontend`)
```bash
cd frontend
npm install
npm start
```

### گرفتن خروجی وب استاتیک (برای Netlify)
```bash
cd frontend
npm run build:web
```
خروجی در پوشه `frontend/dist` ساخته می‌شود و با تنظیمات `netlify.toml` به‌صورت خودکار روی Netlify دیپلوی می‌شود.

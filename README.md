# Mood Mate

A cross-platform **React Native (Expo)** & **Web** mobile application for daily mood tracking, emotion analysis, and personalized audio/visual recommendations, backed by **Node.js**, **Express**, **MongoDB Atlas**, and **Netlify Functions**.

---

## Live Demo & Download

- **Web App (Live Demo):** [mood-mate-native.netlify.app](https://mood-mate-native.netlify.app)
- **Android App (Direct APK Download):** [Download mood-mate.apk](https://github.com/Arman-Abbasian/moodMate/releases/latest/download/mood-mate.apk) · [All Releases](https://github.com/Arman-Abbasian/moodMate/releases/latest)

---

## Mobile Screenshots

| Sign Up | Login | Mood Analysis & Music | Statistics |
| :---: | :---: | :---: | :---: |
| <img src="./docs/screenshots/signup.jpg" width="200" alt="Sign Up Screen" /> | <img src="./docs/screenshots/login.jpg" width="200" alt="Login Screen" /> | <img src="./docs/screenshots/home.jpg" width="200" alt="Mood Analysis Screen" /> | <img src="./docs/screenshots/statistics.jpg" width="200" alt="Statistics Screen" /> |

---

## Key Features

- **Emotion Analysis:** Analyzes journal entries across 6 emotions (`joy`, `sadness`, `anger`, `fear`, `love`, `surprise`) with percentage breakdown charts.
- **Personalized Mood Content:** Recommends a matching quote, mood imagery, and music track (native audio player with `expo-av` on mobile and HTML5 audio on web).
- **Mood History & Statistics:** Interactive timeline and bar charts to review emotional trends over time (`day`, `week`, `month`, `year`).
- **Authentication & Security:** JWT access/refresh token flow with `expo-secure-store` on mobile and `AsyncStorage` on web.
- **Cross-Platform UI:** Built once with Expo Router and NativeWind (Tailwind CSS) for both Android and Web.

---

## Tech Stack

- **Mobile & Web Frontend:** React Native, Expo (SDK 53), Expo Router, TypeScript, NativeWind, Redux Toolkit (RTK Query), React Hook Form, Zod, Axios
- **Backend & Database:** Node.js, Express 5, TypeScript, MongoDB Atlas, Mongoose, JWT, bcryptjs, Serverless HTTP
- **CI/CD & Hosting:** GitHub Actions (Automated Android APK Builds & Releases), Netlify (Static Web + Serverless API + Media CDN)

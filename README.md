<div align="center">

# 🍽️ Hunger Saver

**A Full-Stack Community Support & Surplus Food Redistribution Platform**

Connecting **Donors**, **Volunteers**, **Community Members**, and **Admins** across Andhra Pradesh through real-time Web and Mobile applications.

[![React](https://img.shields.io/badge/Web-React_18_+_Vite-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![React Native](https://img.shields.io/badge/Mobile-Expo_57_+_React_Native-000020?style=flat-square&logo=expo&logoColor=white)](https://expo.dev)
[![Node.js](https://img.shields.io/badge/Backend-Node.js_+_Express-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![Firebase](https://img.shields.io/badge/Database-Firebase_Firestore-FFCA28?style=flat-square&logo=firebase&logoColor=black)](https://firebase.google.com)
[![TypeScript](https://img.shields.io/badge/Language-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-FC8019?style=flat-square)](./hungrysaver-mobile-app/LICENSE)

</div>

---

## 📖 Overview

**Hunger Saver** bridges the gap between surplus resources and urgent community needs. It enables individuals and organizations to donate food and essentials, empowers community members to request help, coordinates verified volunteers for last-mile pickup and delivery, and gives administrators complete oversight across every workflow.

The platform ships as a **monorepo** containing:
- **Web Client** — React 18, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts
- **Backend API** — Node.js, Express, Firebase Admin SDK, Nodemailer/SendGrid, Winston logging
- **Mobile App** — React Native (Expo 57, Expo Router), TypeScript, production-ready UI

---

## ✨ Six Core Initiatives

| Initiative | Focus Area | Description |
| :--- | :--- | :--- |
| 🍛 **Annamitra Seva** | Food Redistribution | Surplus food donation, rescue, and meal distribution |
| 📚 **Vidya Jyothi** | Education | Educational supplies and learning support for children |
| 🛡️ **Suraksha Setu** | Emergency Aid | Urgent support for vulnerable individuals and families |
| 🏠 **PunarAsha** | Rehabilitation | Long-term rehabilitation assistance for families in need |
| ⚡ **Raksha Jyothi** | Rapid Response | Emergency response support for humans and animals |
| 🏛️ **Jyothi Nilayam** | Shelter Support | Shelter, care, and essential supplies for humans and animals |

---

## 👥 Role-Based Workflows

- **Donors** — Post donations across all six initiatives, respond to community requests, and track real-time delivery status and impact metrics.
- **Volunteers** — Browse nearby available donations and community calls, claim tasks, update statuses (`Pending → Accepted → Picked → Delivered`), and review completed drives.
- **Community Members** — Submit verified requests for food, shelter, education, or emergency assistance and track fulfillment live.
- **Administrators** — Approve/manage volunteer applications, oversee users, monitor donations and community requests, and audit platform activity.

---

## 🏗️ Architecture

```mermaid
flowchart LR
    Web["Web App (React + Vite)"] --> Auth["Firebase Auth"]
    Mobile["Mobile App (Expo / RN)"] --> Auth
    Web --> API["Express API Server"]
    Mobile --> API
    Web --> DB["Cloud Firestore"]
    Mobile --> DB
    API --> DB
    API --> Email["Nodemailer / SendGrid"]
    API --> Logs["Winston Logger"]
```

---

## 📁 Repository Structure

```text
Hunger-Saver/
├── web-app/
│   └── project/
│       ├── hungrysaver-client/     # React 18 + Vite + TypeScript web application
│       │   ├── public/             # Static assets & initiative imagery
│       │   └── src/                # Pages, components, contexts, hooks, services
│       └── hungrysaver-server/     # Node.js + Express backend API
│           └── src/                # Controllers, routes, middleware, services
├── hungrysaver-mobile-app/         # React Native (Expo Router) mobile application
│   ├── app/                        # Role-based route groups (auth, donor, volunteer, community, admin)
│   ├── assets/                     # App icons, splash screen, and logo
│   └── src/                        # Reusable UI components, forms, modals, contexts, theme
└── plan.md                         # Master web-to-mobile parity specification
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `>= 18.0.0`
- **npm** `>= 9.0.0`
- **Firebase** project (Authentication & Cloud Firestore enabled)
- **Expo Go** or Android Emulator / physical device (for mobile development)

### 1. Clone the Repository
```bash
git clone https://github.com/goutham-11-16/Hunger-Saver.git
cd Hunger-Saver
```

### 2. Run the Web Client
```bash
cd web-app/project/hungrysaver-client
npm install
npm run dev
```
The web application will be available at `http://localhost:5173`.

### 3. Run the Backend Server
```bash
cd web-app/project/hungrysaver-server
npm install
# Configure your .env file with Firebase Admin & email credentials
npm run dev
```

### 4. Run the Mobile App
```bash
cd hungrysaver-mobile-app
npm install
npx expo start
```
Scan the QR code with Expo Go, or run `npm run android` / `npm run ios` to build natively.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Web Frontend** | React 18, TypeScript, Vite, Tailwind CSS, React Router v6, Framer Motion, Recharts, Swiper, Lucide Icons |
| **Mobile App** | React Native 0.86, Expo 57, Expo Router, TypeScript, Expo Location, Expo Image Picker, AsyncStorage, Lucide React Native |
| **Backend API** | Node.js, Express 4, Firebase Admin SDK, Joi, Express Validator, Helmet, CORS, Rate Limiting, Node-Cron, Winston |
| **Cloud & Services** | Firebase Authentication, Cloud Firestore, Nodemailer / SendGrid, Gemini AI (Chatbot assistant) |

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to your branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See [`hungrysaver-mobile-app/LICENSE`](./hungrysaver-mobile-app/LICENSE) for details.

<div align="center">

Made with ❤️ to reduce food waste and strengthen communities.

</div>

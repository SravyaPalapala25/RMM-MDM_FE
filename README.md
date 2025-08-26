# 📖 Guide to Skeleton App

Welcome to the `Skeleton App` project! This guide will help you set up, run, and contribute to this sub-app.

## 🛠 Project Overview

This is a Vite-based remote application that uses **Module Federation** to share components and functions with the main application. The app is built with **React**, **TypeScript**, and **Zustand**, and it integrates **TanStack Query**, **i18next**, and **Firebase**.

## 🚀 Getting Started

### 1️⃣ Prerequisites

Ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **bun** (preferred) or **pnpm/npm/yarn**
- **Git**

### 2️⃣ Installation

Clone the repository and install dependencies:

```sh
git clone <repo_url>
cd fe-vite-remote
bun install  # or pnpm install / npm install / yarn install
```

### 3️⃣ Environment Setup

Update the app configuration in the `src/utils/config/index.ts` file:

```sh
export const APP_REMOTE_NAME = 'adminV2App'

export const MAIN_APP_BASE_NAME = 'admin-app-v2'
export const WORK_LOCATIONS_APP_BASE_NAME = 'work-locations'
...
```

Create a `.env` file in the root directory and configure environment variables:

```sh
VITE_MAIN_APP_URL=http://localhost:8000 # HRMS-Frontend app URL
VITE_BASE_URL=http://localhost:3300
VITE_API_URL=https://stghrms.paxanimi.ai
VITE_APP_PORT=3300
```

Example: Your new app is Timesheet:

`src/utils/config/index.ts`:

```sh
export const APP_REMOTE_NAME = 'timesheetApp'
export const TIMESHEET_BASE_NAME = 'timesheet'
```

`.env`:

```sh
VITE_MAIN_APP_URL=http://localhost:8000
VITE_BASE_URL=http://localhost:3400
VITE_BASE_API=https://stghrms.paxanimi.ai
VITE_APP_PORT=3400
```

### 4️⃣ Running the Development Server

Start the Vite development server:

```sh
bun dev  # or pnpm run dev / npm run dev / yarn dev
```

This will launch the app at `http://localhost:2800/`.

### 5️⃣ Building the Application

To build the project for production:

```sh
bun run build  # or pnpm run build / npm run build / yarn build
```

This generates the `dist/` folder with optimized production files.

### 6️⃣ Code Formatting & Linting

Format and lint your code:

```sh
# Format code
npm run format

# Check formatting
npm run format:check

# Lint code
npm run lint
```

### 7️⃣ Cleaning the Project

If you face issues, try cleaning dependencies and builds:

```sh
bun run clean  # or pnpm run clean / npm run clean / yarn clean
```

---

## 📦 Project Structure

```
skeleton-app/
│── src/                         # Source code
│   ├── apps/                    # Module federation app entries
│   ├── components/              # Reusable UI components
│   │   ├── common/              # Common components
│   │   └── layouts/             # Layout components
│   ├── pages/                   # Application pages
│   ├── router/                  # Routing configuration
│   ├── stores/                  # Zustand state stores
│   ├── utils/                   # Utility functions
│   │   ├── api/                 # API configurations
│   │   ├── config/              # App configuration
│   │   ├── constants/           # App constants
│   │   ├── env/                 # Environment utilities
│   │   ├── functions/           # Helper functions
│   │   ├── hooks/               # Custom React hooks
│   │   └── types/               # TypeScript type definitions
│   │── i18n/                    # Internationalization
│   │   └── locales/             # Language files
│   │── main.tsx                 # Main file
│── public/                      # Static assets
│── .env                         # Environment variables
│── vite.config.ts               # Vite configuration
│── package.json                 # Dependencies and scripts
│── tsconfig.json                # TypeScript configuration
│── ...

```

---

## 🎯 Module Federation Setup

This sub-app is **remotely loaded** into the main application via Module Federation.

- It exposes the `App.tsx` component to be consumed by the main app.
- The remote entry point is generated as `remoteEntry.js`.
- The configuration in `vite.config.ts` sets up shared dependencies.

---

## 🔧 Code Quality & Linting

To ensure consistent coding style, use ESLint:

```sh
bun run lint  # or pnpm run lint / npm run lint / yarn lint
```

---

## 🌍 Internationalization (i18n)

We use **i18next** for translations. The language files are stored in `src/i18n/`.

To use translations in a component:

```ts
import { useTranslation } from 'react-i18next'

const { t } = useTranslation()

console.log(t('welcome_message'))
```

---

## 🔥 Firebase Integration

Firebase is configured in `src/api/config/firebase.ts`.

To upload files:

```sh
import { uploadFirebaseMultiple } from "@/utils/config/firebase";

uploadFirebaseMultiple([
  {
    file: new File(["Hello"], "hello.txt"),
    folderPath: UPLOAD.PATH.HOME_PAGE,
    isGetUrl: true,
  },
]) # array of Files
```

---

## 📚 Zustand for State Management

We use **Zustand** for lightweight state management.

Example store:

```ts
import create from 'zustand'

export const useStore = create((set) => ({
  user: null,
  setUser: (user) => set({ user }),
}))
```

```ts
const user = useStore((state) => state.user)
const setUser = useStore((state) => state.setUser)
```

---

## 🤝 Contributing

1. **Fork & Clone** the repository.
2. **Create a Feature Branch** (`feature/new-feature`).
3. **Commit & Push** changes.
4. **Create a Pull Request** for review.

---

## 📞 Need Help?

- **Google Chat:** lewis.nguyen@terralogic.com

Happy coding! 🚀

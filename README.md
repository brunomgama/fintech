# 💰 Fintech - Personal Finance Manager

A modern, open-source mobile application for personal finance management built with React Native and Expo. Track your expenses, manage multiple accounts, monitor investments, split bills with friends, and achieve your savings goals — all in one beautiful app.

![React Native](https://img.shields.io/badge/React_Native-0.81.5-blue?logo=react)
![Expo](https://img.shields.io/badge/Expo-54-black?logo=expo)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)

## ✨ Features

### 📊 Dashboard & Analytics

-   **Net Worth Overview** — See your total financial picture at a glance
-   **Spending Analytics** — Visual charts showing weekly, monthly, and yearly spending patterns
-   **Category Breakdown** — Understand where your money goes with detailed category analysis

### 💳 Account Management

-   **Multiple Accounts** — Manage checking, savings, and investment accounts
-   **Card Visualization** — Beautiful card UI with customizable themes
-   **Balance Tracking** — Real-time balance updates across all accounts

### 💸 Transaction Tracking

-   **Income & Expenses** — Log all your financial transactions
-   **Smart Categories** — Organize transactions with icons and colors
-   **Search & Filter** — Quickly find transactions by account or keyword
-   **Recent Activity Widget** — Swipeable widget showing latest transactions

### 📈 Stock Portfolio

-   **Portfolio Overview** — Track stocks, ETFs, and other assets
-   **Real-time Values** — Monitor current prices and daily changes
-   **Performance Metrics** — View gains/losses and portfolio allocation

### 👥 Bill Splitting

-   **Group Management** — Create groups for roommates, trips, or events
-   **Expense Sharing** — Split bills equally among group members
-   **Balance Tracking** — See who owes whom at a glance
-   **Expense History** — Full history of shared expenses

### 🎯 Savings Goals

-   **Goal Tracking** — Set and monitor savings targets
-   **Progress Visualization** — Donut charts showing completion percentage
-   **Multiple Goals** — Track vacation funds, emergency savings, and more

## 🛠️ Tech Stack

| Category           | Technology                                                                               |
| ------------------ | ---------------------------------------------------------------------------------------- |
| **Framework**      | [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)                  |
| **Language**       | [TypeScript](https://www.typescriptlang.org/)                                            |
| **Navigation**     | [Expo Router](https://docs.expo.dev/router/introduction/) (file-based routing)           |
| **Styling**        | [NativeWind](https://www.nativewind.dev/) (TailwindCSS for React Native)                 |
| **Backend**        | [Supabase](https://supabase.com/) (Database, Auth, Real-time)                            |
| **Authentication** | Supabase Auth + [Clerk](https://clerk.com/) (Google SSO)                                 |
| **Animations**     | [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)           |
| **Gestures**       | [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/) |
| **Date Handling**  | [Day.js](https://day.js.org/)                                                            |

## 📁 Project Structure

```
fintech/
├── app/                    # Expo Router screens
│   ├── (app)/              # Main authenticated app (tabs)
│   │   ├── index.tsx       # Home/Dashboard
│   │   ├── components.tsx  # Component showcase
│   │   └── account.tsx     # User profile
│   ├── (auth)/             # Authentication screens
│   │   ├── sign-in.tsx
│   │   └── sign-up.tsx
│   ├── accounts/           # Account management
│   ├── transactions/       # Transaction CRUD
│   ├── stocks/             # Portfolio management
│   ├── stats/              # Analytics & charts
│   ├── split/              # Bill splitting
│   └── goals/              # Savings goals
├── api/                    # Supabase API functions
├── components/             # Reusable UI components
├── context/                # React Context (Auth)
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities (Supabase client)
├── types/                  # TypeScript interfaces
├── migrations/             # SQL database migrations
└── assets/                 # Fonts, images, videos
```

## 🚀 Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or higher)
-   [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
-   [Expo CLI](https://docs.expo.dev/get-started/installation/)
-   [Supabase](https://supabase.com/) account (free tier available)
-   iOS Simulator (Mac) or Android Emulator

### Installation

1. **Clone the repository**

    ```bash
    git clone https://github.com/yourusername/fintech.git
    cd fintech
    ```

2. **Install dependencies**

    ```bash
    npm install
    ```

3. **Set up environment variables**

    Create a `.env` file in the root directory:

    ```env
    EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
    EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

4. **Set up the database**

    Run the SQL migrations in your Supabase project (found in `/migrations`):

    - `001_profiles.sql` — User profiles
    - `002_accounts.sql` — Bank accounts
    - `003_categories.sql` — Transaction categories
    - `004_transactions.sql` — Transactions
    - `005_stocks.sql` — Stock portfolio
    - `006_split.sql` — Bill splitting tables

5. **Start the development server**

    ```bash
    npm start
    ```

6. **Run on your device/simulator**
    - Press `i` for iOS Simulator
    - Press `a` for Android Emulator
    - Scan QR code with Expo Go app for physical device

## 📱 Running the App

```bash
# Start Expo development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web (experimental)
npm run web
```

## 🗃️ Database Schema

The app uses Supabase (PostgreSQL) with the following main tables:

-   **profiles** — User profile information
-   **accounts** — Bank/card accounts with balances
-   **categories** — Transaction categories with icons/colors
-   **transactions** — Income and expense records
-   **stocks** — Stock/ETF holdings
-   **groups** — Bill splitting groups
-   **group_members** — Members in each group
-   **split_expenses** — Shared expenses
-   **expense_shares** — Individual shares of expenses

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

-   [Expo](https://expo.dev/)
-   [Supabase](https://supabase.com/)
-   [NativeWind](https://www.nativewind.dev/)
-   [Ionicons](https://ionic.io/ionicons)

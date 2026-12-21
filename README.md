<div align="center">

# 🎆 Holiday Dev Project 🎆

## 🧭 EXPLORE GO

**A New Year–themed travel planner app for Android, built with React Native & Expo.**

![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?style=for-the-badge&logo=expo&logoColor=white)
![Platform](https://img.shields.io/badge/Platform-Android-3DDC84?style=for-the-badge&logo=android&logoColor=white)
![Theme](https://img.shields.io/badge/Theme-New_Year_2027-E63946?style=for-the-badge)

</div>

---

## 📖 About the Project
**Explore Go** is a mobile travelling app with a festive **New Year 2027** theme. Browse popular destinations, plan your trips, and get ready for the new year with a live countdown and a fireworks celebration screen. 🎉

### ✨ Features

- 🏠 **Home** – New Year countdown and featured destinations
- 🧭 **Explore** – Search and browse destinations by category
- 🧳 **My Trips** – Create and manage your trips
- ❤️ **Wishlist** – Save the places you want to visit
- 💰 **Travel Budget** – Track your trip expenses
- 🗺️ **Itinerary** – Plan activities day by day
- ✅ **Packing Checklist** – Never forget the essentials
- 📊 **Stats** and ⚙️ **Settings**
- 🎇 **Celebration Screen** – Animated New Year fireworks and confetti

---

## 🛠️ Tech Stack
| Technology | Purpose |
|---|---|
| ⚛️ **React Native** | Mobile app framework |
| 📱 **Expo (SDK 58)** | Development and build tooling |
| 🧭 **React Navigation** | Bottom tabs and stack navigation |
| 🎞️ **React Native Reanimated** | Smooth animations and effects |
| 👆 **React Native Gesture Handler** | Touch gestures |
| 💾 **AsyncStorage** | Local data storage |
| 🎨 **Expo Linear Gradient** | Gradient backgrounds |
| 🔣 **Expo Vector Icons** | App icons |
| 🟨 **JavaScript (ES6+)** | Programming language |

---

## 🚀 How to Run the Project

### ✅ Requirements

- 🟢 [Node.js](https://nodejs.org/) (LTS version)
- 💻 [VS Code](https://code.visualstudio.com/)
- 📲 **Expo Go** app on your Android phone (download it from the Google Play Store)
- 📶 Your phone and computer must be on the **same Wi-Fi network**

### 📝 Steps

**1️⃣ Clone the repository**

```bash
git clone https://github.com/eritz18/Explore-Go-Holiday-Dev-Project.git
```

**2️⃣ Open the project folder in VS Code**

```bash
cd Explore-Go-Holiday-Dev-Project
code .
```

**3️⃣ Open the VS Code terminal** (`Ctrl + ~`) and install the dependencies

```bash
npm install
```

**4️⃣ Start the app**

```bash
npx expo start
```

**5️⃣ Open it on your phone**

1. Open the **Expo Go** app on your phone.
2. Scan the **QR code** shown in the VS Code terminal.
3. Wait for the app to load. 🎉

> 💡 **Tip:** If the QR code does not connect, try `npx expo start --tunnel`.

> ⚠️ **Note:** This project uses **Expo SDK 58**. Make sure your Expo Go app is updated to a version that supports it.

### 🤖 Run on an Android emulator (optional)

If you have Android Studio set up, run:

```bash
npm run android
```

---

## 📂 Project Structure

```
Explore-Go-Holiday-Dev-Project/
├── App.js              # App entry and navigation
├── app.json            # Expo configuration
├── package.json        # Dependencies and scripts
└── src/
    ├── components/     # Reusable UI and animation components
    ├── constants/      # Theme and colors
    ├── data/           # Destinations and sample data
    ├── hooks/          # Store and countdown hooks
    ├── screens/        # All app screens
    └── utils/          # Helper functions
```
# React Native Dashboard Application

แอปพลิเคชัน Dashboard สำหรับ React Native ที่สร้างด้วย Expo พร้อมฟีเจอร์ Authentication, Blog, Todo และ Expense tracking

## 🎨 Features

### ✨ Design System

- **Dark Theme** - UI สีเข้มที่สวยงาม
- **Glassmorphism Effects** - เอฟเฟกต์กระจกแบบทันสมัย
- **Gradient Components** - ปุ่มและข้อความแบบ gradient
- **NativeWind (Tailwind CSS)** - Styling แบบ utility-first

### 🔐 Authentication

- Login screen พร้อม animated gradient background
- Session persistence ด้วย AsyncStorage
- Demo credentials: `admin` / `admin`

### 📝 Blog Management

- สร้าง, แก้ไข, ลบ blog posts
- ค้นหาและกรองตาม title/content
- Filter: All, Published, Draft
- Tags และ author tracking
- Pull-to-refresh

### ✅ Todo List

- สร้าง, แก้ไข, ลบ tasks
- Priority levels (Low, Medium, High)
- Due date tracking
- Quick add functionality
- Stats cards (Total, Active, Completed)
- Filter: All, Active, Completed
- Toggle completion status

### 💰 Expense Tracking

- สร้าง, แก้ไข, ลบ expenses
- Category management (8 categories)
- Total amount calculation
- Date tracking
- Currency formatting (฿)

## 🛠 Tech Stack

- **Framework**: React Native + Expo
- **Styling**: NativeWind v4 (Tailwind CSS)
- **Navigation**: React Navigation v6 (Drawer + Stack)
- **State Management**: Zustand
- **Storage**: AsyncStorage
- **Icons**: Lucide React Native
- **UI Effects**:
  - expo-blur (Glass effects)
  - expo-linear-gradient (Gradients)
  - @react-native-masked-view/masked-view (Gradient text)

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npx expo start
```

## 🚀 Running the App

### iOS (macOS only)

```bash
npx expo start --ios
```

### Android

```bash
npx expo start --android
```

### Web (requires additional setup)

```bash
# Install web dependencies first
npx expo install react-dom react-native-web

# Then run
npm run web
```

## 📁 Project Structure

```
dashboard-app/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   │   ├── Card.tsx
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── GlassPanel.tsx
│   │   │   └── GradientText.tsx
│   │   ├── layout/          # Layout components
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   └── DashboardLayout.tsx
│   │   ├── blog/            # Blog components
│   │   │   └── BlogCard.tsx
│   │   ├── todo/            # Todo components
│   │   │   ├── TodoItem.tsx
│   │   │   └── PriorityBadge.tsx
│   │   └── expense/         # Expense components
│   ├── screens/             # Screen components
│   │   ├── LoginScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── BlogListScreen.tsx
│   │   ├── BlogFormScreen.tsx
│   │   ├── TodoListScreen.tsx
│   │   ├── TodoFormScreen.tsx
│   │   ├── ExpenseListScreen.tsx
│   │   └── ExpenseFormScreen.tsx
│   ├── navigation/          # Navigation setup
│   │   ├── AppNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   └── MainNavigator.tsx
│   ├── store/               # Zustand stores
│   │   ├── authStore.ts
│   │   ├── blogStore.ts
│   │   ├── todoStore.ts
│   │   └── expenseStore.ts
│   ├── types/               # TypeScript types
│   │   └── index.ts
│   └── theme/               # Theme configuration
│       └── colors.ts
├── App.tsx                  # App entry point
├── tailwind.config.js       # Tailwind configuration
├── babel.config.js          # Babel configuration
└── metro.config.js          # Metro bundler config
```

## 🎯 Key Features Implementation

### State Management (Zustand)

- Lightweight และ easy to use
- Persistent storage ด้วย AsyncStorage
- Type-safe ด้วย TypeScript

### Navigation Structure

- **Drawer Navigation** - Main app navigation
- **Stack Navigation** - Feature-specific screens
- **Auth Flow** - Conditional rendering based on auth state

### Data Persistence

- ข้อมูลทั้งหมดถูกเก็บใน AsyncStorage
- Auto-load เมื่อเปิดแอป
- Sample data initialization

## 🎨 Design System

### Colors

- **Dark Theme**: `#1a1d2d` (background)
- **Primary**: `#6366f1` → `#4f46e5` (gradient)
- **Secondary**: `#ec4899` → `#db2777` (gradient)

### Components

- **Card**: Container พร้อม dark background และ shadow
- **Button**: 4 variants (primary, secondary, outline, danger)
- **Input**: Dark theme พร้อม focus states
- **Badge**: 5 variants (success, warning, danger, info, default)
- **GlassPanel**: Blur effect background
- **GradientText**: Text พร้อม gradient effect

## 📝 Demo Credentials

```
Username: admin
Password: admin
```

## 🔧 Development

### Adding New Features

1. สร้าง screen ใน `src/screens/`
2. สร้าง store ใน `src/store/` (ถ้าจำเป็น)
3. เพิ่ม route ใน `src/navigation/MainNavigator.tsx`
4. สร้าง components ที่จำเป็นใน `src/components/`

### Styling Guidelines

- ใช้ NativeWind classes เท่าที่เป็นไปได้
- ใช้ theme colors จาก `tailwind.config.js`
- ใช้ reusable components จาก `src/components/ui/`

## 📱 Screenshots

(เพิ่ม screenshots เมื่อรันแอปได้แล้ว)

## 🐛 Known Issues

- Web support ต้องติดตั้ง dependencies เพิ่มเติม
- Date picker อาจแสดงผลต่างกันใน iOS และ Android

## 📄 License

MIT

## 👨‍💻 Author

Created based on blueprint.md specifications

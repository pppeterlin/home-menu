# 家庭菜單 PWA

一個基於 Vue 3 + Vite + PWA 的家庭菜單管理應用，支援手機安裝為 App。

## 功能特色

- 🏠 **首頁展示** - 查看所有菜單列表
- 🎲 **隨機選菜** - 一鍵隨機選擇今日菜單
- ➕ **新增菜單** - 自定義添加新菜單（包含食材和料理方法）
- 📱 **PWA 支援** - 可在手機上安裝為 App
- 💾 **本地存儲** - 數據保存在本地，無需後端
- 🎨 **現代 UI** - 使用 Naive UI 提供美觀的用戶界面
- 📱 **響應式設計** - 完美適配手機和桌面

## 技術棧

- **前端框架：** Vue 3.4+
- **構建工具：** Vite 5.0+
- **UI框架：** Naive UI 2.37+
- **路由：** Vue Router 4.2+
- **PWA支援：** vite-plugin-pwa 0.19+
- **開發語言：** TypeScript 5.0+
- **樣式：** CSS + Vue Transition

## 快速開始

### 環境要求
- Node.js 18.0+ 
- npm 9.0+ 或 yarn 1.22+ 或 pnpm 8.0+

### 安裝依賴
```bash
npm install
```

### 本地開發
```bash
npm run dev
```

### 構建生產版本
```bash
npm run build
```

### 預覽生產版本
```bash
npm run preview
```

## 專案結構

```
my-home-menu/
├── index.html                     # App 主 HTML 頁面
├── vite.config.ts                # Vite 設定（支援 PWA）
├── src/
│   ├── App.vue                   # 根元件，配置 Router View
│   ├── main.ts                   # 專案入口，初始化 Vue + Router + PWA
│   ├── views/
│   │   ├── HomeView.vue          # 首頁，展示菜單
│   │   ├── RandomPickerView.vue  # 隨機選菜功能
│   │   └── AddRecipeView.vue     # 新增菜單功能
│   ├── composables/
│   │   └── useMenu.ts            # 菜單數據管理
│   └── types/
│       └── index.ts              # TypeScript 類型定義
├── public/
│   └── icons/                    # PWA 圖標
└── dist/                         # 構建輸出
```

## 使用說明

### 首頁
- 查看所有已保存的菜單
- 點擊「查看」按鈕查看菜單詳情
- 點擊「刪除」按鈕刪除菜單

### 隨機選菜
- 點擊「開始選菜」按鈕隨機選擇一道菜
- 查看選中的菜單詳情
- 點擊「就選這個」確認選擇

### 新增菜單
- 填寫料理名稱
- 輸入食材（每行一個）
- 輸入料理步驟（每行一個）
- 點擊「保存菜單」完成新增

## PWA 功能

### 安裝為 App
1. 在手機瀏覽器中訪問應用
2. 點擊瀏覽器的「添加到主屏幕」選項
3. 應用將安裝到手機主屏幕

### 離線使用
- 應用支援離線訪問
- 菜單數據保存在本地存儲中

## 部署

### Vercel 部署
1. 將代碼推送到 GitHub
2. 在 Vercel 中導入專案
3. 配置構建命令：`npm run build`
4. 配置輸出目錄：`dist`
5. 部署完成後，Vercel 會自動提供 HTTPS

### 自定義域名（可選）
- 在 Vercel 中配置自定義域名
- 更新 manifest.json 中的相關 URL

## 開發指南

詳細的開發指南請參考 [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md)

## 貢獻

歡迎提交 Issue 和 Pull Request！

## 授權

MIT License

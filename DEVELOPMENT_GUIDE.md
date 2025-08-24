# 家庭菜單 PWA 開發指南

## 專案概述
這是一個基於 Vue 3 + Vite + PWA 的家庭菜單管理應用，支援手機安裝為 App。

## 技術棧
- **前端框架：** Vue 3.4+
- **構建工具：** Vite 5.0+
- **UI框架：** Naive UI 2.37+
- **路由：** Vue Router 4.2+
- **PWA支援：** vite-plugin-pwa 0.19+
- **開發語言：** TypeScript 5.0+
- **樣式：** CSS + Vue Transition

## 環境要求
- Node.js 18.0+ 
- npm 9.0+ 或 yarn 1.22+ 或 pnpm 8.0+

## 安裝步驟

### 1. 創建專案
```bash
# 使用 Vite 創建 Vue 專案
npm create vue@latest my-home-menu

# 選擇以下選項：
# ✓ Add TypeScript? Yes
# ✓ Add JSX Support? No  
# ✓ Add Vue Router? Yes
# ✓ Add Pinia? No
# ✓ Add Vitest? No
# ✓ Add End-to-End Testing? No
# ✓ Add ESLint? Yes
# ✓ Add Prettier? Yes

cd my-home-menu
```

### 2. 安裝核心依賴
```bash
# 安裝基礎依賴
npm install

# 安裝 Naive UI
npm install naive-ui

# 安裝 PWA 插件
npm install -D vite-plugin-pwa

# 安裝圖標庫（可選）
npm install @vicons/ionicons5
```

### 3. 開發依賴詳情

#### 核心依賴
```json
{
  "vue": "^3.4.0",
  "vue-router": "^4.2.0",
  "naive-ui": "^2.37.0",
  "@vicons/ionicons5": "^0.12.0"
}
```

#### 開發依賴
```json
{
  "vite": "^5.0.0",
  "vite-plugin-pwa": "^0.19.0",
  "@vitejs/plugin-vue": "^5.0.0",
  "typescript": "^5.0.0",
  "@types/node": "^20.0.0",
  "eslint": "^8.0.0",
  "prettier": "^3.0.0"
}
```

## 開發命令

### 本地開發
```bash
# 啟動開發服務器
npm run dev

# 構建生產版本
npm run build

# 預覽生產版本
npm run preview

# 代碼檢查
npm run lint

# 代碼格式化
npm run format
```

### PWA 測試
```bash
# 構建並測試 PWA 功能
npm run build
npm run preview

# 在瀏覽器中測試：
# 1. 打開開發者工具
# 2. 切換到 Application 標籤
# 3. 檢查 Service Workers 和 Manifest
# 4. 測試離線功能
```

## 專案結構
```
my-home-menu/
├── index.html                     # App 主 HTML 頁面
├── vite.config.ts                # Vite 設定（支援 PWA）
├── manifest.json                 # PWA 設定
├── tsconfig.json                 # TypeScript 設定
├── package.json                  # 專案依賴
├── src/
│   ├── App.vue                   # 根元件
│   ├── main.ts                   # 專案入口
│   ├── router/
│   │   └── index.ts              # Vue Router 設定
│   ├── views/
│   │   ├── Home.vue              # 首頁
│   │   ├── RandomPicker.vue      # 隨機選菜
│   │   └── AddRecipe.vue         # 新增菜單
│   ├── components/               # 共用組件
│   ├── composables/              # 組合式函數
│   ├── types/                    # TypeScript 類型定義
│   └── assets/                   # 靜態資源
├── public/
│   └── icons/                    # PWA 圖標
└── dist/                         # 構建輸出
```

## 開發流程

### 1. 初始化專案
- 創建 Vue 3 + TypeScript 專案
- 安裝 Naive UI 和 PWA 插件
- 配置 vite.config.ts

### 2. 實現核心功能
- 創建三個主要頁面組件
- 實現 localStorage 數據管理
- 添加 Vue Transition 動畫

### 3. PWA 配置
- 生成 manifest.json
- 配置 service worker
- 添加 PWA 圖標

### 4. 測試與部署
- 本地測試 PWA 功能
- 部署到 Vercel
- 測試手機安裝體驗

## 注意事項

### PWA 開發
- 確保 HTTPS 環境（Vercel 自動提供）
- 測試離線功能
- 驗證安裝提示

### 中國境內訪問
- Vercel 在中國訪問速度較快
- 可考慮使用 CDN 加速
- 確保圖標和資源能正常加載

### 數據存儲
- localStorage 有容量限制（通常 5-10MB）
- 定期清理舊數據
- 考慮數據備份功能

## 部署指南

### Vercel 部署
1. 將代碼推送到 GitHub
2. 在 Vercel 中導入專案
3. 配置構建命令：`npm run build`
4. 配置輸出目錄：`dist`
5. 部署完成後，Vercel 會自動提供 HTTPS

### 自定義域名（可選）
- 在 Vercel 中配置自定義域名
- 更新 manifest.json 中的相關 URL

## 開發工具推薦

### VS Code 插件
- Vue Language Features (Volar)
- TypeScript Vue Plugin (Volar)
- ESLint
- Prettier
- Auto Rename Tag

### 瀏覽器插件
- Vue.js devtools
- Lighthouse (PWA 測試)

## 故障排除

### 常見問題
1. **PWA 不工作：** 檢查 HTTPS 和 manifest.json
2. **Naive UI 樣式問題：** 確保正確導入樣式
3. **TypeScript 錯誤：** 檢查類型定義和 tsconfig.json
4. **構建失敗：** 檢查依賴版本兼容性

### 調試技巧
- 使用瀏覽器開發者工具檢查 PWA 狀態
- 查看 Console 錯誤信息
- 使用 Vue devtools 調試組件 
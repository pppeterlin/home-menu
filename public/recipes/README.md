# 食譜預覽圖片目錄

此目錄用於存放食譜的預覽圖片檔案。

## 檔案格式
- 支援格式：PNG、JPG、JPEG、SVG
- 建議格式：PNG（透明背景）

## 檔案命名規則
建議使用以下命名方式：
- 使用食譜 ID：`recipe-1.png`、`recipe-2.png`
- 使用食譜名稱：`tomato-eggs.png`、`mapo-tofu.png`
- 使用英文名稱：`tomato-scrambled-eggs.png`

## 存取方式
在程式碼中可透過以下路徑存取：
```javascript
// 範例
const imageUrl = '/recipes/recipe-1.png'
```

## 注意事項
- 圖片檔案大小建議控制在 500KB 以內
- 建議圖片尺寸為正方形（如 300x300 像素）
- 檔案名稱避免使用中文和特殊字元 
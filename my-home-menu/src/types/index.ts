// 菜單項目類型定義
export interface Recipe {
  id: string
  name: string
  ingredients: string[]
  method: string[]
  createdAt: Date
  updatedAt: Date
}

// 菜單數據存儲類型
export interface MenuData {
  recipes: Recipe[]
  lastUpdated: Date
}

// 新增菜單表單類型
export interface AddRecipeForm {
  name: string
  ingredients: string
  method: string
}

// 隨機選菜結果類型
export interface RandomResult {
  recipe: Recipe
  animation: boolean
}

// 表單實例類型
export interface FormInst {
  validate: (callback?: (errors?: any[]) => void) => Promise<void>
  restoreValidation: () => void
  scrollTo: (path?: string) => void
} 
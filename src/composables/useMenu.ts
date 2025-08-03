import { ref, computed } from 'vue'
import type { Recipe, MenuData, AddRecipeForm } from '@/types'

const STORAGE_KEY = 'home-menu-data'

// 默認菜單數據
const defaultRecipes: Recipe[] = [
  {
    id: '1',
    name: '番茄炒蛋',
    ingredients: ['番茄', '雞蛋', '蔥', '鹽', '油'],
    method: ['番茄切塊', '雞蛋打散', '熱油鍋', '炒蛋', '加入番茄', '調味'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: '麻婆豆腐',
    ingredients: ['豆腐', '豬絞肉', '豆瓣醬', '花椒', '蔥薑蒜'],
    method: ['豆腐切塊', '炒香肉末', '加入豆瓣醬', '放入豆腐', '調味'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '3',
    name: '清炒小白菜',
    ingredients: ['小白菜', '蒜', '鹽', '油'],
    method: ['小白菜洗淨', '蒜切碎', '熱油鍋', '爆香蒜末', '炒菜', '調味'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
]

// 從 localStorage 讀取數據
const loadFromStorage = (): MenuData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const data: MenuData = JSON.parse(stored)
      // 將字符串日期轉換回 Date 對象
      data.recipes = data.recipes.map(recipe => ({
        ...recipe,
        createdAt: new Date(recipe.createdAt),
        updatedAt: new Date(recipe.updatedAt)
      }))
      data.lastUpdated = new Date(data.lastUpdated)
      return data
    }
  } catch (error) {
    console.error('讀取菜單數據失敗:', error)
  }
  
  // 返回默認數據
  return {
    recipes: defaultRecipes,
    lastUpdated: new Date()
  }
}

// 保存到 localStorage
const saveToStorage = (data: MenuData) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (error) {
    console.error('保存菜單數據失敗:', error)
  }
}

// 響應式數據
const menuData = ref<MenuData>(loadFromStorage())

// 計算屬性
export const recipes = computed(() => menuData.value.recipes)
export const lastUpdated = computed(() => menuData.value.lastUpdated)
export const recipeCount = computed(() => recipes.value.length)

// 導出 useMenu 組合式函數
export const useMenu = () => {
  return {
    recipes,
    lastUpdated,
    recipeCount,
    addRecipe,
    deleteRecipe,
    updateRecipe,
    getRandomRecipe,
    resetToDefault,
    clearAllData
  }
}

// 添加新菜單
export const addRecipe = (form: AddRecipeForm) => {
  const newRecipe: Recipe = {
    id: Date.now().toString(),
    name: form.name.trim(),
    ingredients: form.ingredients.split('\n').filter(item => item.trim()),
    method: form.method.split('\n').filter(step => step.trim()),
    createdAt: new Date(),
    updatedAt: new Date()
  }
  
  menuData.value.recipes.push(newRecipe)
  menuData.value.lastUpdated = new Date()
  saveToStorage(menuData.value)
  
  return newRecipe
}

// 刪除菜單
export const deleteRecipe = (id: string) => {
  const index = menuData.value.recipes.findIndex(recipe => recipe.id === id)
  if (index > -1) {
    menuData.value.recipes.splice(index, 1)
    menuData.value.lastUpdated = new Date()
    saveToStorage(menuData.value)
    return true
  }
  return false
}

// 更新菜單
export const updateRecipe = (id: string, form: AddRecipeForm) => {
  const recipe = menuData.value.recipes.find(r => r.id === id)
  if (recipe) {
    recipe.name = form.name.trim()
    recipe.ingredients = form.ingredients.split('\n').filter(item => item.trim())
    recipe.method = form.method.split('\n').filter(step => step.trim())
    recipe.updatedAt = new Date()
    menuData.value.lastUpdated = new Date()
    saveToStorage(menuData.value)
    return true
  }
  return false
}

// 隨機選擇菜單
export const getRandomRecipe = (): Recipe | null => {
  if (recipes.value.length === 0) return null
  const randomIndex = Math.floor(Math.random() * recipes.value.length)
  return recipes.value[randomIndex]
}

// 重置為默認數據
export const resetToDefault = () => {
  menuData.value = {
    recipes: defaultRecipes,
    lastUpdated: new Date()
  }
  saveToStorage(menuData.value)
}

// 清空所有數據
export const clearAllData = () => {
  menuData.value = {
    recipes: [],
    lastUpdated: new Date()
  }
  saveToStorage(menuData.value)
} 
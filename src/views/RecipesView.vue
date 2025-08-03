<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  NCard, NList, NListItem, NThing, NTag, NButton, NIcon, NSpace, 
  NEmpty, NAvatar, NModal, NDivider, NCheckbox 
} from 'naive-ui'
import { 
  RefreshOutline, RestaurantOutline, CheckmarkCircleOutline 
} from '@vicons/ionicons5'
import { useMenu } from '@/composables/useMenu'
import type { Recipe } from '@/types'

const router = useRouter()
const { recipes, recipeCount, deleteRecipe: deleteRecipeAction } = useMenu()

const refreshing = ref(false)
const showRecipeModal = ref(false)
const selectedRecipe = ref<Recipe | null>(null)
const isEditMode = ref(false)
const selectedRecipeIds = ref<string[]>([])

const refreshData = () => {
  refreshing.value = true
  setTimeout(() => {
    refreshing.value = false
  }, 1000)
}

const toggleEditMode = () => {
  isEditMode.value = !isEditMode.value
  if (!isEditMode.value) {
    selectedRecipeIds.value = []
  }
}

const handleRecipeClick = (recipe: Recipe) => {
  if (isEditMode.value) {
    // 編輯模式：切換選中狀態
    const index = selectedRecipeIds.value.indexOf(recipe.id)
    if (index > -1) {
      selectedRecipeIds.value.splice(index, 1)
    } else {
      selectedRecipeIds.value.push(recipe.id)
    }
  } else {
    // 正常模式：開啟詳情 modal
    selectedRecipe.value = recipe
    showRecipeModal.value = true
  }
}

const toggleRecipeSelection = (recipeId: string) => {
  const index = selectedRecipeIds.value.indexOf(recipeId)
  if (index > -1) {
    selectedRecipeIds.value.splice(index, 1)
  } else {
    selectedRecipeIds.value.push(recipeId)
  }
}

const batchDelete = () => {
  if (selectedRecipeIds.value.length === 0) return
  
  selectedRecipeIds.value.forEach(id => {
    deleteRecipeAction(id)
  })
  
  selectedRecipeIds.value = []
  isEditMode.value = false
}

const deleteRecipe = async (id: string) => {
  const success = deleteRecipeAction(id)
  if (success) {
    // 可以添加成功提示
  }
}

const formatDate = (date?: Date) => {
  if (!date) return ''
  return new Intl.DateTimeFormat('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date)
}

// 計算屬性
const hasSelectedRecipes = computed(() => selectedRecipeIds.value.length > 0)
const selectedCount = computed(() => selectedRecipeIds.value.length)
</script>

<template>
  <div class="recipes">
    <n-card title="我的菜單" class="menu-card">
      <template #header-extra>
        <n-space>
          <n-tag type="info" size="small">
            共 {{ recipeCount }} 道菜
          </n-tag>
          
          <!-- 編輯模式下的操作按鈕 -->
          <template v-if="isEditMode">
            <n-tag v-if="hasSelectedRecipes" type="warning" size="small">
              已選擇 {{ selectedCount }} 道菜
            </n-tag>
            <n-button 
              v-if="hasSelectedRecipes"
              size="small" 
              type="error"
              @click="batchDelete"
            >
              批量刪除
            </n-button>
            <n-button 
              size="small" 
              @click="toggleEditMode"
            >
              取消編輯
            </n-button>
          </template>
          
          <!-- 正常模式下的按鈕 -->
          <template v-else>
            <n-button 
              size="small" 
              @click="toggleEditMode"
            >
              編輯
            </n-button>
            <n-button 
              size="small" 
              @click="refreshData"
              :loading="refreshing"
            >
              <template #icon>
                <n-icon><RefreshOutline /></n-icon>
              </template>
              刷新
            </n-button>
          </template>
        </n-space>
      </template>
      
      <div v-if="recipes.length === 0" class="empty-state">
        <n-empty description="還沒有菜單，快去新增吧！">
          <template #icon>
            <n-icon size="64" color="#ccc">
              <RestaurantOutline />
            </n-icon>
          </template>
          <n-button type="primary" @click="$router.push('/add')">
            新增菜單
          </n-button>
        </n-empty>
      </div>
      
      <n-list v-else>
        <div class="recipes-grid">
          <div 
            v-for="recipe in recipes" 
            :key="recipe.id"
            class="recipe-card"
            :class="{ 'edit-mode': isEditMode, 'selected': selectedRecipeIds.includes(recipe.id) }"
            @click="handleRecipeClick(recipe)"
          >
            <div class="recipe-image-container">
              <n-checkbox 
                v-if="isEditMode"
                :checked="selectedRecipeIds.includes(recipe.id)"
                @click.stop="toggleRecipeSelection(recipe.id)"
                class="recipe-checkbox"
              />
              <n-avatar 
                :src="`/recipes/${recipe.name}.png`"
                :fallback-src="`https://api.dicebear.com/7.x/initials/svg?seed=${recipe.name}`"
                size="120"
                class="recipe-avatar"
              />
            </div>
            
            <div class="recipe-content">
              <h3 class="recipe-name">{{ recipe.name }}</h3>
              <n-space size="small" class="recipe-tags">
                <n-tag size="small" type="success">{{ recipe.ingredients.length }} 種食材</n-tag>
                <n-tag size="small" type="warning">{{ recipe.method.length }} 個步驟</n-tag>
              </n-space>
              <div class="ingredients-preview">
                <span class="label">食材：</span>
                <span class="ingredients">{{ recipe.ingredients.slice(0, 3).join('、') }}{{ recipe.ingredients.length > 3 ? '...' : '' }}</span>
              </div>
            </div>
          </div>
        </div>
      </n-list>
    </n-card>
    
    <!-- 菜單詳情對話框 -->
    <n-modal v-model:show="showRecipeModal" preset="card" style="width: 600px">
      <template #header>
        <div class="modal-header">
          <h3>{{ selectedRecipe?.name }}</h3>
          <n-tag type="info" size="small">
            更新於 {{ formatDate(selectedRecipe?.updatedAt) }}
          </n-tag>
        </div>
      </template>
      
      <div v-if="selectedRecipe" class="recipe-detail">
        <n-divider title-placement="left">食材</n-divider>
        <n-list>
          <n-list-item v-for="(ingredient, index) in selectedRecipe.ingredients" :key="index">
            <template #prefix>
              <n-icon color="#18a058">
                <CheckmarkCircleOutline />
              </n-icon>
            </template>
            {{ ingredient }}
          </n-list-item>
        </n-list>
        
        <n-divider title-placement="left">料理步驟</n-divider>
        <n-list>
          <n-list-item v-for="(step, index) in selectedRecipe.method" :key="index">
            <template #prefix>
              <n-tag type="primary" size="small">{{ index + 1 }}</n-tag>
            </template>
            {{ step }}
          </n-list-item>
        </n-list>
      </div>
    </n-modal>
  </div>
</template>

<style scoped>
.recipes {
  max-width: 800px;
  margin: 0 auto;
  padding-top: 1rem; /* 為頂部標題留出空間 */
  padding-bottom: 80px; /* 為底部導航留出空間 */
}

.menu-card {
  margin-bottom: 2rem;
}

.recipe-item {
  transition: all 0.3s ease;
  cursor: pointer;
}

.recipe-item:hover {
  background-color: #f8f9fa;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.recipe-item.edit-mode {
  cursor: default;
}

.recipe-item.edit-mode:hover {
  transform: none;
  box-shadow: none;
}

.recipe-item.selected {
  background-color: #e6f7ff;
  border-left: 3px solid #1890ff;
}

.recipe-prefix {
  display: flex;
  align-items: center;
  gap: 8px;
}

.recipes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  padding: 1rem 0;
}

.recipe-card {
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  cursor: pointer;
  border: 2px solid transparent;
  position: relative;
}

.recipe-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.recipe-card.edit-mode {
  cursor: default;
}

.recipe-card.edit-mode:hover {
  transform: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.recipe-card.selected {
  border-color: #1890ff;
  background-color: #f0f8ff;
}

.recipe-image-container {
  position: relative;
  display: flex;
  justify-content: center;
  margin-bottom: 1rem;
}

.recipe-checkbox {
  position: absolute;
  top: -8px;
  left: -8px;
  z-index: 10;
  background: white;
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.recipe-avatar {
  border: 3px solid #f0f0f0;
  transition: all 0.3s ease;
}

.recipe-card:hover .recipe-avatar {
  border-color: #1890ff;
  transform: scale(1.05);
}

.recipe-content {
  text-align: center;
}

.recipe-name {
  margin: 0 0 0.75rem 0;
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
}

.recipe-tags {
  justify-content: center;
  margin-bottom: 0.75rem;
}

.ingredients-preview {
  font-size: 0.9rem;
  color: #666;
  line-height: 1.4;
}

.ingredients-preview .label {
  font-weight: 500;
  color: #333;
}

.empty-state {
  padding: 3rem 0;
  text-align: center;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  margin: 0;
  color: #333;
}

.recipe-detail {
  max-height: 60vh;
  overflow-y: auto;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .recipes {
    padding: 0 1rem 80px 1rem;
  }
  
  .recipes-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .recipe-card {
    padding: 1rem;
  }
  
  .recipe-avatar {
    width: 100px !important;
    height: 100px !important;
  }
  
  .recipe-name {
    font-size: 1.1rem;
  }
}
</style> 
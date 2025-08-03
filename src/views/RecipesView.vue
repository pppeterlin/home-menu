<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  NCard, NList, NListItem, NThing, NTag, NButton, NIcon, NSpace, 
  NEmpty, NAvatar, NModal, NDivider 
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

const refreshData = () => {
  refreshing.value = true
  setTimeout(() => {
    refreshing.value = false
  }, 1000)
}

const viewRecipe = (recipe: Recipe) => {
  selectedRecipe.value = recipe
  showRecipeModal.value = true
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


</script>

<template>
  <div class="recipes">
    <n-card title="我的菜單" class="menu-card">
      <template #header-extra>
        <n-space>
          <n-tag type="info" size="small">
            共 {{ recipeCount }} 道菜
          </n-tag>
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
        <n-list-item 
          v-for="recipe in recipes" 
          :key="recipe.id"
          class="recipe-item"
        >
          <template #prefix>
            <n-avatar 
              :src="`/recipes/${recipe.name}.png`"
              :fallback-src="`https://api.dicebear.com/7.x/initials/svg?seed=${recipe.name}`"
              size="medium"
            />
          </template>
          
          <n-thing :title="recipe.name" :description="`${recipe.ingredients.length} 種食材`">
            <template #description>
              <n-space vertical size="small">
                <div>
                  <n-tag size="small" type="success">{{ recipe.ingredients.length }} 種食材</n-tag>
                  <n-tag size="small" type="warning">{{ recipe.method.length }} 個步驟</n-tag>
                </div>
                <div class="ingredients-preview">
                  <span class="label">食材：</span>
                  <span class="ingredients">{{ recipe.ingredients.slice(0, 3).join('、') }}{{ recipe.ingredients.length > 3 ? '...' : '' }}</span>
                </div>
              </n-space>
            </template>
          </n-thing>
          
          <template #suffix>
            <n-space>
              <n-button 
                size="small" 
                @click="viewRecipe(recipe)"
                type="primary"
              >
                查看
              </n-button>
              <n-button 
                size="small" 
                @click="deleteRecipe(recipe.id)"
                type="error"
              >
                刪除
              </n-button>
            </n-space>
          </template>
        </n-list-item>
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
}

.recipe-item:hover {
  background-color: #f8f9fa;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.ingredients-preview {
  font-size: 0.9rem;
  color: #666;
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
  
  .recipe-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
}
</style> 
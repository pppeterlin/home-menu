<template>
  <div class="random-picker">
    <div class="hero-section">
      <h1 class="hero-title">今天想吃什麼？</h1>
      <p class="hero-subtitle">讓隨機選菜為您決定今天的料理</p>
    </div>
    
    <n-card class="picker-card">
      <template #header-extra>
        <n-tag type="info" size="small">
          共 {{ recipeCount }} 道菜可選
        </n-tag>
      </template>
      
      <div class="picker-content">
        <div v-if="!selectedRecipe" class="empty-state">
          <div class="prompt-container">
            <n-icon size="80" color="#FFB6C1" class="prompt-icon">
              <ShuffleOutline />
            </n-icon>
            <h2 class="prompt-text">點擊下方按鈕開始隨機選菜</h2>
          </div>
        </div>
        
        <div v-else class="result-container">
          <transition name="bounce" mode="out-in">
            <div 
              :key="selectedRecipe.id" 
              class="recipe-result"
              :class="{ 'is-animating': isAnimating }"
            >
              <div class="recipe-header">
                <n-avatar 
                  :src="`/recipes/${selectedRecipe.name}.png`"
                  :fallback-src="`https://api.dicebear.com/7.x/initials/svg?seed=${selectedRecipe.name}`"
                  size="large"
                  class="recipe-avatar"
                />
                <div class="recipe-info">
                  <h2 class="recipe-name">{{ selectedRecipe.name }}</h2>
                  <n-space>
                    <n-tag type="success">{{ selectedRecipe.ingredients.length }} 種食材</n-tag>
                    <n-tag type="warning">{{ selectedRecipe.method.length }} 個步驟</n-tag>
                  </n-space>
                </div>
              </div>
              
              <n-divider />
              
              <div class="recipe-details">
                <div class="section">
                  <h3>食材</h3>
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
                </div>
                
                <div class="section">
                  <h3>料理步驟</h3>
                  <n-list>
                    <n-list-item v-for="(step, index) in selectedRecipe.method" :key="index">
                      <template #prefix>
                        <n-tag type="primary" size="small">{{ index + 1 }}</n-tag>
                      </template>
                      {{ step }}
                    </n-list-item>
                  </n-list>
                </div>
              </div>
            </div>
          </transition>
        </div>
      </div>
      
      <template #footer>
        <div class="picker-actions">
          <n-space justify="center" size="large">
            <n-button 
              type="primary" 
              size="large"
              @click="pickRandom"
              :loading="isPicking"
              :disabled="recipeCount === 0"
              class="main-button"
            >
              <template #icon>
                <n-icon><ShuffleOutline /></n-icon>
              </template>
              {{ selectedRecipe ? '重新選擇' : '開始選菜' }}
            </n-button>
            
            <n-button 
              v-if="selectedRecipe"
              type="success" 
              size="large"
              @click="confirmChoice"
            >
              <template #icon>
                <n-icon><CheckmarkOutline /></n-icon>
              </template>
              就選這個
            </n-button>
          </n-space>
        </div>
      </template>
    </n-card>
    
    <!-- 確認對話框 -->
    <n-modal v-model:show="showConfirmModal" preset="card" style="width: 400px">
      <template #header>
        <h3>確認選擇</h3>
      </template>
      
      <p>您確定要選擇「{{ selectedRecipe?.name }}」嗎？</p>
      
      <template #footer>
        <n-space justify="end">
          <n-button @click="showConfirmModal = false">取消</n-button>
          <n-button type="success" @click="handleConfirm">確定</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, onActivated } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { 
  NCard, NList, NListItem, NTag, NButton, NIcon, NSpace, 
  NEmpty, NAvatar, NDivider, NModal 
} from 'naive-ui'
import { 
  ShuffleOutline, CheckmarkCircleOutline, CheckmarkOutline 
} from '@vicons/ionicons5'
import { useMenu } from '@/composables/useMenu'
import type { Recipe } from '@/types'

const router = useRouter()
const route = useRoute()
const { recipes, getRandomRecipe, recipeCount } = useMenu()

const selectedRecipe = ref<Recipe | null>(null)

// 組件掛載時重置狀態
onMounted(() => {
  selectedRecipe.value = null
})

// 提供重置方法給父組件調用
const resetRandomPicker = () => {
  selectedRecipe.value = null
}

// 將重置方法暴露給父組件
defineExpose({
  resetRandomPicker
})
const isPicking = ref(false)
const isAnimating = ref(false)
const showConfirmModal = ref(false)

const pickRandom = async () => {
  if (recipes.value.length === 0) return
  
  isPicking.value = true
  isAnimating.value = true
  
  // 模擬選擇動畫
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  const randomRecipe = getRandomRecipe()
  if (randomRecipe) {
    selectedRecipe.value = randomRecipe
  }
  
  isPicking.value = false
  
  // 動畫效果持續時間
  setTimeout(() => {
    isAnimating.value = false
  }, 500)
}

const confirmChoice = () => {
  showConfirmModal.value = true
}

const handleConfirm = () => {
  showConfirmModal.value = false
  // 這裡可以添加選擇確認的邏輯，比如記錄到歷史記錄
  selectedRecipe.value = null
}


</script>

<style scoped>
.random-picker {
  max-width: 800px;
  margin: 0 auto;
  padding-top: 1rem; /* 為頂部標題留出空間 */
  padding-bottom: 80px; /* 為底部導航留出空間 */
}

.hero-section {
  text-align: center;
  padding: 3rem 0 2rem 0;
  background: linear-gradient(135deg, #FFE4E1 0%, #FFB6C1 100%);
  border-radius: 20px;
  margin-bottom: 2rem;
}

.hero-title {
  font-size: 2.5rem;
  color: #333;
  margin: 0 0 0.5rem 0;
  font-weight: 600;
}

.hero-subtitle {
  font-size: 1.1rem;
  color: #666;
  margin: 0;
}

.picker-card {
  margin-bottom: 2rem;
}

.picker-content {
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.empty-state {
  text-align: center;
  padding: 2rem;
}

.prompt-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.prompt-icon {
  animation: float 3s ease-in-out infinite;
}

.prompt-text {
  font-size: 1.2rem;
  color: #666;
  margin: 0;
}

.result-container {
  width: 100%;
}

.recipe-result {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.recipe-result.is-animating {
  transform: scale(1.05);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
}

.recipe-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1rem;
}

.recipe-avatar {
  flex-shrink: 0;
}

.recipe-info {
  flex: 1;
}

.recipe-name {
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
  color: #333;
}

.recipe-details {
  display: grid;
  gap: 2rem;
}

.section h3 {
  margin: 0 0 1rem 0;
  color: #333;
  font-size: 1.1rem;
}

.picker-actions {
  padding: 1rem 0;
}

.main-button {
  border-radius: 20px !important;
  font-size: 1.1rem;
  padding: 12px 24px;
}

/* 動畫效果 */
.bounce-enter-active {
  animation: bounce-in 0.6s;
}

.bounce-leave-active {
  animation: bounce-in 0.6s reverse;
}

@keyframes bounce-in {
  0% {
    transform: scale(0.3);
    opacity: 0;
  }
  50% {
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

/* 響應式設計 */
@media (max-width: 768px) {
  .random-picker {
    padding: 0 1rem 80px 1rem;
  }
  
  .hero-title {
    font-size: 2rem;
  }
  
  .recipe-header {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }
  
  .recipe-result {
    padding: 1.5rem;
  }
  
  .picker-actions {
    padding: 0.5rem 0;
  }
}
</style> 
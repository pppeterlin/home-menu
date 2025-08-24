<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { NConfigProvider, NLayout, NLayoutContent, NSpace, NButton, NIcon } from 'naive-ui'
import { HomeOutline, ListOutline, AddOutline } from '@vicons/ionicons5'

const route = useRoute()
const router = useRouter()
const currentRoute = computed(() => route.name as string)

// 使用亮色主題
const theme = null

// 引用隨機選菜組件
const randomPickerRef = ref()

// 首頁按鈕點擊處理
const handleHomeClick = () => {
  // 如果當前在首頁，重置隨機選菜狀態
  if (currentRoute.value === 'home' && randomPickerRef.value) {
    randomPickerRef.value.resetRandomPicker()
  }
  // 導航到首頁
  router.push('/')
}
</script>

<template>
  <n-config-provider :theme="theme">
    <n-layout class="app-layout">
      <!-- 頂部固定標題 -->
      <div class="top-header">
        <h1 class="app-title">大阪橋私廚</h1>
      </div>
      
      <n-layout-content class="content">
        <div class="content-wrapper">
          <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in">
              <component 
                :is="Component" 
                ref="randomPickerRef"
              />
            </transition>
          </router-view>
        </div>
      </n-layout-content>
      
      <!-- 底部導航 -->
      <div class="bottom-nav">
        <div class="nav-content">
          <n-space class="nav-buttons">
            <n-button 
              :type="currentRoute === 'recipes' ? 'primary' : 'default'"
              @click="$router.push('/recipes')"
              size="large"
              class="nav-button"
            >
              <template #icon>
                <n-icon><ListOutline /></n-icon>
              </template>
              食譜總覽
            </n-button>
            <n-button 
              :type="currentRoute === 'home' ? 'primary' : 'default'"
              @click="handleHomeClick"
              size="large"
              class="nav-button main-nav-button"
            >
              <template #icon>
                <n-icon><HomeOutline /></n-icon>
              </template>
              首頁
            </n-button>
            <n-button 
              :type="currentRoute === 'add' ? 'primary' : 'default'"
              @click="$router.push('/add')"
              size="large"
              class="nav-button"
            >
              <template #icon>
                <n-icon><AddOutline /></n-icon>
              </template>
              新增食譜
            </n-button>
          </n-space>
        </div>
      </div>
    </n-layout>
  </n-config-provider>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  background: #f5f5f5;
}

/* 頂部固定標題 */
.top-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  background: linear-gradient(135deg, #FFE4E1 0%, #FFB6C1 100%);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.top-header .app-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
}

.content {
  min-height: calc(100vh - 140px); /* 調整為適應頂部和底部 */
  background: #f5f5f5;
  margin-top: 60px; /* 為頂部標題留出空間 */
}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

/* 底部導航 */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: rgba(255, 228, 225, 0.9); /* 半透明背景 */
  backdrop-filter: blur(10px); /* 毛玻璃效果 */
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.nav-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  height: 100%;
  display: flex;
  justify-content: center; /* 改為居中對齊 */
  align-items: center;
}

.nav-buttons {
  display: flex;
  gap: 1rem;
}

.nav-button {
  border-radius: 16px !important;
  transition: all 0.3s ease;
}

.main-nav-button {
  font-size: 1.1rem;
  padding: 12px 20px;
  border-radius: 20px !important;
}

/* 過渡動畫 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .content-wrapper {
    padding: 1rem;
  }
  
  .top-header {
    height: 50px;
  }
  
  .top-header .app-title {
    font-size: 1.25rem;
  }
  
  .content {
    margin-top: 50px;
    min-height: calc(100vh - 130px);
  }
  
  .nav-content {
    padding: 0.5rem 1rem;
  }
  
  .nav-buttons {
    gap: 0.5rem;
  }
  
  .nav-button {
    font-size: 0.9rem;
    padding: 8px 12px;
  }
  
  .main-nav-button {
    font-size: 1rem;
    padding: 10px 16px;
  }
}
</style>

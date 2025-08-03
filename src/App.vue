<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { NConfigProvider, NLayout, NLayoutHeader, NLayoutContent, NSpace, NButton, NIcon } from 'naive-ui'
import { HomeOutline, ShuffleOutline, AddOutline } from '@vicons/ionicons5'

const route = useRoute()
const currentRoute = computed(() => route.name as string)

// 使用亮色主題
const theme = null
</script>

<template>
  <n-config-provider :theme="theme">
    <n-layout>
      <n-layout-header class="header">
        <div class="header-content">
          <h1 class="app-title">家庭菜單</h1>
          <n-space>
            <n-button 
              :type="currentRoute === 'home' ? 'primary' : 'default'"
              @click="$router.push('/')"
              size="large"
            >
              <template #icon>
                <n-icon><HomeOutline /></n-icon>
              </template>
              首頁
            </n-button>
            <n-button 
              :type="currentRoute === 'random' ? 'primary' : 'default'"
              @click="$router.push('/random')"
              size="large"
            >
              <template #icon>
                <n-icon><ShuffleOutline /></n-icon>
              </template>
              隨機選菜
            </n-button>
            <n-button 
              :type="currentRoute === 'add' ? 'primary' : 'default'"
              @click="$router.push('/add')"
              size="large"
            >
              <template #icon>
                <n-icon><AddOutline /></n-icon>
              </template>
              新增菜單
            </n-button>
          </n-space>
        </div>
      </n-layout-header>
      
      <n-layout-content class="content">
        <div class="content-wrapper">
          <router-view v-slot="{ Component }">
            <transition name="fade" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
        </div>
      </n-layout-content>
    </n-layout>
  </n-config-provider>
</template>

<style scoped>
.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.app-title {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: white;
}

.content {
  min-height: calc(100vh - 80px);
  background: #f5f5f5;
}

.content-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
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
  .header-content {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }
  
  .content-wrapper {
    padding: 1rem;
  }
  
  .app-title {
    font-size: 1.25rem;
  }
}
</style>

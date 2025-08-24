import './assets/main.css'

import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import naive from 'naive-ui'

import App from './App.vue'
import RandomPickerView from './views/RandomPickerView.vue'
import RecipesView from './views/RecipesView.vue'
import AddRecipeView from './views/AddRecipeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: RandomPickerView
    },
    {
      path: '/recipes',
      name: 'recipes',
      component: RecipesView
    },
    {
      path: '/add',
      name: 'add',
      component: AddRecipeView
    }
  ]
})

const app = createApp(App)

app.use(router)
app.use(naive)

app.mount('#app')

// PWA 安裝提示
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered: ', registration)
      })
      .catch(registrationError => {
        console.log('SW registration failed: ', registrationError)
      })
  })
}

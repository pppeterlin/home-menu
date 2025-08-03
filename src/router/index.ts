import { createRouter, createWebHistory } from 'vue-router'
import RandomPickerView from '../views/RandomPickerView.vue'
import RecipesView from '../views/RecipesView.vue'
import AddRecipeView from '../views/AddRecipeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: RandomPickerView,
    },
    {
      path: '/recipes',
      name: 'recipes',
      component: RecipesView,
    },
    {
      path: '/add',
      name: 'add',
      component: AddRecipeView,
    },
  ],
})

export default router

<template>
  <div class="add-recipe">
    <n-card title="新增菜單" class="form-card">
      <n-form
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-placement="left"
        label-width="auto"
        require-mark-placement="right-hanging"
        size="large"
      >
        <n-form-item label="料理名稱" path="name">
          <n-input
            v-model:value="formData.name"
            placeholder="請輸入料理名稱"
            clearable
          />
        </n-form-item>
        
        <n-form-item label="食材" path="ingredients">
          <n-input
            v-model:value="formData.ingredients"
            type="textarea"
            placeholder="請輸入食材，每行一個食材&#10;例如：&#10;番茄&#10;雞蛋&#10;蔥&#10;鹽"
            :autosize="{ minRows: 4, maxRows: 8 }"
            clearable
          />
          <template #feedback>
            <span class="form-tip">每行輸入一個食材，系統會自動分割</span>
          </template>
        </n-form-item>
        
        <n-form-item label="料理方法" path="method">
          <n-input
            v-model:value="formData.method"
            type="textarea"
            placeholder="請輸入料理步驟，每行一個步驟&#10;例如：&#10;番茄切塊&#10;雞蛋打散&#10;熱油鍋&#10;炒蛋&#10;加入番茄&#10;調味"
            :autosize="{ minRows: 6, maxRows: 12 }"
            clearable
          />
          <template #feedback>
            <span class="form-tip">每行輸入一個步驟，系統會自動分割</span>
          </template>
        </n-form-item>
        
        <n-form-item>
          <n-space justify="center" size="large">
            <n-button 
              type="primary" 
              size="large"
              @click="handleSubmit"
              :loading="isSubmitting"
            >
              <template #icon>
                <n-icon><SaveOutline /></n-icon>
              </template>
              保存菜單
            </n-button>
            
            <n-button 
              size="large"
              @click="handleReset"
            >
              <template #icon>
                <n-icon><RefreshOutline /></n-icon>
              </template>
              重置表單
            </n-button>
          </n-space>
        </n-form-item>
      </n-form>
    </n-card>
    
    <!-- 預覽卡片 -->
    <n-card v-if="hasPreviewData" title="預覽" class="preview-card">
      <div class="preview-content">
        <div class="preview-header">
          <n-avatar 
            :src="`/recipes/${formData.name}.png`"
            :fallback-src="`https://api.dicebear.com/7.x/initials/svg?seed=${formData.name}`"
            size="medium"
          />
          <div class="preview-info">
            <h3>{{ formData.name || '未命名料理' }}</h3>
            <n-space>
              <n-tag type="success">{{ ingredientsCount }} 種食材</n-tag>
              <n-tag type="warning">{{ methodCount }} 個步驟</n-tag>
            </n-space>
          </div>
        </div>
        
        <n-divider />
        
        <div class="preview-details">
          <div v-if="ingredientsCount > 0" class="section">
            <h4>食材</h4>
            <n-list size="small">
              <n-list-item v-for="(ingredient, index) in previewIngredients" :key="index">
                <template #prefix>
                  <n-icon color="#18a058" size="16">
                    <CheckmarkCircleOutline />
                  </n-icon>
                </template>
                {{ ingredient }}
              </n-list-item>
            </n-list>
          </div>
          
          <div v-if="methodCount > 0" class="section">
            <h4>料理步驟</h4>
            <n-list size="small">
              <n-list-item v-for="(step, index) in previewMethod" :key="index">
                <template #prefix>
                  <n-tag type="primary" size="small">{{ index + 1 }}</n-tag>
                </template>
                {{ step }}
              </n-list-item>
            </n-list>
          </div>
        </div>
      </div>
    </n-card>
    
    <!-- 成功提示 -->
    <n-modal v-model:show="showSuccessModal" preset="card" style="width: 400px">
      <template #header>
        <div class="success-header">
          <n-icon color="#18a058" size="24">
            <CheckmarkCircleOutline />
          </n-icon>
          <h3>新增成功</h3>
        </div>
      </template>
      
      <p>菜單「{{ savedRecipeName }}」已成功新增！</p>
      
      <template #footer>
        <n-space justify="end">
          <n-button @click="showSuccessModal = false">繼續新增</n-button>
          <n-button type="primary" @click="goToHome">查看菜單</n-button>
        </n-space>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { 
  NCard, NForm, NFormItem, NInput, NButton, NIcon, NSpace, 
  NTag, NList, NListItem, NDivider, NModal, NAvatar 
} from 'naive-ui'
import { 
  SaveOutline, RefreshOutline, CheckmarkCircleOutline 
} from '@vicons/ionicons5'
import { useMenu } from '@/composables/useMenu'
import type { FormInst, AddRecipeForm } from '@/types'

const router = useRouter()
const { addRecipe } = useMenu()
const formRef = ref<FormInst | null>(null)

const formData = ref<AddRecipeForm>({
  name: '',
  ingredients: '',
  method: ''
})

const isSubmitting = ref(false)
const showSuccessModal = ref(false)
const savedRecipeName = ref('')

// 表單驗證規則
const rules = {
  name: [
    { required: true, message: '請輸入料理名稱', trigger: 'blur' },
    { min: 1, max: 50, message: '料理名稱長度應在 1-50 個字符之間', trigger: 'blur' }
  ],
  ingredients: [
    { required: true, message: '請輸入食材', trigger: 'blur' }
  ],
  method: [
    { required: true, message: '請輸入料理方法', trigger: 'blur' }
  ]
}

// 預覽數據
const previewIngredients = computed(() => 
  formData.value.ingredients.split('\n').filter(item => item.trim())
)

const previewMethod = computed(() => 
  formData.value.method.split('\n').filter(step => step.trim())
)

const ingredientsCount = computed(() => previewIngredients.value.length)
const methodCount = computed(() => previewMethod.value.length)

const hasPreviewData = computed(() => 
  formData.value.name.trim() || ingredientsCount.value > 0 || methodCount.value > 0
)

// 提交表單
const handleSubmit = async () => {
  try {
    await formRef.value?.validate()
    
    isSubmitting.value = true
    
    // 模擬提交延遲
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const newRecipe = addRecipe(formData.value)
    savedRecipeName.value = newRecipe.name
    
    // 重置表單
    handleReset()
    
    // 顯示成功提示
    showSuccessModal.value = true
    
  } catch (error) {
    console.error('表單驗證失敗:', error)
  } finally {
    isSubmitting.value = false
  }
}

// 重置表單
const handleReset = () => {
  formData.value = {
    name: '',
    ingredients: '',
    method: ''
  }
  formRef.value?.restoreValidation()
}

// 跳轉到首頁
const goToHome = () => {
  showSuccessModal.value = false
  router.push('/')
}


</script>

<style scoped>
.add-recipe {
  max-width: 800px;
  margin: 0 auto;
  padding-top: 1rem; /* 為頂部標題留出空間 */
  padding-bottom: 80px; /* 為底部導航留出空間 */
}

.form-card {
  margin-bottom: 2rem;
}

.form-tip {
  font-size: 0.9rem;
  color: #666;
}

.preview-card {
  margin-bottom: 2rem;
}

.preview-content {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
}

.preview-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.preview-info h3 {
  margin: 0 0 0.5rem 0;
  color: #333;
}

.preview-details {
  display: grid;
  gap: 1.5rem;
}

.section h4 {
  margin: 0 0 0.5rem 0;
  color: #333;
  font-size: 1rem;
}

.success-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.success-header h3 {
  margin: 0;
  color: #333;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .add-recipe {
    padding: 0 1rem 80px 1rem;
  }
  
  .preview-header {
    flex-direction: column;
    text-align: center;
    gap: 0.5rem;
  }
  
  .preview-content {
    padding: 1rem;
  }
}
</style> 
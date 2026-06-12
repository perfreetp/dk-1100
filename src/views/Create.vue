<template>
  <div class="create">
    <header class="header">
      <button class="back-btn" @click="goBack">←</button>
      <div class="header-title">创建人格</div>
      <button class="save-btn" @click="handleSave">保存</button>
    </header>

    <div class="content">
      <div class="form-section">
        <h2>基本信息</h2>
        
        <div class="form-item">
          <label>头像</label>
          <div class="avatar-upload">
            <div class="avatar-preview" :style="{ backgroundImage: `url(${formData.avatar})` }">
              <input type="file" class="avatar-input" accept="image/*" @change="handleAvatarUpload" />
              <span v-if="!formData.avatar" class="upload-hint">点击上传</span>
            </div>
          </div>
        </div>

        <div class="form-item">
          <label>名称 <span class="required">*</span></label>
          <input 
            type="text" 
            v-model="formData.name" 
            placeholder="请输入人格名称"
            class="form-input"
          />
        </div>

        <div class="form-item">
          <label>用途 <span class="required">*</span></label>
          <div class="select-group">
            <span 
              v-for="p in purposes.slice(1)" 
              :key="p"
              :class="['select-tag', { active: formData.purpose === p }]"
              @click="formData.purpose = p"
            >{{ p }}</span>
          </div>
        </div>

        <div class="form-item">
          <label>语气 <span class="required">*</span></label>
          <div class="select-group">
            <span 
              v-for="t in tones.slice(1)" 
              :key="t"
              :class="['select-tag', { active: formData.tone === t }]"
              @click="formData.tone = t"
            >{{ t }}</span>
          </div>
        </div>

        <div class="form-item">
          <label>领域 <span class="required">*</span></label>
          <div class="select-group">
            <span 
              v-for="d in domains.slice(1)" 
              :key="d"
              :class="['select-tag', { active: formData.domain === d }]"
              @click="formData.domain = d"
            >{{ d }}</span>
          </div>
        </div>

        <div class="form-item">
          <label>价格（元/月）<span class="required">*</span></label>
          <input 
            type="number" 
            v-model.number="formData.price" 
            placeholder="请输入价格"
            class="form-input"
          />
        </div>

        <div class="form-item">
          <label>人设说明 <span class="required">*</span></label>
          <textarea 
            v-model="formData.description" 
            placeholder="请详细描述这个人格的背景、性格、专长等..."
            class="form-textarea"
          ></textarea>
        </div>

        <div class="form-item">
          <label>开场白</label>
          <textarea 
            v-model="formData.greeting" 
            placeholder="设定首次见面时的开场白..."
            class="form-textarea"
          ></textarea>
        </div>

        <div class="form-item">
          <label>禁用话题</label>
          <input 
            type="text" 
            v-model="formData.forbiddenTopics" 
            placeholder="用逗号分隔多个话题"
            class="form-input"
          />
        </div>

        <div class="form-item">
          <label>可见范围 <span class="required">*</span></label>
          <div class="select-group">
            <span 
              v-for="scope in visibilityScopes" 
              :key="scope.value"
              :class="['select-tag', { active: formData.visibility === scope.value }]"
              @click="formData.visibility = scope.value"
            >{{ scope.label }}</span>
          </div>
        </div>
      </div>

      <div class="form-section">
        <h2>上架设置</h2>
        
        <div class="form-item">
          <label>上架状态</label>
          <div class="toggle-group">
            <span 
              :class="['toggle-tag', { active: formData.isPublished }]"
              @click="formData.isPublished = true"
            >上架</span>
            <span 
              :class="['toggle-tag', { active: !formData.isPublished }]"
              @click="formData.isPublished = false"
            >草稿</span>
          </div>
        </div>

        <div class="form-item">
          <label>示例对话</label>
          <div class="example-form">
            <div v-for="(example, index) in formData.examples" :key="index" class="example-row">
              <input 
                type="text" 
                v-model="example.user" 
                :placeholder="`用户问题 ${index + 1}`"
                class="example-input"
              />
              <input 
                type="text" 
                v-model="example.ai" 
                :placeholder="`AI回答 ${index + 1}`"
                class="example-input"
              />
              <button v-if="formData.examples.length > 1" class="remove-btn" @click="removeExample(index)">×</button>
            </div>
            <button class="add-btn" @click="addExample">+ 添加示例</button>
          </div>
        </div>
      </div>

      <div class="submit-section">
        <button class="submit-btn" @click="handleSubmit">发布人格</button>
        <button class="draft-btn" @click="handleSaveDraft">保存草稿</button>
      </div>
    </div>

    <footer class="footer">
      <nav class="nav-bar">
        <button class="nav-item" @click="goToPlaza">🏠</button>
        <button class="nav-item active" @click="goToCreate">✏️</button>
        <button class="nav-item" @click="goToProfile">👤</button>
      </nav>
    </footer>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { purposes, tones, domains } from '../data/personalities'

const router = useRouter()

const visibilityScopes = [
  { value: 'public', label: '公开' },
  { value: 'private', label: '私密' },
  { value: 'friends', label: '好友可见' }
]

const formData = reactive({
  avatar: '',
  name: '',
  purpose: '',
  tone: '',
  domain: '',
  price: 0,
  description: '',
  greeting: '',
  forbiddenTopics: '',
  visibility: 'public',
  isPublished: false,
  examples: [
    { user: '', ai: '' },
    { user: '', ai: '' }
  ]
})

const handleAvatarUpload = (event) => {
  const file = event.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (e) => {
      formData.avatar = e.target.result
    }
    reader.readAsDataURL(file)
  }
}

const addExample = () => {
  formData.examples.push({ user: '', ai: '' })
}

const removeExample = (index) => {
  formData.examples.splice(index, 1)
}

const goBack = () => {
  router.back()
}

const handleSave = () => {
  alert('保存成功！')
}

const handleSubmit = () => {
  if (!formData.name || !formData.purpose || !formData.tone || !formData.domain || !formData.price || !formData.description) {
    alert('请填写必填项！')
    return
  }
  alert('发布成功！人格已上架')
  router.push('/')
}

const handleSaveDraft = () => {
  alert('草稿已保存')
}

const goToPlaza = () => {
  router.push('/')
}

const goToCreate = () => {
  router.push('/create')
}

const goToProfile = () => {
  router.push('/profile')
}
</script>

<style scoped>
.create {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 80px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 20px;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn, .save-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: #f5f5f5;
  border-radius: 50%;
  font-size: 18px;
  cursor: pointer;
}

.save-btn {
  font-size: 14px;
  color: #667eea;
}

.header-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.content {
  padding: 20px;
}

.form-section {
  background: white;
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 20px;
}

.form-section h2 {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin: 0 0 20px 0;
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.form-item {
  margin-bottom: 20px;
}

.form-item label {
  display: block;
  font-weight: bold;
  color: #333;
  margin-bottom: 10px;
}

.required {
  color: #ff5252;
}

.form-input, .form-textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 14px;
  box-sizing: border-box;
  transition: border-color 0.3s;
}

.form-input:focus, .form-textarea:focus {
  outline: none;
  border-color: #667eea;
}

.form-textarea {
  min-height: 100px;
  resize: vertical;
}

.avatar-upload {
  margin-top: 10px;
}

.avatar-preview {
  width: 150px;
  height: 150px;
  border-radius: 15px;
  background: #f5f5f5;
  background-size: cover;
  background-position: center;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.avatar-input {
  position: absolute;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.upload-hint {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: #999;
  font-size: 14px;
}

.select-group, .toggle-group {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.select-tag, .toggle-tag {
  padding: 10px 20px;
  background: #f5f5f5;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.select-tag:hover, .toggle-tag:hover {
  background: #e0e0e0;
}

.select-tag.active, .toggle-tag.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.example-form {
  margin-top: 10px;
}

.example-row {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.example-input {
  flex: 1;
  padding: 10px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 13px;
}

.remove-btn {
  width: 36px;
  height: 36px;
  border: none;
  background: #ff5252;
  color: white;
  border-radius: 8px;
  font-size: 20px;
  cursor: pointer;
}

.add-btn {
  padding: 10px 20px;
  border: 2px dashed #ddd;
  border-radius: 8px;
  background: white;
  color: #999;
  cursor: pointer;
  font-size: 14px;
}

.add-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.submit-section {
  display: flex;
  gap: 15px;
}

.submit-btn {
  flex: 2;
  padding: 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
}

.draft-btn {
  flex: 1;
  padding: 15px;
  background: white;
  color: #666;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
}

.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
}

.nav-bar {
  display: flex;
  justify-content: space-around;
  padding: 15px 0;
}

.nav-item {
  width: 60px;
  height: 60px;
  border: none;
  background: none;
  font-size: 28px;
  cursor: pointer;
  border-radius: 50%;
  transition: all 0.3s;
}

.nav-item:hover {
  background: #f5f5f5;
}

.nav-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}
</style>
<template>
  <div class="detail">
    <header class="header">
      <button class="back-btn" @click="goBack">←</button>
      <div class="header-title">人格详情</div>
      <button class="share-btn">↗</button>
    </header>

    <div v-if="personality" class="content">
      <div class="hero-section">
        <div class="hero-avatar">
          <img :src="personality.avatar" :alt="personality.name" />
          <span v-if="personality.status === 'online'" class="online-badge">在线</span>
        </div>
        <div class="hero-info">
          <h1 class="hero-name">{{ personality.name }}</h1>
          <div class="hero-tags">
            <span class="tag purpose">{{ personality.purpose }}</span>
            <span class="tag tone">{{ personality.tone }}</span>
            <span class="tag domain">{{ personality.domain }}</span>
          </div>
          <div class="hero-stats">
            <span class="stat">★ {{ personality.rating }}</span>
            <span class="stat">|</span>
            <span class="stat">{{ personality.reviews }} 评价</span>
            <span class="stat">|</span>
            <span class="stat">{{ personality.sales }} 已售</span>
          </div>
        </div>
      </div>

      <div class="action-bar">
        <button 
          :class="['action-btn', { active: isFavorite }]" 
          @click="toggleFavorite"
        >
          {{ isFavorite ? '❤️ 已收藏' : '🤍 收藏' }}
        </button>
        <button 
          v-if="hasPurchased" 
          class="action-btn primary"
          @click="goToChat"
        >
          💬 立即聊天
        </button>
        <button 
          v-else 
          class="action-btn primary"
          @click="handlePurchase"
        >
          💰 ¥{{ personality.price }}/月
        </button>
        <button class="action-btn" @click="handleTry">
          🎯 免费试用
        </button>
      </div>

      <div class="tabs">
        <span 
          v-for="tab in tabs" 
          :key="tab.key"
          :class="['tab', { active: activeTab === tab.key }]"
          @click="activeTab = tab.key"
        >{{ tab.label }}</span>
      </div>

      <div v-show="activeTab === 'intro'" class="tab-content">
        <div class="section">
          <h2>人物介绍</h2>
          <p>{{ personality.description }}</p>
        </div>
        <div class="section">
          <h2>创作者</h2>
          <div class="creator-info">
            <span class="creator-avatar">👤</span>
            <span class="creator-name">{{ personality.creator }}</span>
            <span class="creator-date">创建于 {{ personality.createdAt }}</span>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'examples'" class="tab-content">
        <div class="example-list">
          <div v-for="(example, index) in personality.examples" :key="index" class="example-item">
            <div class="example-user">
              <span class="user-avatar">👤</span>
              <span class="user-text">{{ example.user }}</span>
            </div>
            <div class="example-ai">
              <span class="ai-avatar" :style="{ backgroundImage: `url(${personality.avatar})` }"></span>
              <span class="ai-text">{{ example.ai }}</span>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'reviews'" class="tab-content">
        <div class="review-list">
          <div v-for="review in personality.reviews" :key="review.id" class="review-item">
            <div class="review-header">
              <span class="reviewer-avatar">{{ review.avatar }}</span>
              <div class="reviewer-info">
                <span class="reviewer-name">{{ review.user }}</span>
                <span class="review-date">{{ review.date }}</span>
              </div>
              <div class="review-rating">
                <span v-for="i in 5" :key="i" class="star">
                  {{ i <= review.rating ? '★' : '☆' }}
                </span>
              </div>
            </div>
            <p class="review-content">{{ review.content }}</p>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'updates'" class="tab-content">
        <div class="update-list">
          <div v-for="(update, index) in personality.updates" :key="index" class="update-item">
            <span class="update-date">{{ update.date }}</span>
            <span class="update-content">{{ update.content }}</span>
          </div>
        </div>
      </div>
    </div>

    <footer class="footer">
      <nav class="nav-bar">
        <button class="nav-item" @click="goToPlaza">🏠</button>
        <button class="nav-item" @click="goToCreate">✏️</button>
        <button class="nav-item" @click="goToProfile">👤</button>
      </nav>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { personalities, userData } from '../data/personalities'

const route = useRoute()
const router = useRouter()

const personalityId = parseInt(route.params.id)
const personality = computed(() => personalities.find(p => p.id === personalityId))

const activeTab = ref('intro')
const tabs = [
  { key: 'intro', label: '介绍' },
  { key: 'examples', label: '示例对话' },
  { key: 'reviews', label: '评价' },
  { key: 'updates', label: '更新记录' }
]

const isFavorite = computed(() => userData.favorites.includes(personalityId))
const hasPurchased = computed(() => userData.purchases.includes(personalityId))

const goBack = () => {
  router.back()
}

const toggleFavorite = () => {
  if (isFavorite.value) {
    userData.favorites = userData.favorites.filter(id => id !== personalityId)
  } else {
    userData.favorites.push(personalityId)
  }
}

const handlePurchase = () => {
  alert(`购买成功！已扣除 ¥${personality.value.price}`)
  userData.purchases.push(personalityId)
}

const handleTry = () => {
  router.push(`/chat/${personalityId}?mode=try`)
}

const goToChat = () => {
  router.push(`/chat/${personalityId}`)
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
.detail {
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

.back-btn, .share-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: #f5f5f5;
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
}

.header-title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.content {
  padding: 20px;
}

.hero-section {
  display: flex;
  background: white;
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
}

.hero-avatar {
  position: relative;
  margin-right: 20px;
}

.hero-avatar img {
  width: 120px;
  height: 120px;
  border-radius: 15px;
  object-fit: cover;
}

.online-badge {
  position: absolute;
  bottom: -5px;
  left: 50%;
  transform: translateX(-50%);
  background: #4caf50;
  color: white;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 12px;
}

.hero-info {
  flex: 1;
}

.hero-name {
  font-size: 24px;
  font-weight: bold;
  color: #333;
  margin: 0 0 10px 0;
}

.hero-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 15px;
}

.tag {
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 13px;
}

.tag.purpose {
  background: #e3f2fd;
  color: #1976d2;
}

.tag.tone {
  background: #f3e5f5;
  color: #7b1fa2;
}

.tag.domain {
  background: #e8f5e9;
  color: #388e3c;
}

.hero-stats {
  display: flex;
  align-items: center;
  color: #666;
  font-size: 14px;
}

.stat {
  margin-right: 10px;
}

.action-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.action-btn {
  flex: 1;
  padding: 15px;
  border: 2px solid #667eea;
  border-radius: 10px;
  background: white;
  color: #667eea;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.action-btn:hover {
  background: #f5f5ff;
}

.action-btn.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
  color: white;
}

.action-btn.primary:hover {
  opacity: 0.9;
}

.action-btn.active {
  background: #fff3e0;
  border-color: #ff9800;
  color: #ff9800;
}

.tabs {
  display: flex;
  background: white;
  border-radius: 10px;
  padding: 5px;
  margin-bottom: 15px;
}

.tab {
  flex: 1;
  padding: 12px;
  text-align: center;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
  transition: all 0.3s;
}

.tab:hover {
  background: #f5f5f5;
}

.tab.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.tab-content {
  background: white;
  border-radius: 15px;
  padding: 20px;
}

.section {
  margin-bottom: 25px;
}

.section:last-child {
  margin-bottom: 0;
}

.section h2 {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin: 0 0 15px 0;
}

.section p {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.creator-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.creator-avatar {
  font-size: 32px;
}

.creator-name {
  font-weight: bold;
  color: #333;
}

.creator-date {
  color: #999;
  font-size: 13px;
}

.example-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.example-item {
  background: #fafafa;
  border-radius: 10px;
  padding: 15px;
}

.example-user, .example-ai {
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
}

.example-user:last-child, .example-ai:last-child {
  margin-bottom: 0;
}

.user-avatar, .ai-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  flex-shrink: 0;
}

.ai-avatar {
  background-size: cover;
  background-position: center;
}

.user-text, .ai-text {
  color: #333;
  line-height: 1.5;
}

.ai-text {
  color: #667eea;
}

.review-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.review-item {
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.review-item:last-child {
  border-bottom: none;
}

.review-header {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.reviewer-avatar {
  font-size: 28px;
  margin-right: 10px;
}

.reviewer-info {
  flex: 1;
}

.reviewer-name {
  display: block;
  font-weight: bold;
  color: #333;
}

.review-date {
  font-size: 12px;
  color: #999;
}

.review-rating {
  color: #ffc107;
  font-size: 14px;
}

.review-content {
  color: #666;
  line-height: 1.5;
  margin: 0;
}

.update-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.update-item {
  display: flex;
  gap: 15px;
}

.update-date {
  color: #999;
  font-size: 13px;
  flex-shrink: 0;
}

.update-content {
  color: #333;
  line-height: 1.5;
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
</style>
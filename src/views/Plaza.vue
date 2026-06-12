<template>
  <div class="plaza">
    <header class="header">
      <div class="logo">AI人格市场</div>
      <div class="search-box">
        <input type="text" v-model="searchText" placeholder="搜索人格..." />
        <button @click="handleSearch">🔍</button>
      </div>
      <button class="create-btn" @click="goToCreate">创建人格</button>
      <button class="profile-btn" @click="goToProfile">👤</button>
    </header>

    <div class="filter-section">
      <div class="filter-group">
        <span class="filter-label">用途</span>
        <div class="filter-tags">
          <span 
            v-for="p in purposes" 
            :key="p"
            :class="['filter-tag', { active: selectedPurpose === p }]"
            @click="selectedPurpose = p"
          >{{ p }}</span>
        </div>
      </div>
      <div class="filter-group">
        <span class="filter-label">语气</span>
        <div class="filter-tags">
          <span 
            v-for="t in tones" 
            :key="t"
            :class="['filter-tag', { active: selectedTone === t }]"
            @click="selectedTone = t"
          >{{ t }}</span>
        </div>
      </div>
      <div class="filter-group">
        <span class="filter-label">领域</span>
        <div class="filter-tags">
          <span 
            v-for="d in domains" 
            :key="d"
            :class="['filter-tag', { active: selectedDomain === d }]"
            @click="selectedDomain = d"
          >{{ d }}</span>
        </div>
      </div>
      <div class="filter-group">
        <span class="filter-label">价格</span>
        <div class="filter-tags">
          <span 
            v-for="pr in priceRanges" 
            :key="pr.label"
            :class="['filter-tag', { active: selectedPriceRange === pr.label }]"
            @click="selectedPriceRange = pr.label"
          >{{ pr.label }}</span>
        </div>
      </div>
    </div>

    <div class="sort-bar">
      <span class="sort-label">排序：</span>
      <select v-model="sortBy" class="sort-select">
        <option value="sales">销量优先</option>
        <option value="rating">评分优先</option>
        <option value="price_asc">价格从低到高</option>
        <option value="price_desc">价格从高到低</option>
      </select>
    </div>

    <div class="personality-grid">
      <div 
        v-for="personality in filteredPersonalities" 
        :key="personality.id"
        class="personality-card"
        @click="goToDetail(personality.id)"
      >
        <div class="card-avatar">
          <img :src="personality.avatar" :alt="personality.name" />
          <span v-if="personality.status === 'online'" class="online-badge">●</span>
        </div>
        <div class="card-info">
          <h3 class="card-name">{{ personality.name }}</h3>
          <div class="card-tags">
            <span class="tag purpose">{{ personality.purpose }}</span>
            <span class="tag tone">{{ personality.tone }}</span>
            <span class="tag domain">{{ personality.domain }}</span>
          </div>
          <p class="card-desc">{{ personality.description }}</p>
          <div class="card-footer">
            <div class="rating">
              <span class="star">★</span>
              <span>{{ personality.rating }}</span>
              <span class="review-count">({{ personality.reviews }})</span>
            </div>
            <div class="price">
              <span class="price-symbol">¥</span>
              <span class="price-value">{{ personality.price }}</span>
              <span class="price-unit">/月</span>
            </div>
          </div>
          <div class="card-sales">已售 {{ personality.sales }} 次</div>
        </div>
      </div>
    </div>

    <footer class="footer">
      <nav class="nav-bar">
        <button class="nav-item active" @click="goToPlaza">🏠</button>
        <button class="nav-item" @click="goToCreate">✏️</button>
        <button class="nav-item" @click="goToProfile">👤</button>
      </nav>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { personalities, purposes, tones, domains, priceRanges } from '../data/personalities'

const router = useRouter()

const searchText = ref('')
const selectedPurpose = ref('全部')
const selectedTone = ref('全部')
const selectedDomain = ref('全部')
const selectedPriceRange = ref('全部')
const sortBy = ref('sales')

const filteredPersonalities = computed(() => {
  let result = [...personalities]
  
  if (searchText.value) {
    const keyword = searchText.value.toLowerCase()
    result = result.filter(p => 
      p.name.toLowerCase().includes(keyword) ||
      p.description.toLowerCase().includes(keyword)
    )
  }
  
  if (selectedPurpose.value !== '全部') {
    result = result.filter(p => p.purpose === selectedPurpose.value)
  }
  
  if (selectedTone.value !== '全部') {
    result = result.filter(p => p.tone === selectedTone.value)
  }
  
  if (selectedDomain.value !== '全部') {
    result = result.filter(p => p.domain === selectedDomain.value)
  }
  
  const priceRange = priceRanges.find(pr => pr.label === selectedPriceRange.value)
  if (priceRange) {
    result = result.filter(p => p.price >= priceRange.min && p.price < priceRange.max)
  }
  
  switch (sortBy.value) {
    case 'sales':
      result.sort((a, b) => b.sales - a.sales)
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    case 'price_asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price_desc':
      result.sort((a, b) => b.price - a.price)
      break
  }
  
  return result
})

const handleSearch = () => {
  // 搜索逻辑已在 computed 中处理
}

const goToDetail = (id) => {
  router.push(`/detail/${id}`)
}

const goToCreate = () => {
  router.push('/create')
}

const goToProfile = () => {
  router.push('/profile')
}

const goToPlaza = () => {
  router.push('/')
}
</script>

<style scoped>
.plaza {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding-bottom: 80px;
}

.header {
  display: flex;
  align-items: center;
  padding: 20px;
  background: rgba(255, 255, 255, 0.95);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: #667eea;
  margin-right: 30px;
}

.search-box {
  flex: 1;
  display: flex;
  max-width: 400px;
  margin: 0 20px;
}

.search-box input {
  flex: 1;
  padding: 10px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 25px 0 0 25px;
  outline: none;
  font-size: 14px;
}

.search-box button {
  padding: 10px 20px;
  border: none;
  background: #667eea;
  color: white;
  border-radius: 0 25px 25px 0;
  cursor: pointer;
  font-size: 16px;
}

.create-btn {
  padding: 10px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 14px;
  margin-right: 15px;
}

.profile-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: #f0f0f0;
  font-size: 20px;
  cursor: pointer;
}

.filter-section {
  padding: 20px;
  background: rgba(255, 255, 255, 0.9);
  margin: 20px;
  border-radius: 15px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.filter-group {
  margin-bottom: 15px;
}

.filter-label {
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
  display: block;
}

.filter-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-tag {
  padding: 6px 14px;
  background: #f5f5f5;
  border-radius: 20px;
  cursor: pointer;
  font-size: 13px;
  transition: all 0.3s;
}

.filter-tag:hover {
  background: #e0e0e0;
}

.filter-tag.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.sort-bar {
  display: flex;
  align-items: center;
  padding: 0 20px;
  margin-bottom: 15px;
}

.sort-label {
  color: rgba(255, 255, 255, 0.8);
  font-size: 14px;
}

.sort-select {
  margin-left: 10px;
  padding: 6px 12px;
  border: none;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.9);
  cursor: pointer;
}

.personality-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
  padding: 0 20px;
}

.personality-card {
  background: white;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.personality-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
}

.card-avatar {
  position: relative;
  height: 200px;
}

.card-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.online-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  color: #4caf50;
  font-size: 20px;
}

.card-info {
  padding: 15px;
}

.card-name {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  margin: 0 0 10px 0;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}

.tag {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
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

.card-desc {
  color: #666;
  font-size: 13px;
  line-height: 1.5;
  margin: 0 0 15px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.rating {
  display: flex;
  align-items: center;
}

.star {
  color: #ffc107;
  margin-right: 4px;
}

.review-count {
  color: #999;
  font-size: 12px;
  margin-left: 4px;
}

.price {
  display: flex;
  align-items: baseline;
}

.price-symbol {
  color: #ff5252;
  font-size: 14px;
}

.price-value {
  color: #ff5252;
  font-size: 24px;
  font-weight: bold;
}

.price-unit {
  color: #999;
  font-size: 12px;
  margin-left: 2px;
}

.card-sales {
  color: #999;
  font-size: 12px;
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
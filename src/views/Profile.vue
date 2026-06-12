<template>
  <div class="profile">
    <header class="header">
      <div class="header-title">个人中心</div>
    </header>

    <div class="content">
      <div class="user-section">
        <div class="user-info">
          <span class="user-avatar">{{ userData.avatar }}</span>
          <div class="user-detail">
            <h2 class="user-name">{{ userData.name }}</h2>
            <p class="user-id">ID: {{ userData.id }}</p>
          </div>
        </div>
        <div class="balance-card">
          <div class="balance-label">账户余额</div>
          <div class="balance-amount">¥{{ userData.balance.toFixed(2) }}</div>
          <button class="recharge-btn">充值</button>
        </div>
      </div>

      <div class="tabs">
        <span 
          v-for="tab in tabs" 
          :key="tab.key"
          :class="['tab', { active: activeTab === tab.key }]"
          @click="activeTab = tab.key"
        >{{ tab.label }}</span>
      </div>

      <div v-show="activeTab === 'favorites'" class="tab-content">
        <div v-if="favoritePersonalities.length === 0" class="empty-state">
          <span class="empty-icon">💔</span>
          <p>暂无收藏</p>
        </div>
        <div v-else class="personality-list">
          <div v-for="p in favoritePersonalities" :key="p.id" class="personality-item">
            <img :src="p.avatar" :alt="p.name" class="item-avatar" />
            <div class="item-info">
              <h3 class="item-name">{{ p.name }}</h3>
              <div class="item-tags">
                <span class="tag">{{ p.purpose }}</span>
                <span class="tag">{{ p.domain }}</span>
              </div>
              <div class="item-price">¥{{ p.price }}/月</div>
            </div>
            <div class="item-actions">
              <button class="action-btn" @click="goToDetail(p.id)">查看</button>
              <button class="action-btn primary" @click="goToChat(p.id)">聊天</button>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'purchases'" class="tab-content">
        <div v-if="purchasedPersonalities.length === 0" class="empty-state">
          <span class="empty-icon">🛒</span>
          <p>暂无购买记录</p>
        </div>
        <div v-else class="personality-list">
          <div v-for="p in purchasedPersonalities" :key="p.id" class="personality-item">
            <img :src="p.avatar" :alt="p.name" class="item-avatar" />
            <div class="item-info">
              <h3 class="item-name">{{ p.name }}</h3>
              <div class="item-tags">
                <span class="tag">{{ p.purpose }}</span>
                <span class="tag">{{ p.domain }}</span>
              </div>
              <div class="item-expire">有效期至：2024-12-31</div>
            </div>
            <div class="item-actions">
              <button class="action-btn" @click="goToChat(p.id)">聊天</button>
              <button class="action-btn primary" @click="handleRenew(p)">续费</button>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'myPersonalities'" class="tab-content">
        <div v-if="createdPersonalities.length === 0" class="empty-state">
          <span class="empty-icon">✏️</span>
          <p>暂无创建的人格</p>
          <button class="create-btn" @click="goToCreate">创建人格</button>
        </div>
        <div v-else class="personality-list">
          <div v-for="p in createdPersonalities" :key="p.id" class="personality-item">
            <img :src="p.avatar" :alt="p.name" class="item-avatar" />
            <div class="item-info">
              <h3 class="item-name">{{ p.name }}</h3>
              <div class="item-metrics">
                <span>销量: {{ p.sales }}</span>
                <span>评分: {{ p.rating }}</span>
                <span>评价: {{ p.reviews }}</span>
              </div>
              <div :class="['status-tag', p.status === 'online' ? 'online' : 'offline']">
                {{ p.status === 'online' ? '已上架' : '已下架' }}
              </div>
            </div>
            <div class="item-actions">
              <button class="action-btn" @click="viewStats(p)">数据</button>
              <button class="action-btn primary" @click="toggleStatus(p)">
                {{ p.status === 'online' ? '下架' : '上架' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-show="activeTab === 'earnings'" class="tab-content">
        <div class="earnings-summary">
          <div class="earning-card">
            <div class="earning-label">累计收益</div>
            <div class="earning-amount">¥1,234.56</div>
          </div>
          <div class="earning-card">
            <div class="earning-label">本月收益</div>
            <div class="earning-amount">¥456.78</div>
          </div>
        </div>
        
        <div class="earnings-history">
          <h3>收益明细</h3>
          <div v-for="record in earningsHistory" :key="record.id" class="earning-item">
            <div class="earning-info">
              <span class="earning-personality">{{ record.personality }}</span>
              <span class="earning-date">{{ record.date }}</span>
            </div>
            <span class="earning-value">+¥{{ record.amount }}</span>
          </div>
        </div>
      </div>

      <div class="settings-section">
        <button class="setting-item" @click="handleCoupons">🎫 优惠券</button>
        <button class="setting-item" @click="handleSettings">⚙️ 设置</button>
        <button class="setting-item" @click="handleHelp">❓ 帮助与反馈</button>
      </div>
    </div>

    <footer class="footer">
      <nav class="nav-bar">
        <button class="nav-item" @click="goToPlaza">🏠</button>
        <button class="nav-item" @click="goToCreate">✏️</button>
        <button class="nav-item active" @click="goToProfile">👤</button>
      </nav>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { personalities, userData } from '../data/personalities'

const router = useRouter()

const activeTab = ref('favorites')
const tabs = [
  { key: 'favorites', label: '我的收藏' },
  { key: 'purchases', label: '已购人格' },
  { key: 'myPersonalities', label: '我创建的' },
  { key: 'earnings', label: '收益中心' }
]

const favoritePersonalities = computed(() => 
  personalities.filter(p => userData.favorites.includes(p.id))
)

const purchasedPersonalities = computed(() => 
  personalities.filter(p => userData.purchases.includes(p.id))
)

const createdPersonalities = computed(() => 
  personalities.filter(p => userData.createdPersonalities.includes(p.id))
)

const earningsHistory = [
  { id: 1, personality: '职场导师李明', date: '2024-01-15', amount: 99 },
  { id: 2, personality: '职场导师李明', date: '2024-01-14', amount: 99 },
  { id: 3, personality: '职场导师李明', date: '2024-01-13', amount: 99 },
  { id: 4, personality: '职场导师李明', date: '2024-01-12', amount: 99 },
  { id: 5, personality: '职场导师李明', date: '2024-01-11', amount: 198 }
]

const goToDetail = (id) => {
  router.push(`/detail/${id}`)
}

const goToChat = (id) => {
  router.push(`/chat/${id}`)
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

const handleRenew = (personality) => {
  alert(`续费成功！已扣除 ¥${personality.price}`)
}

const viewStats = (personality) => {
  alert(`查看 ${personality.name} 的详细数据`)
}

const toggleStatus = (personality) => {
  personality.status = personality.status === 'online' ? 'offline' : 'online'
  alert(`${personality.name} 已${personality.status === 'online' ? '上架' : '下架'}`)
}

const handleCoupons = () => {
  alert('查看优惠券')
}

const handleSettings = () => {
  alert('设置页面')
}

const handleHelp = () => {
  alert('帮助与反馈')
}
</script>

<style scoped>
.profile {
  min-height: 100vh;
  background: #f5f5f5;
  padding-bottom: 80px;
}

.header {
  padding: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.header-title {
  font-size: 20px;
  font-weight: bold;
}

.content {
  padding: 20px;
}

.user-section {
  background: white;
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

.user-avatar {
  font-size: 50px;
  margin-right: 15px;
}

.user-detail {
  flex: 1;
}

.user-name {
  font-size: 20px;
  font-weight: bold;
  color: #333;
  margin: 0 0 5px 0;
}

.user-id {
  color: #999;
  font-size: 13px;
  margin: 0;
}

.balance-card {
  background: linear-gradient(135deg, #fff3e0 0%, #ffe0b2 100%);
  border-radius: 10px;
  padding: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.balance-label {
  color: #ff9800;
  font-size: 14px;
}

.balance-amount {
  font-size: 24px;
  font-weight: bold;
  color: #ff9800;
}

.recharge-btn {
  padding: 8px 20px;
  background: #ff9800;
  color: white;
  border: none;
  border-radius: 20px;
  font-size: 14px;
  cursor: pointer;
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
  margin-bottom: 20px;
}

.empty-state {
  text-align: center;
  padding: 40px;
}

.empty-icon {
  font-size: 48px;
  display: block;
  margin-bottom: 15px;
}

.empty-state p {
  color: #999;
  margin: 0 0 20px 0;
}

.empty-state .create-btn {
  padding: 12px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 25px;
  font-size: 14px;
  cursor: pointer;
}

.personality-list {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.personality-item {
  display: flex;
  align-items: center;
  padding: 15px;
  background: #fafafa;
  border-radius: 10px;
}

.item-avatar {
  width: 60px;
  height: 60px;
  border-radius: 10px;
  object-fit: cover;
  margin-right: 15px;
}

.item-info {
  flex: 1;
}

.item-name {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin: 0 0 8px 0;
}

.item-tags {
  display: flex;
  gap: 6px;
  margin-bottom: 8px;
}

.tag {
  padding: 3px 8px;
  background: #e3f2fd;
  color: #1976d2;
  border-radius: 8px;
  font-size: 12px;
}

.item-price, .item-expire {
  color: #999;
  font-size: 13px;
}

.item-metrics {
  display: flex;
  gap: 15px;
  margin-bottom: 8px;
  font-size: 13px;
  color: #666;
}

.status-tag {
  display: inline-block;
  padding: 3px 10px;
  border-radius: 8px;
  font-size: 12px;
}

.status-tag.online {
  background: #e8f5e9;
  color: #388e3c;
}

.status-tag.offline {
  background: #ffebee;
  color: #c62828;
}

.item-actions {
  display: flex;
  gap: 10px;
}

.action-btn {
  padding: 8px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  background: white;
  color: #666;
  font-size: 13px;
  cursor: pointer;
}

.action-btn.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
  color: white;
}

.earnings-summary {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.earning-card {
  flex: 1;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  padding: 20px;
  text-align: center;
  color: white;
}

.earning-label {
  font-size: 14px;
  opacity: 0.8;
}

.earning-amount {
  font-size: 24px;
  font-weight: bold;
}

.earnings-history h3 {
  font-size: 16px;
  font-weight: bold;
  color: #333;
  margin: 0 0 15px 0;
}

.earning-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.earning-item:last-child {
  border-bottom: none;
}

.earning-info {
  display: flex;
  flex-direction: column;
}

.earning-personality {
  font-weight: bold;
  color: #333;
}

.earning-date {
  font-size: 12px;
  color: #999;
}

.earning-value {
  color: #4caf50;
  font-weight: bold;
}

.settings-section {
  background: white;
  border-radius: 15px;
  overflow: hidden;
}

.setting-item {
  width: 100%;
  padding: 18px 20px;
  border: none;
  background: white;
  text-align: left;
  font-size: 16px;
  color: #333;
  cursor: pointer;
  border-bottom: 1px solid #eee;
  transition: background 0.3s;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-item:hover {
  background: #f5f5f5;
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
<template>
  <div class="chat">
    <header class="header">
      <button class="back-btn" @click="goBack">←</button>
      <div class="header-info">
        <div class="chat-name">{{ personality?.name }}</div>
        <span v-if="personality?.status === 'online'" class="online-status">在线</span>
        <span v-else class="offline-status">离线</span>
      </div>
      <button class="more-btn">⋮</button>
    </header>

    <div v-if="isTrialMode" class="trial-banner">
      ⚡ 试用模式：您可以免费体验3条消息
    </div>

    <div class="message-list" ref="messageContainer">
      <div v-if="!isTrialMode && personality?.greeting" class="message-item ai">
        <span class="avatar" :style="{ backgroundImage: `url(${personality.avatar})` }"></span>
        <div class="bubble">
          <span class="text">{{ personality.greeting }}</span>
        </div>
      </div>
      
      <div v-for="msg in messages" :key="msg.id" :class="['message-item', msg.type]">
        <span v-if="msg.type === 'user'" class="avatar">👤</span>
        <span v-else class="avatar" :style="{ backgroundImage: `url(${personality?.avatar})` }"></span>
        <div class="bubble">
          <span class="text">{{ msg.content }}</span>
          <span v-if="msg.type === 'ai' && msg.isTyping" class="typing-indicator">
            <span></span><span></span><span></span>
          </span>
        </div>
      </div>
    </div>

    <div class="input-bar">
      <input 
        type="text" 
        v-model="inputMessage" 
        placeholder="输入消息..." 
        class="message-input"
        @keyup.enter="sendMessage"
      />
      <button class="send-btn" @click="sendMessage">➤</button>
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
import { ref, computed, nextTick, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { personalities } from '../data/personalities'

const route = useRoute()
const router = useRouter()

const personalityId = parseInt(route.params.id)
const personality = computed(() => personalities.find(p => p.id === personalityId))

const isTrialMode = computed(() => route.query.mode === 'try')
const trialCount = ref(0)
const maxTrialMessages = 3

const messages = ref([])
const inputMessage = ref('')
const messageContainer = ref(null)

const replies = [
  '好的，我明白了。让我仔细思考一下...',
  '这是一个很好的问题！让我为您解答。',
  '根据您的需求，我建议这样做：',
  '感谢您的提问，我来为您分析一下。',
  '这个话题很有趣，让我们深入探讨一下。'
]

const getRandomReply = () => {
  return replies[Math.floor(Math.random() * replies.length)]
}

const sendMessage = () => {
  if (!inputMessage.value.trim()) return
  
  if (isTrialMode.value && trialCount.value >= maxTrialMessages) {
    alert('试用次数已用完，请购买完整版继续使用！')
    return
  }

  messages.value.push({
    id: Date.now(),
    type: 'user',
    content: inputMessage.value
  })
  
  if (isTrialMode.value) {
    trialCount.value++
  }
  
  inputMessage.value = ''
  
  scrollToBottom()
  
  messages.value.push({
    id: Date.now() + 1,
    type: 'ai',
    content: '',
    isTyping: true
  })
  
  scrollToBottom()
  
  setTimeout(() => {
    const lastMsg = messages.value[messages.value.length - 1]
    lastMsg.content = getRandomReply()
    lastMsg.isTyping = false
    scrollToBottom()
  }, 1500)
}

const scrollToBottom = () => {
  nextTick(() => {
    if (messageContainer.value) {
      messageContainer.value.scrollTop = messageContainer.value.scrollHeight
    }
  })
}

const goBack = () => {
  router.back()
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

onMounted(() => {
  scrollToBottom()
})
</script>

<style scoped>
.chat {
  min-height: 100vh;
  background: #f5f5f5;
  display: flex;
  flex-direction: column;
  padding-bottom: 140px;
}

.header {
  display: flex;
  align-items: center;
  padding: 15px 20px;
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn, .more-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: #f5f5f5;
  border-radius: 50%;
  font-size: 18px;
  cursor: pointer;
}

.header-info {
  flex: 1;
  margin-left: 15px;
}

.chat-name {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}

.online-status {
  font-size: 12px;
  color: #4caf50;
}

.offline-status {
  font-size: 12px;
  color: #999;
}

.trial-banner {
  background: linear-gradient(135deg, #ff9800 0%, #ff5722 100%);
  color: white;
  padding: 10px 20px;
  text-align: center;
  font-size: 14px;
}

.message-list {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}

.message-item {
  display: flex;
  margin-bottom: 20px;
}

.message-item.user {
  flex-direction: row-reverse;
}

.message-item.user .bubble {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 15px 15px 5px 15px;
}

.message-item.ai .bubble {
  background: white;
  border-radius: 15px 15px 15px 5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: #e0e0e0;
  background-size: cover;
  background-position: center;
  flex-shrink: 0;
}

.message-item.user .avatar {
  margin-left: 10px;
}

.message-item.ai .avatar {
  margin-right: 10px;
}

.bubble {
  max-width: 75%;
  padding: 12px 16px;
}

.text {
  font-size: 14px;
  line-height: 1.5;
}

.typing-indicator {
  display: flex;
  gap: 4px;
  padding-top: 5px;
}

.typing-indicator span {
  width: 8px;
  height: 8px;
  background: #ccc;
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-indicator span:nth-child(1) { animation-delay: 0s; }
.typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
.typing-indicator span:nth-child(3) { animation-delay: 0.4s; }

@keyframes typing {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
  30% { transform: translateY(-5px); opacity: 1; }
}

.input-bar {
  display: flex;
  gap: 10px;
  padding: 15px 20px;
  background: white;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
  position: fixed;
  bottom: 80px;
  left: 0;
  right: 0;
}

.message-input {
  flex: 1;
  padding: 12px 15px;
  border: 2px solid #e0e0e0;
  border-radius: 25px;
  font-size: 14px;
  outline: none;
}

.message-input:focus {
  border-color: #667eea;
}

.send-btn {
  width: 45px;
  height: 45px;
  border: none;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 50%;
  font-size: 18px;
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
</style>
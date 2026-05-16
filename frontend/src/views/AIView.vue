<template>
  <div class="page-container">
    <div class="ai-header-card">
      <div class="ai-header-content">
        <div class="icon-wrapper">
          <i class="pi pi-sparkles"></i>
        </div>
        <div class="text-content">
          <h1 class="page-title">AI 大脑核心</h1>
          <p class="page-subtitle">连接智能网络获取辅助生成见解</p>
        </div>
      </div>
    </div>

    <div class="chat-container">
      <!-- 聊天历史显示区 -->
      <div class="messages-area" ref="messagesContainer">
        <div v-for="(msg, index) in messages" :key="index" :class="['message-bubble-wrapper', msg.role === 'user' ? 'user-message' : 'ai-message']">
          <div class="avatar-box">
            <i :class="msg.role === 'user' ? 'pi pi-user' : 'pi pi-android'"></i>
          </div>
          <div class="message-content">
            <div class="message-text">{{ msg.text }}</div>
            <div class="message-time">{{ formatTime(msg.timestamp) }}</div>
          </div>
        </div>
        
        <!-- 加载动画 -->
        <div v-if="loading" class="message-bubble-wrapper ai-message loading-bubble">
           <div class="avatar-box"><i class="pi pi-android"></i></div>
           <div class="message-content">
             <div class="typing-indicator">
                <span></span><span></span><span></span>
             </div>
           </div>
        </div>
      </div>

      <!-- 输入区 -->
      <div class="input-area">
        <InputText 
          v-model.trim="promptText" 
          placeholder="请输入您想对AI助手说的话或问题指令..." 
          class="prompt-input p-inputtext-lg"
          @keyup.enter="sendPrompt"
          :disabled="loading"
        />
        <Button 
          icon="pi pi-send" 
          class="p-button-primary p-button-lg p-button-rounded send-btn" 
          @click="sendPrompt" 
          :loading="loading" 
          :disabled="!promptText"
          aria-label="发送消息"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import axios from 'axios'
import { useToast } from 'primevue/usetoast'
import InputText from 'primevue/inputtext'
import Button from 'primevue/button'

const API_BASE = 'http://localhost:8426/api'
const toast = useToast()

interface ChatMessage {
  role: 'user' | 'ai'
  text: string
  timestamp: string
}

const promptText = ref('')
const loading = ref(false)
const messages = ref<ChatMessage[]>([
  {
    role: 'ai',
    text: '您好！我是集成在本系统中的AI助手。我已经连接到了外部灵感接口，随时可以为您提供见解或者随机获取一言金句。您可以随时向我发送需求。',
    timestamp: new Date().toISOString()
  }
])
const messagesContainer = ref<HTMLElement | null>(null)

const formatTime = (isoString: string) => {
  const date = new Date(isoString)
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
}

const sendPrompt = async () => {
  if (!promptText.value || loading.value) return

  const userMsg = promptText.value
  messages.value.push({
    role: 'user',
    text: userMsg,
    timestamp: new Date().toISOString()
  })
  promptText.value = ''
  scrollToBottom()

  loading.value = true
  try {
    const res = await axios.post(`${API_BASE}/ai/chat`, { message: userMsg })
    messages.value.push({
      role: 'ai',
      text: res.data.message,
      timestamp: res.data.timestamp || new Date().toISOString()
    })
  } catch (error: any) {
    toast.add({ 
      severity: 'error', 
      summary: '接口请求异常', 
      detail: error.response?.data?.error || '无法获得AI的回应，请检查后端网络', 
      life: 4000 
    })
    messages.value.push({
      role: 'ai',
      text: '⚠️ 连接节点时发生网络异常，请重试。',
      timestamp: new Date().toISOString()
    })
  } finally {
    loading.value = false
    scrollToBottom()
  }
}

const scrollToBottom = () => {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight + 100
    }
  })
}
</script>

<style scoped>
.page-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  height: 100%;
  max-width: 1000px;
  margin: 0 auto;
}

.ai-header-card {
  background: linear-gradient(135deg, rgba(var(--primary-color-rgb), 0.1), var(--surface-card));
  padding: 1.5rem 2rem;
  border-radius: 20px;
  border: 1px solid rgba(var(--primary-color-rgb), 0.2);
  box-shadow: 0 8px 32px rgba(0,0,0,0.03);
  backdrop-filter: blur(10px);
}

.ai-header-content {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.icon-wrapper {
  background: linear-gradient(135deg, var(--primary-color), #818cf8);
  color: white;
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.75rem;
  box-shadow: 0 4px 15px rgba(var(--primary-color-rgb), 0.4);
}

.page-title {
  font-size: 1.75rem;
  font-weight: 800;
  margin: 0 0 0.25rem 0;
  color: var(--text-color);
  letter-spacing: -0.5px;
}

.page-subtitle {
  color: var(--text-color-secondary);
  margin: 0;
  font-size: 0.875rem;
}

.chat-container {
  flex: 1;
  background: var(--surface-card);
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--surface-border);
  box-shadow: 0 10px 40px -10px rgba(0,0,0,0.05);
  overflow: hidden;
  margin-bottom: 2rem;
}

.messages-area {
  flex: 1;
  padding: 2rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.message-bubble-wrapper {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  max-width: 85%;
}

.user-message {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.ai-message {
  align-self: flex-start;
}

.avatar-box {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.user-message .avatar-box {
  background-color: var(--primary-color);
  color: var(--primary-color-text);
}

.ai-message .avatar-box {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
}

.message-content {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.user-message .message-content {
  align-items: flex-end;
}

.message-text {
  padding: 1rem 1.25rem;
  border-radius: 16px;
  font-size: 0.95rem;
  line-height: 1.6;
  position: relative;
  word-wrap: break-word;
  word-break: break-word;
}

.user-message .message-text {
  background-color: rgba(var(--primary-color-rgb), 0.1);
  color: var(--text-color);
  border-bottom-right-radius: 4px;
}

.ai-message .message-text {
  background-color: var(--surface-hover);
  color: var(--text-color);
  border-bottom-left-radius: 4px;
}

.message-time {
  font-size: 0.75rem;
  color: var(--text-color-secondary);
  padding: 0 0.25rem;
}

.input-area {
  padding: 1.5rem 2rem;
  background: var(--surface-section);
  border-top: 1px solid var(--surface-border);
  display: flex;
  gap: 1rem;
  align-items: center;
}

.prompt-input {
  flex: 1;
  border-radius: 20px;
  padding: 1rem 1.5rem;
  background: var(--surface-ground);
  border: 1px solid var(--surface-border);
  transition: all 0.2s ease;
}

.prompt-input:focus {
  background: var(--surface-card);
  box-shadow: 0 0 0 2px rgba(var(--primary-color-rgb), 0.2);
}

.send-btn {
  width: 52px;
  height: 52px;
  border-radius: 50% !important;
  flex-shrink: 0;
  box-shadow: 0 4px 14px 0 rgba(var(--primary-color-rgb), 0.39);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.send-btn:not(:disabled):hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 6px 20px rgba(var(--primary-color-rgb), 0.4);
}

/* 打字机加载动画 */
.typing-indicator {
  display: flex;
  gap: 0.3rem;
  padding: 1.25rem;
  background-color: var(--surface-hover);
  border-radius: 16px;
  border-bottom-left-radius: 4px;
}

.typing-indicator span {
  width: 8px;
  height: 8px;
  background-color: var(--text-color-secondary);
  border-radius: 50%;
  animation: bounce 1.4s infinite ease-in-out both;
}

.typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
.typing-indicator span:nth-child(2) { animation-delay: -0.16s; }

@keyframes bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}
</style>

<template>
  <div class="layout-wrapper">
    <!-- 侧边栏 -->
    <aside class="sidebar">
      <div class="logo-container">
        <!-- 简单的 Logo 图标占位 -->
        <i class="pi pi-compass logo-icon"></i>
        <h2>智能助手</h2>
      </div>
      <nav class="nav-menu">
        <router-link to="/user" class="nav-item" active-class="active">
          <i class="pi pi-users nav-icon"></i>
          <span>用户管理</span>
        </router-link>
        <router-link to="/ai" class="nav-item" active-class="active">
          <i class="pi pi-bolt nav-icon"></i>
          <span>AI 助手</span>
        </router-link>
      </nav>
      <!-- 底部操作区 -->
      <div class="sidebar-footer">
        <div class="nav-item theme-toggle" @click="toggleTheme">
          <i :class="['pi', isDark ? 'pi-sun' : 'pi-moon', 'nav-icon']"></i>
          <span>{{ isDark ? '浅色模式' : '深色模式' }}</span>
        </div>
      </div>
    </aside>

    <!-- 右侧内容区 -->
    <main class="content-area">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    
    <!-- 全局组件 -->
    <Toast />
    <ConfirmDialog />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'

const isDark = ref(false)

const toggleTheme = () => {
  const root = document.documentElement
  root.classList.toggle('my-app-dark')
  isDark.value = root.classList.contains('my-app-dark')
}

// 默认检测系统主题
onMounted(() => {
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.classList.add('my-app-dark')
    isDark.value = true
  }
})
</script>

<style scoped>
/* 骨架样式，稍后在 style.css 中统一添加现代感 */
.layout-wrapper {
  display: flex;
  height: 100vh;
  width: 100vw;
  background-color: var(--surface-bg);
  color: var(--text-color);
  overflow: hidden;
}

.sidebar {
  width: 250px;
  background: var(--surface-card);
  border-right: 1px solid var(--surface-border);
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1rem;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.05);
  z-index: 10;
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--surface-border);
  margin-bottom: 1.5rem;
  padding-left: 0.5rem;
}

.logo-icon {
  font-size: 1.75rem;
  color: var(--primary-color);
}

.logo-container h2 {
  font-size: 1.25rem;
  font-weight: 700;
  margin: 0;
  letter-spacing: -0.5px;
}

.nav-menu {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex: 1;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.875rem 1rem;
  border-radius: 12px;
  text-decoration: none;
  color: var(--text-color-secondary);
  font-weight: 500;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.nav-icon {
  font-size: 1.25rem;
}

.nav-item:hover {
  background: var(--surface-hover);
  color: var(--text-color);
  transform: translateX(4px);
}

.nav-item.active {
  background: var(--primary-color);
  color: var(--primary-color-text);
  box-shadow: 0 4px 12px rgba(var(--primary-color-rgb), 0.2);
}

.sidebar-footer {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--surface-border);
}

.theme-toggle {
  user-select: none;
}

.content-area {
  flex: 1;
  background-color: var(--surface-ground);
  padding: 2rem;
  overflow-y: auto;
  position: relative;
}

/* 页面切换动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>

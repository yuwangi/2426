<template>
  <div class="page-container">
    <div class="page-header">
      <div class="header-titles">
        <h1 class="page-title">用户管理</h1>
        <p class="page-subtitle">管理系统内所有用户数据及角色权限</p>
      </div>
      <Button label="新增用户" icon="pi pi-plus" class="p-button-primary p-button-rounded shadow-button" @click="openNew" />
    </div>

    <!-- 数据表格卡片 -->
    <div class="card-container">
      <DataTable 
        :value="users" 
        :paginator="true" 
        :rows="10" 
        dataKey="id" 
        :loading="loading" 
        responsiveLayout="scroll"
        class="modern-table"
        stripedRows
      >
        <template #empty>暂无用户数据。</template>
        <template #loading>正在加载用户数据，请稍候...</template>
        
        <Column field="id" header="编号" :sortable="true" style="width: 10%"></Column>
        <Column field="name" header="姓名" :sortable="true" style="width: 25%">
          <template #body="slotProps">
            <div class="user-cell">
              <Avatar :label="slotProps.data.name.charAt(0)" class="mr-2" size="normal" shape="circle" />
              <span class="user-name">{{ slotProps.data.name }}</span>
            </div>
          </template>
        </Column>
        <Column field="email" header="邮箱" :sortable="true" style="width: 30%"></Column>
        <Column field="role" header="角色" :sortable="true" style="width: 15%">
          <template #body="slotProps">
            <Tag :value="slotProps.data.role" :severity="getRoleSeverity(slotProps.data.role)" class="modern-tag" />
          </template>
        </Column>
        <Column header="操作" style="width: 20%; min-width: 8rem">
          <template #body="slotProps">
            <Button icon="pi pi-trash" class="p-button-rounded p-button-danger p-button-text p-button-sm mr-2 modern-action" @click="confirmDeleteUser(slotProps.data)" />
          </template>
        </Column>
      </DataTable>
    </div>

    <!-- 用户新增弹窗 -->
    <Dialog v-model:visible="userDialog" :style="{width: '450px'}" header="新增用户详情" :modal="true" class="p-fluid modern-dialog">
      <div class="dialog-content">
        <div class="field">
          <label for="name" class="font-bold">姓名 <span class="required">*</span></label>
          <InputText id="name" v-model.trim="user.name" required autofocus :class="{'p-invalid': submitted && !user.name}" placeholder="请输入真实的姓名" />
          <small class="p-error" v-if="submitted && !user.name">姓名不能为空且最短2个字符。</small>
        </div>
        <div class="field mt-3">
          <label for="email" class="font-bold">邮箱 <span class="required">*</span></label>
          <InputText id="email" v-model.trim="user.email" required :class="{'p-invalid': submitted && !isValidEmail(user.email)}" placeholder="example@email.com" />
          <small class="p-error" v-if="submitted && !isValidEmail(user.email)">请输入有效的邮箱地址。</small>
        </div>

        <div class="field mt-3">
          <label for="role" class="font-bold">角色</label>
          <Dropdown id="role" v-model="user.role" :options="roleOptions" optionLabel="label" optionValue="value" placeholder="选择角色" />
        </div>
      </div>
      <template #footer>
        <Button label="取消" icon="pi pi-times" class="p-button-text text-color-secondary" @click="hideDialog"/>
        <Button label="保存提交" icon="pi pi-check" class="p-button-primary" @click="saveUser" :loading="saving" />
      </template>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { useToast } from 'primevue/usetoast'
import { useConfirm } from 'primevue/useconfirm'

const API_BASE = 'http://localhost:8426/api'

const toast = useToast()
const confirm = useConfirm()

const users = ref([])
const loading = ref(true)
const userDialog = ref(false)
const user = ref({ name: '', email: '', role: 'User' })
const submitted = ref(false)
const saving = ref(false)

const roleOptions = [
  { label: '管理员 (Admin)', value: 'Admin' },
  { label: '普通用户 (User)', value: 'User' },
  { label: '编辑人员 (Editor)', value: 'Editor' },
  { label: '机器人 (Bot)', value: 'Bot' }
]

const getRoleSeverity = (role: string) => {
  switch (role) {
    case 'Admin': return 'danger'
    case 'Editor': return 'warning'
    case 'Bot': return 'info'
    default: return 'success'
  }
}

const isValidEmail = (email: string) => {
  const re = /\S+@\S+\.\S+/
  return re.test(email)
}

const fetchUsers = async () => {
  loading.value = true
  try {
    const res = await axios.get(`${API_BASE}/user`)
    users.value = res.data.data
  } catch (error) {
    toast.add({ severity: 'error', summary: '加载失败', detail: '无法获取用户数据，请检查网络连接', life: 3000 })
  } finally {
    loading.value = false
  }
}

const openNew = () => {
  user.value = { name: '', email: '', role: 'User' }
  submitted.value = false
  userDialog.value = true
}

const hideDialog = () => {
  userDialog.value = false
  submitted.value = false
}

const saveUser = async () => {
  submitted.value = true

  if (user.value.name && user.value.name.length >= 2 && isValidEmail(user.value.email)) {
    saving.value = true
    try {
      await axios.post(`${API_BASE}/user`, user.value)
      toast.add({ severity: 'success', summary: '创建成功', detail: `新增用户 ${user.value.name} 成功`, life: 3000 })
      userDialog.value = false
      fetchUsers()
    } catch (error: any) {
      toast.add({ 
        severity: 'error', 
        summary: '创建失败', 
        detail: error.response?.data?.error || '服务器发生了未知错误', 
        life: 4000 
      })
    } finally {
      saving.value = false
    }
  }
}

const confirmDeleteUser = (prod: any) => {
  confirm.require({
    message: `您确定要彻底删除用户 "${prod.name}" 吗？此操作无法撤销。`,
    header: '危险操作确认',
    icon: 'pi pi-exclamation-triangle',
    acceptClass: 'p-button-danger',
    acceptLabel: '确定删除',
    rejectLabel: '取消',
    accept: async () => {
      try {
        await axios.delete(`${API_BASE}/user/${prod.id}`)
        toast.add({ severity: 'success', summary: '成功', detail: '该用户已被永久删除', life: 3000 })
        fetchUsers()
      } catch (error) {
        toast.add({ severity: 'error', summary: '错误', detail: '删除过程中发生了异常', life: 3000 })
      }
    }
  })
}

onMounted(() => {
  fetchUsers()
})
</script>

<style scoped>
.page-container {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: linear-gradient(135deg, var(--surface-card), var(--surface-ground));
  padding: 1.5rem 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0,0,0,0.03);
  border: 1px solid var(--surface-border);
}

.header-titles h1 {
  font-size: 1.75rem;
  font-weight: 800;
  margin: 0 0 0.25rem 0;
  background: -webkit-linear-gradient(45deg, var(--primary-color), #818cf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -0.5px;
}

.header-titles p {
  color: var(--text-color-secondary);
  margin: 0;
  font-size: 0.875rem;
}

.shadow-button {
  box-shadow: 0 4px 14px 0 rgba(var(--primary-color-rgb), 0.39);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.shadow-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(var(--primary-color-rgb), 0.4);
}

.card-container {
  background: var(--surface-card);
  border-radius: 16px;
  padding: 0.5rem;
  box-shadow: 0 4px 24px -4px rgba(0,0,0,0.04);
  border: 1px solid var(--surface-border);
  overflow: hidden;
}

.user-cell {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-name {
  font-weight: 600;
  color: var(--text-color);
}

.modern-tag {
  border-radius: 8px;
  padding: 0.25rem 0.75rem;
  font-weight: 600;
  letter-spacing: 0.3px;
}

.modern-action {
  transition: all 0.2s;
}
.modern-action:hover {
  background-color: var(--red-100) !important;
  color: var(--red-600) !important;
  transform: scale(1.1);
}
:deep(.my-app-dark) .modern-action:hover {
  background-color: rgba(var(--red-500-rgb), 0.15) !important;
  color: var(--red-400) !important;
}

.required {
  color: var(--red-500);
}

/* 覆盖 PrimeVue 弹窗样式让其更有质感 */
:deep(.modern-dialog .p-dialog-header) {
  border-bottom: 1px solid var(--surface-border);
  padding: 1.5rem;
}
:deep(.modern-dialog .p-dialog-content) {
  padding: 1.5rem;
}
:deep(.modern-dialog .p-dialog-footer) {
  border-top: 1px solid var(--surface-border);
  padding: 1.25rem 1.5rem;
}
</style>

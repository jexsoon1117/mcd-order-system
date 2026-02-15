<template>
  <div class="container">
    <header class="header">
      <h1>🍔 McDonald's Order Management System</h1>
      <p class="subtitle">Automated Cooking Bot Controller</p>
    </header>

    <!-- Loading State -->
    <div v-if="isLoadingOrders || isLoadingBots" class="loading-overlay">
      <div class="spinner-large"></div>
      <p>Loading order system...</p>
    </div>

    <!-- Control Panel -->
    <div class="control-panel">
      <div class="control-section">
        <h3>Order Controls</h3>
        <div class="button-group">
          <button @click="createNormalOrder" class="btn btn-primary" :disabled="isCreatingOrder">
            {{ isCreatingOrder ? 'Creating...' : 'New Normal Order' }}
          </button>
          <button @click="createVIPOrder" class="btn btn-vip" :disabled="isCreatingOrder">
            {{ isCreatingOrder ? 'Creating...' : 'New VIP Order ⭐' }}
          </button>
        </div>
      </div>

      <div class="control-section">
        <h3>Bot Controls</h3>
        <div class="button-group">
          <button @click="addBot" class="btn btn-success" :disabled="isAddingBot">
            {{ isAddingBot ? 'Adding...' : '+ Bot' }}
          </button>
          <button @click="removeBot" class="btn btn-danger" :disabled="bots.length === 0 || isRemovingBot">
            {{ isRemovingBot ? 'Removing...' : '- Bot' }}
          </button>
        </div>
        <div class="bot-info">
          <span>Active Bots: {{ bots.length }}</span>
          <span>Idle: {{ idleBots }}</span>
          <span>Processing: {{ busyBots }}</span>
        </div>
      </div>

      <div class="control-section">
        <h3>Filter Orders</h3>
        <div class="button-group">
          <button
            @click="orderStore.setOrderTypeFilter('all')"
            class="btn btn-filter"
            :class="{ active: orderTypeFilter === 'all' }"
          >
            All Orders
          </button>
          <button
            @click="orderStore.setOrderTypeFilter(OrderType.NORMAL)"
            class="btn btn-filter"
            :class="{ active: orderTypeFilter === OrderType.NORMAL }"
          >
            Normal
          </button>
          <button
            @click="orderStore.setOrderTypeFilter(OrderType.VIP)"
            class="btn btn-filter"
            :class="{ active: orderTypeFilter === OrderType.VIP }"
          >
            VIP ⭐
          </button>
        </div>
      </div>
    </div>

    <!-- Order Display Areas -->
    <div class="orders-container">
      <!-- Pending Orders -->
      <div class="order-section">
        <div class="section-header pending-header">
          <h2>📋 PENDING</h2>
          <span class="count">{{ pendingOrders.length }}</span>
        </div>
        <div class="order-list">
          <div
            v-for="order in filteredPendingOrders"
            :key="order.id"
            class="order-card"
            :class="order.type.toLowerCase()"
          >
            <div class="order-header">
              <span class="order-number">Order #{{ order.id }}</span>
              <span class="order-badge" :class="order.type.toLowerCase()">
                {{ order.type }}
              </span>
            </div>
            <div class="order-time">
              Created: {{ formatTime(order.createdAt) }}
            </div>
          </div>
          <div v-if="filteredPendingOrders.length === 0" class="empty-state">
            No pending orders
          </div>
        </div>
      </div>

      <!-- Processing Orders -->
      <div class="order-section">
        <div class="section-header processing-header">
          <h2>🤖 PROCESSING</h2>
          <span class="count">{{ processingOrders.length }}</span>
        </div>
        <div class="order-list">
          <div
            v-for="order in processingOrders"
            :key="order.id"
            class="order-card processing"
            :class="order.type.toLowerCase()"
          >
            <div class="order-header">
              <span class="order-number">Order #{{ order.id }}</span>
              <span class="order-badge" :class="order.type.toLowerCase()">
                {{ order.type }}
              </span>
            </div>
            <div class="order-time">
              Created: {{ formatTime(order.createdAt) }}
            </div>
            <div class="processing-indicator">
              <div class="spinner"></div>
              <span>Cooking...</span>
            </div>
          </div>
          <div v-if="processingOrders.length === 0" class="empty-state">
            No orders being processed
          </div>
        </div>
      </div>

      <!-- Complete Orders -->
      <div class="order-section">
        <div class="section-header complete-header">
          <h2>✅ COMPLETE</h2>
          <span class="count">{{ completedOrders.length }}</span>
        </div>
        <div class="order-list">
          <div
            v-for="order in filteredCompletedOrders"
            :key="order.id"
            class="order-card complete"
            :class="order.type.toLowerCase()"
          >
            <div class="order-header">
              <span class="order-number">Order #{{ order.id }}</span>
              <span class="order-badge" :class="order.type.toLowerCase()">
                {{ order.type }}
              </span>
            </div>
            <div class="order-time">
              Created: {{ formatTime(order.createdAt) }}
            </div>
            <div class="order-time">
              Completed: {{ formatTime(order.completedAt!) }}
            </div>
          </div>
          <div v-if="filteredCompletedOrders.length === 0" class="empty-state">
            No completed orders
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { OrderType, BotStatus } from '~/types/order'
import { storeToRefs } from 'pinia'
import { useOrderStore } from '~/stores/orderStore'

// Get server state from vue-query (via composable)
const {
  pendingOrders,
  completedOrders,
  processingOrders,
  bots,
  createOrder,
  addBot,
  removeBot,
  isLoadingOrders,
  isLoadingBots,
  isCreatingOrder,
  isAddingBot,
  isRemovingBot
} = useOrderSystem()

// Get client UI state from Pinia store
const orderStore = useOrderStore()
const { orderTypeFilter, showCompletedOrders } = storeToRefs(orderStore)

const createNormalOrder = () => {
  createOrder(OrderType.NORMAL)
}

const createVIPOrder = () => {
  createOrder(OrderType.VIP)
}

const idleBots = computed(() => {
  return bots.value.filter(bot => bot.status === BotStatus.IDLE).length
})

const busyBots = computed(() => {
  return bots.value.filter(bot => bot.status === BotStatus.PROCESSING).length
})

// Filter pending orders based on UI state (Pinia)
const filteredPendingOrders = computed(() => {
  if (orderTypeFilter.value === 'all') return pendingOrders.value
  return pendingOrders.value.filter(o => o.type === orderTypeFilter.value)
})

// Filter completed orders based on UI state (Pinia)
const filteredCompletedOrders = computed(() => {
  if (orderTypeFilter.value === 'all') return completedOrders.value
  return completedOrders.value.filter(o => o.type === orderTypeFilter.value)
})

const formatTime = (date: Date) => {
  return new Date(date).toLocaleTimeString()
}
</script>

<style scoped>
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
}

.header h1 {
  font-size: 2.5rem;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.subtitle {
  color: #6b7280;
  font-size: 1.1rem;
}

.control-panel {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
}

.control-section {
  flex: 1;
  min-width: 250px;
}

.control-section h3 {
  margin-bottom: 1rem;
  color: #374151;
}

.button-group {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  flex: 1;
}

.btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.btn:active:not(:disabled) {
  transform: translateY(0);
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-primary {
  background: #3b82f6;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background: #2563eb;
}

.btn-vip {
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: white;
}

.btn-vip:hover:not(:disabled) {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
}

.btn-success {
  background: #10b981;
  color: white;
}

.btn-success:hover:not(:disabled) {
  background: #059669;
}

.btn-danger {
  background: #ef4444;
  color: white;
}

.btn-danger:hover:not(:disabled) {
  background: #dc2626;
}

.btn-filter {
  background: #f3f4f6;
  color: #374151;
}

.btn-filter:hover:not(:disabled) {
  background: #e5e7eb;
}

.btn-filter.active {
  background: #6366f1;
  color: white;
}

.btn-filter.active:hover:not(:disabled) {
  background: #4f46e5;
}

.bot-info {
  display: flex;
  gap: 1rem;
  color: #6b7280;
  font-size: 0.9rem;
}

.bot-info span {
  padding: 0.5rem 1rem;
  background: #f3f4f6;
  border-radius: 6px;
}

.orders-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;
}

.order-section {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.section-header {
  padding: 1.5rem;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-header h2 {
  font-size: 1.5rem;
  margin: 0;
}

.count {
  background: rgba(255, 255, 255, 0.3);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-weight: bold;
}

.pending-header {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
}

.processing-header {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
}

.complete-header {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.order-list {
  padding: 1rem;
  max-height: 600px;
  overflow-y: auto;
}

.order-card {
  background: #f9fafb;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 0.75rem;
  transition: all 0.2s;
}

.order-card:hover {
  transform: translateX(4px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.order-card.vip {
  border-color: #fbbf24;
  background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
}

.order-card.processing {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.8;
  }
}

.order-card.complete {
  opacity: 0.9;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.order-number {
  font-weight: bold;
  font-size: 1.1rem;
  color: #1f2937;
}

.order-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: bold;
  text-transform: uppercase;
}

.order-badge.normal {
  background: #dbeafe;
  color: #1e40af;
}

.order-badge.vip {
  background: #fef3c7;
  color: #92400e;
}

.order-time {
  font-size: 0.875rem;
  color: #6b7280;
  margin-top: 0.25rem;
}

.processing-indicator {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.5rem;
  color: #2563eb;
  font-weight: 600;
}

.spinner {
  width: 16px;
  height: 16px;
  border: 2px solid #dbeafe;
  border-top-color: #2563eb;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.empty-state {
  text-align: center;
  padding: 2rem;
  color: #9ca3af;
  font-style: italic;
}

.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.spinner-large {
  width: 48px;
  height: 48px;
  border: 4px solid #e5e7eb;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

.loading-overlay p {
  color: #6b7280;
  font-size: 1.1rem;
  font-weight: 500;
}
</style>

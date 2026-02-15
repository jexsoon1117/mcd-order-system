import { defineStore } from 'pinia'
import { OrderType } from '~/types/order'

/**
 * Store for CLIENT-SIDE UI state only
 * Server data (orders, bots) is managed by vue-query in useOrderSystem composable
 */
export const useOrderStore = defineStore('order', {
  state: () => ({
    // UI State - Filters
    orderTypeFilter: 'all' as 'all' | OrderType.NORMAL | OrderType.VIP,

    // UI State - View preferences
    showCompletedOrders: true,
    sortOrder: 'newest' as 'newest' | 'oldest',

    // UI State - Selected items
    selectedOrderIds: [] as number[],

    // UI State - Modal/Dialog states
    isCreateOrderModalOpen: false,
    isSettingsModalOpen: false
  }),

  getters: {
    hasSelectedOrders: (state) => state.selectedOrderIds.length > 0,
    selectedOrderCount: (state) => state.selectedOrderIds.length,
    isFiltering: (state) => state.orderTypeFilter !== 'all'
  },

  actions: {
    // Filter actions
    setOrderTypeFilter(filter: 'all' | OrderType.NORMAL | OrderType.VIP) {
      this.orderTypeFilter = filter
    },

    clearFilter() {
      this.orderTypeFilter = 'all'
    },

    // View preference actions
    toggleCompletedOrders() {
      this.showCompletedOrders = !this.showCompletedOrders
    },

    setSortOrder(order: 'newest' | 'oldest') {
      this.sortOrder = order
    },

    // Selection actions
    selectOrder(orderId: number) {
      if (!this.selectedOrderIds.includes(orderId)) {
        this.selectedOrderIds.push(orderId)
      }
    },

    deselectOrder(orderId: number) {
      this.selectedOrderIds = this.selectedOrderIds.filter(id => id !== orderId)
    },

    toggleOrderSelection(orderId: number) {
      if (this.selectedOrderIds.includes(orderId)) {
        this.deselectOrder(orderId)
      } else {
        this.selectOrder(orderId)
      }
    },

    clearSelection() {
      this.selectedOrderIds = []
    },

    // Modal actions
    openCreateOrderModal() {
      this.isCreateOrderModalOpen = true
    },

    closeCreateOrderModal() {
      this.isCreateOrderModalOpen = false
    },

    openSettingsModal() {
      this.isSettingsModalOpen = true
    },

    closeSettingsModal() {
      this.isSettingsModalOpen = false
    }
  }
})

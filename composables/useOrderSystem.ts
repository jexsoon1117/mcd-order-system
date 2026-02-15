import { useQuery, useMutation, useQueryClient } from '@tanstack/vue-query'
import { OrderType } from '~/types/order'
import type { Order, Bot } from '~/types/order'
import { mockApi } from '~/services/mockApi'

/**
 * Composable for order system using vue-query
 * Uses mock API instead of real backend
 * Easy to switch to real API later by changing mockApi to $fetch
 */
export const useOrderSystem = () => {
  const queryClient = useQueryClient()

  // Fetch all orders from mock API
  const { data: ordersData, isLoading: isLoadingOrders } = useQuery({
    queryKey: ['orders'],
    queryFn: () => mockApi.fetchOrders(),
    refetchInterval: 2000 // Auto-refetch every 2 seconds for real-time updates
  })

  // Fetch all bots from mock API
  const { data: botsData, isLoading: isLoadingBots } = useQuery({
    queryKey: ['bots'],
    queryFn: () => mockApi.fetchBots(),
    refetchInterval: 2000 // Auto-refetch every 2 seconds
  })

  // Create order mutation
  const createOrderMutation = useMutation({
    mutationFn: (type: OrderType) => mockApi.createOrder(type),
    onSuccess: () => {
      // Invalidate and refetch orders after creating
      queryClient.invalidateQueries({ queryKey: ['orders'] })
    }
  })

  // Add bot mutation
  const addBotMutation = useMutation({
    mutationFn: () => mockApi.addBot(),
    onSuccess: () => {
      // Invalidate and refetch bots after adding
      queryClient.invalidateQueries({ queryKey: ['bots'] })
      queryClient.invalidateQueries({ queryKey: ['orders'] })
    }
  })

  // Remove bot mutation
  const removeBotMutation = useMutation({
    mutationFn: () => mockApi.removeBot(),
    onSuccess: () => {
      // Invalidate and refetch bots after removing
      queryClient.invalidateQueries({ queryKey: ['bots'] })
      queryClient.invalidateQueries({ queryKey: ['orders'] })
    }
  })

  // Computed properties for easy access
  const pendingOrders = computed(() => ordersData.value?.pending || [])
  const completedOrders = computed(() => ordersData.value?.completed || [])
  const processingOrders = computed(() => ordersData.value?.processing || [])
  const bots = computed(() => botsData.value || [])

  // Methods
  const createOrder = (type: OrderType) => {
    createOrderMutation.mutate(type)
  }

  const addBot = () => {
    addBotMutation.mutate()
  }

  const removeBot = () => {
    removeBotMutation.mutate()
  }

  return {
    // Data
    pendingOrders,
    completedOrders,
    processingOrders,
    bots,

    // Loading states
    isLoadingOrders,
    isLoadingBots,
    isCreatingOrder: computed(() => createOrderMutation.isPending.value),
    isAddingBot: computed(() => addBotMutation.isPending.value),
    isRemovingBot: computed(() => removeBotMutation.isPending.value),

    // Methods
    createOrder,
    addBot,
    removeBot
  }
}

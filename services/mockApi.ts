import type { Order, Bot } from '~/types/order'
import { OrderType, OrderStatus, BotStatus } from '~/types/order'

/**
 * Mock API service that simulates backend responses
 * Returns random mock data instead of making real API calls
 */

// In-memory storage to simulate database
let orders: Order[] = []
let bots: Bot[] = []
let orderCounter = 0
let botCounter = 0

// Helper to create mock delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const mockApi = {
  // GET /api/orders
  async fetchOrders() {
    await delay(300) // Simulate network delay

    const pending = orders.filter(o => o.status === OrderStatus.PENDING)
    const processing = orders.filter(o => o.status === OrderStatus.PROCESSING)
    const completed = orders.filter(o => o.status === OrderStatus.COMPLETE)

    return {
      pending,
      processing,
      completed
    }
  },

  // GET /api/bots
  async fetchBots() {
    await delay(200) // Simulate network delay
    return [...bots]
  },

  // POST /api/orders
  async createOrder(type: OrderType) {
    await delay(400) // Simulate network delay

    orderCounter++
    const newOrder: Order = {
      id: orderCounter,
      type,
      status: OrderStatus.PENDING,
      createdAt: new Date()
    }

    // Insert based on priority
    if (type === OrderType.VIP) {
      const lastVipIndex = orders.findLastIndex(o => o.type === OrderType.VIP && o.status === OrderStatus.PENDING)
      orders.splice(lastVipIndex + 1, 0, newOrder)
    } else {
      orders.push(newOrder)
    }

    // Auto-assign to idle bots
    processNextOrderForIdleBots()

    return newOrder
  },

  // POST /api/bots
  async addBot() {
    await delay(300) // Simulate network delay

    botCounter++
    const newBot: Bot = {
      id: botCounter,
      status: BotStatus.IDLE
    }
    bots.push(newBot)

    // Try to assign pending orders
    processNextOrder(newBot)

    return newBot
  },

  // DELETE /api/bots
  async removeBot() {
    await delay(300) // Simulate network delay

    if (bots.length === 0) {
      throw new Error('No bots to remove')
    }

    const botToRemove = bots[bots.length - 1]
    if (!botToRemove) {
      throw new Error('No bots to remove')
    }

    // Return order to pending if bot is processing
    if (botToRemove.status === BotStatus.PROCESSING && botToRemove.currentOrder) {
      const order = botToRemove.currentOrder
      order.status = OrderStatus.PENDING
      orders.push(order)

      if (botToRemove.processingTimer) {
        clearTimeout(botToRemove.processingTimer)
      }
    }

    bots = bots.filter(b => b.id !== botToRemove.id)

    return { success: true }
  }
}

// Helper functions for bot processing
function processNextOrder(bot: Bot) {
  const pendingOrders = orders.filter(o => o.status === OrderStatus.PENDING)

  if (pendingOrders.length === 0) {
    bot.status = BotStatus.IDLE
    bot.currentOrder = undefined
    return
  }

  const order = pendingOrders[0]
  if (!order) {
    bot.status = BotStatus.IDLE
    bot.currentOrder = undefined
    return
  }

  // Update order status to PROCESSING (keep it in orders array)
  order.status = OrderStatus.PROCESSING
  bot.status = BotStatus.PROCESSING
  bot.currentOrder = order

  // Process for 10 seconds
  bot.processingTimer = setTimeout(() => {
    completeOrder(bot, order)
  }, 10000)
}

function completeOrder(bot: Bot, order: Order) {
  // Update order status to COMPLETE (already in orders array, just update it)
  order.status = OrderStatus.COMPLETE
  order.completedAt = new Date()

  bot.status = BotStatus.IDLE
  bot.currentOrder = undefined
  bot.processingTimer = undefined

  // Process next order if available
  processNextOrder(bot)
}

function processNextOrderForIdleBots() {
  bots.forEach(bot => {
    if (bot.status === BotStatus.IDLE) {
      processNextOrder(bot)
    }
  })
}

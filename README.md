# McDonald's Order Management System - Frontend

A Vue.js + Nuxt.js application for managing McDonald's automated cooking bot orders with VIP priority queue support.

## Features

- **Order Management**
  - Create Normal Orders (FIFO queue)
  - Create VIP Orders (Priority queue - inserted before all normal orders)
  - Unique, auto-incrementing order numbers

- **Bot Management**
  - Add bots dynamically (+ Bot button)
  - Remove bots dynamically (- Bot button)
  - Each bot processes one order at a time
  - 10-second processing time per order
  - Bots automatically go IDLE when no orders pending

- **Order Flow**
  - PENDING → PROCESSING → COMPLETE
  - Visual indicators for each stage
  - Real-time updates as bots process orders
  - Returns orders to PENDING if processing bot is removed

## Tech Stack

- **Framework**: Nuxt.js 4.x
- **Language**: TypeScript
- **Server State**: TanStack Vue Query (for API data)
- **Client State**: Pinia (for UI filters)
- **Styling**: Scoped CSS with modern gradients

## Architecture

**Clean separation of concerns:**
- **Vue Query** → Manages server data (orders, bots) with auto-refetch
- **Pinia Store** → Manages UI state (filters, modals)
- **Mock API** → Simulates backend responses (easy to swap with real API)

## Project Structure

```
frontend/
├── pages/
│   └── index.vue            # Main UI page
├── composables/
│   └── useOrderSystem.ts    # Vue Query hooks for server state
├── stores/
│   └── orderStore.ts        # Pinia store for UI state
├── services/
│   └── mockApi.ts           # Mock API service (simulates backend)
├── plugins/
│   └── vue-query.ts         # Vue Query configuration
├── types/
│   └── order.ts             # TypeScript interfaces
└── package.json             # Dependencies
```

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
```

## Generate Static Site

```bash
npm run generate
```

## Deployment

This application can be deployed to:
- **Vercel** (Recommended for Nuxt)
- **Netlify**
- **Cloudflare Pages**
- Any static hosting platform

### Deploy to Vercel

```bash
npx vercel
```

## How It Works

### State Management Flow

```
User Action → Vue Query Mutation → Mock API → Auto Refetch → UI Update
                                       ↓
                                  In-memory data
```

### VIP Priority Queue

VIP orders are inserted after existing VIP orders but before normal orders:
```
[VIP #1] → [VIP #2] → [Normal #3] → [Normal #4]
```

### Bot Processing (10 seconds each)

1. Bot picks first PENDING order
2. Order moves to PROCESSING
3. After 10 seconds → moves to COMPLETE
4. Bot picks next order or goes IDLE

### Filter Feature

- Click filter buttons (All / Normal / VIP) to filter orders
- Filtered by Pinia store (client-side UI state)
- Data from Vue Query (server state)

## Features Checklist

✅ Normal orders queue at the end
✅ VIP orders queue before normal orders
✅ Unique, auto-incrementing order IDs
✅ Add/remove bots dynamically
✅ 10-second processing time per order
✅ Real-time updates (2-second auto-refetch)
✅ Filter orders by type (All/Normal/VIP)
✅ In-memory state (no database)
✅ Easy to swap mock API with real API later

## Quick Test Guide

1. **Create Orders**: Click "New Normal Order" and "New VIP Order ⭐"
2. **Add Bot**: Click "+ Bot" (order starts processing)
3. **Wait 10s**: Order moves to COMPLETE
4. **Filter**: Click "Normal" or "VIP" to filter orders
5. **Remove Bot**: Click "- Bot" (order returns to PENDING)

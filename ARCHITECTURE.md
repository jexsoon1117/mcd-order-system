# McDonald's Order Management System

**Live Demo:** https://mcdonalds-order-system.vercel.app/

## What This App Does

A web app to manage McDonald's orders with cooking bots:
- Create normal and VIP orders
- VIP orders get priority (processed first)
- Add/remove bots to cook orders
- Each order takes 10 seconds to cook
- Filter orders by type

---

## Technology Used

- **Nuxt 4** - Modern web framework
- **TypeScript** - Type-safe JavaScript
- **Vue Query** - Handles order/bot data
- **Pinia** - Handles UI filters
- **CSS** - Styling

---

## How It Works (Simple)

```
User clicks button → Data updates → Screen refreshes
```

**Example:**
1. Click "New VIP Order" button
2. Order is created and added to list
3. Screen shows new order in PENDING section
4. Click "+ Bot" button
5. Bot picks up order (moves to PROCESSING)
6. Wait 10 seconds
7. Order moves to COMPLETE

---

## Main Files

```
frontend/
├── pages/index.vue           → What you see on screen
├── composables/useOrderSystem.ts  → Manages orders & bots
├── stores/orderStore.ts      → Manages filter buttons
└── services/mockApi.ts       → Fake database (in-memory)
```

---

## Two Types of Data

### 1. Orders & Bots (Vue Query)
**Where**: `useOrderSystem.ts`
**What**: Orders and bots data
**Why**: Automatically refreshes every 2 seconds to keep screen updated

### 2. Filter Buttons (Pinia)
**Where**: `orderStore.ts`
**What**: Which filter is selected (All/Normal/VIP)
**Why**: Just UI preference, doesn't need to refresh

---

## Key Features

### 1. VIP Priority
**What**: VIP orders go before normal orders
**How**: When creating VIP order, insert it after other VIPs but before normals
**Example**: [VIP #1] → [VIP #2] → [Normal #3] → [Normal #4]

### 2. Bot Cooking
**What**: Bots cook orders one at a time for 10 seconds
**How**: Use JavaScript setTimeout for 10 seconds, then mark order complete
**Result**: After 10s, order moves from PROCESSING to COMPLETE

### 3. Filter Orders
**What**: Click buttons to show All/Normal/VIP orders only
**How**: Filter the order list based on selected type
**Result**: Screen shows only matching orders

### 4. Auto-Refresh
**What**: Screen updates automatically every 2 seconds
**How**: Vue Query re-fetches data every 2 seconds
**Result**: You see orders move through stages without clicking refresh

---

## How Actions Work

### Creating an Order
1. Click "New Normal Order" button
2. Order gets added to list
3. Screen refreshes to show new order

### Adding a Bot
1. Click "+ Bot" button
2. Bot picks first pending order
3. Order moves to PROCESSING
4. Wait 10 seconds
5. Order moves to COMPLETE
6. Bot picks next order (or goes idle)

### Using Filter
1. Click "VIP ⭐" button
2. Screen shows only VIP orders
3. Click "All Orders" to see everything again

---

## What Works

✅ Normal orders go to the end of queue
✅ VIP orders go before normal orders
✅ Each order has unique ID (1, 2, 3, 4...)
✅ Can add and remove bots
✅ Each order takes 10 seconds to cook
✅ Bots go idle when no orders
✅ Screen updates automatically every 2 seconds
✅ Can filter by All/Normal/VIP
✅ No database needed (all in memory)

---

## Why Built This Way?

### Easy to Change
- Using fake API now (mockApi)
- Later, can easily swap to real API
- Just change one line of code

### Organized
- Orders/bots data → Vue Query (auto-refreshing)
- Filter buttons → Pinia (just UI)
- Keeps things separate and clean

### Type-Safe
- TypeScript catches errors before running
- Safer code, fewer bugs

---

## Testing

**Quick Test:**
1. Click "New Normal Order" - should appear in PENDING
2. Click "New VIP Order" - should appear before normal
3. Click "+ Bot" - order should start cooking
4. Wait 10 seconds - order should complete
5. Click "VIP" filter - show only VIP orders

**Build Test:**
```bash
npm run build
```
Should finish with no errors.

---

## Deployment

**This app is deployed on Vercel:**
🌐 **Live URL:** https://mcdonalds-order-system.vercel.app/

**To deploy your own:**
```bash
cd frontend
vercel --prod
```

---

## Summary

Simple order management app that:
- Handles VIP priority correctly
- Manages cooking bots efficiently
- Updates screen automatically
- Easy to test and deploy
- Ready for real API when needed

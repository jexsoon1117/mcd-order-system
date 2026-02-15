# Testing Guide

## Setup

```bash
cd frontend
npm install
npm run dev
```

Open: **http://localhost:3000**

---

## Quick Test (5 minutes)

### Test 1: Create Orders
1. Click "New Normal Order" → Order #1 appears in PENDING
2. Click "New Normal Order" again → Order #2 appears
3. Click "New VIP Order ⭐" → VIP order appears **before** normal orders

**✅ Pass:** VIP orders appear before normal orders

---

### Test 2: Bot Processing
1. Click "+ Bot" → Order starts moving to PROCESSING
2. Wait 10 seconds → Order moves to COMPLETE
3. Check timestamps (Created and Completed times shown)

**✅ Pass:** Orders process in 10 seconds

---

### Test 3: Filter Orders
1. Create 2 Normal orders and 2 VIP orders
2. Click "Normal" filter → Only normal orders show
3. Click "VIP ⭐" filter → Only VIP orders show
4. Click "All Orders" → All orders show

**✅ Pass:** Filters work correctly

---

### Test 4: Remove Bot
1. Create 1 order and add 1 bot (order starts processing)
2. **Immediately** click "- Bot"
3. Order returns to PENDING

**✅ Pass:** Removed bot returns order to queue

---

## Full Test Checklist

### Orders
- [ ] Normal orders queue in FIFO order
- [ ] VIP orders appear before normal orders
- [ ] VIP orders maintain FIFO among themselves
- [ ] Order IDs are unique and increment (1, 2, 3...)

### Bots
- [ ] Adding bot picks up pending order immediately
- [ ] Processing takes 10 seconds
- [ ] Bot goes IDLE when no orders
- [ ] Multiple bots process orders in parallel
- [ ] Removing bot returns order to PENDING

### Filters
- [ ] "All Orders" shows all orders
- [ ] "Normal" shows only normal orders
- [ ] "VIP ⭐" shows only VIP orders
- [ ] Counts update correctly

### UI
- [ ] VIP orders have gold styling
- [ ] Processing orders show spinner
- [ ] Completed orders show timestamps
- [ ] Bot counts (Active/Idle/Processing) update
- [ ] Buttons disabled when appropriate

---

## Common Test Scenarios

### Scenario 1: VIP Priority
```
1. Create Normal #1, Normal #2
2. Create VIP #3
3. Add bot
```
**Expected:** Bot processes VIP #3 first

### Scenario 2: Multiple Bots
```
1. Create 5 orders
2. Add 3 bots
```
**Expected:** 3 orders process simultaneously

### Scenario 3: Bot Removal
```
1. Create order, add bot (processing)
2. Remove bot before completion
```
**Expected:** Order returns to PENDING

---

## Build Test

```bash
npm run build
```

**✅ Pass:** No TypeScript errors

---

## What to Check Before Submitting

✅ All features work in development
✅ No console errors
✅ Filters work correctly
✅ Build succeeds without errors
✅ Deployed app works same as local

# LiveStock - Real-Time Stock Dashboard

A production-grade real-time stock market dashboard built with Next.js 15, React 19, TypeScript, Tailwind CSS, Zustand, Socket.IO, and Recharts.

## Architecture

### Frontend (Next.js 15 + App Router)
- **State**: Zustand stores for stock data, watchlist, overlay widgets
- **Real-time**: Socket.IO client with auto-reconnect
- **Charts**: Recharts with real-time streaming area charts
- **UI**: Dark/light theme, draggable/resizable widgets, responsive layout
- **Performance**: React.memo, useMemo, useCallback, debounced search, Zustand selectors

### Backend (Node.js + Express + Socket.IO)
- Simulated stock price generator emitting updates every second
- 8 stock symbols: AAPL, TSLA, GOOG, MSFT, NVDA, AMZN, META, AMD
- Market open/close simulation
- Big mover alerts (>2% change)
- 100-point history + candlestick data per stock

## Setup

### 1. Install dependencies

```bash
# Frontend
npm install

# Backend
cd server && npm install
```

### 2. Start backend

```bash
cd server
npm run dev
```

Server runs on http://localhost:4000

### 3. Start frontend

```bash
# In a new terminal, from root
npm run dev
```

App runs on http://localhost:3000

## Features

### Dashboard UI
- Fixed top navbar with stock search, market status, connection status, theme toggle
- Collapsible sidebar with navigation and market overview
- Draggable/resizable overlay widgets with persistence
- Toast notifications for big market movers and connection events

### Real-Time Streaming
- WebSocket connection via Socket.IO with auto-reconnect
- Stocks update every second
- Connection status indicator (Live/Connecting/Disconnected/Error)

### Stock Features
- Live stock cards with price, change, and percentage
- Sortable stock table with all fields
- Watchlist with star toggle (persisted to localStorage)
- Debounced search/filter

### Interactive Charts
- Realtime area charts with gradient fill
- Color-coded (green/red based on performance)
- Custom tooltips
- Smooth updates without animation delay

### Interactive Widgets
- Drag widgets by header
- Resize from bottom-right corner
- Collapse/expand toggle
- Remove widgets
- Positions persisted in localStorage

## Project Structure

```
├── server/
│   ├── index.js          # Express + Socket.IO server
│   ├── socket/index.js   # Socket event handlers
│   ├── services/stockGenerator.js  # Simulated price generator
│   └── utils/helpers.js  # Utility functions
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ConnectionStatus.tsx
│   │   ├── DashboardGrid.tsx
│   │   ├── LiveChart.tsx
│   │   ├── MarketOverview.tsx
│   │   ├── OverlayWidget.tsx
│   │   ├── SearchBar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── StockCard.tsx
│   │   ├── StockTable.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── Toast.tsx
│   │   ├── TopNavbar.tsx
│   │   └── WatchList.tsx
│   ├── hooks/
│   │   ├── useDebounce.ts
│   │   ├── useDrag.ts
│   │   ├── useResize.ts
│   │   ├── useSocket.ts
│   │   └── useStocks.ts
│   ├── services/
│   │   └── socket.ts
│   ├── store/
│   │   ├── overlayStore.ts
│   │   └── stockStore.ts
│   ├── types/
│   │   └── index.ts
│   └── utils/
│       ├── constants.ts
│       └── format.ts
└── package.json
```

## Tech Stack

| Frontend | Backend |
|----------|---------|
| Next.js 15 | Node.js |
| React 19 | Express |
| TypeScript | Socket.IO |
| Tailwind CSS 4 | |
| Zustand 5 | |
| Recharts 2 | |
| Socket.IO Client | |

## Performance Optimizations

- `React.memo` on all list/repeating components
- `useMemo` for filtered stocks, chart data, computed values
- `useCallback` for event handlers
- Zustand selectors to prevent unnecessary re-renders
- Debounced search (300ms)
- Efficient store updates using Map for O(1) lookups
- Lazy sidebar with hover-to-expand

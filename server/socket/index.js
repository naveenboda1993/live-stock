const { getStocks, updatePrices } = require('../services/stockGenerator');

const MARKET_HOURS = { open: 9, close: 16 };
const isMarketOpen = () => {
  const h = new Date().getHours();
  return h >= MARKET_HOURS.open && h < MARKET_HOURS.close;
};

function setupSocket(io) {
  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.emit('market:status', { isOpen: isMarketOpen() });
    socket.emit('stocks:init', getStocks());

    socket.on('stocks:subscribe', () => {
      console.log(`Client ${socket.id} subscribed to live updates`);
    });

    socket.on('stocks:unsubscribe', () => {
      console.log(`Client ${socket.id} unsubscribed`);
    });

    socket.on('stocks:get', (symbol) => {
      const { getStockBySymbol } = require('../services/stockGenerator');
      const stock = getStockBySymbol(symbol);
      if (stock) socket.emit('stocks:update', [stock]);
    });

    socket.on('disconnect', (reason) => {
      console.log(`Client disconnected: ${socket.id} (${reason})`);
    });
  });

  setInterval(() => {
    const stocks = updatePrices();
    const isOpen = isMarketOpen();
    io.emit('stocks:update', stocks);
    io.emit('market:status', { isOpen });

    const bigMovers = stocks.filter(
      (s) => Math.abs(s.changePercent) > 2
    );
    if (bigMovers.length > 0) {
      io.emit('stocks:bigMover', bigMovers);
    }
  }, 1000);
}

module.exports = { setupSocket };

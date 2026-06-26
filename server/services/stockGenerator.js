const { randomChange, generateCandlestick } = require('../utils/helpers');

const STOCKS = [
  { symbol: 'AAPL', name: 'Apple Inc.', basePrice: 178.5 },
  { symbol: 'TSLA', name: 'Tesla Inc.', basePrice: 245.3 },
  { symbol: 'GOOG', name: 'Alphabet Inc.', basePrice: 141.2 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', basePrice: 378.9 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', basePrice: 488.2 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', basePrice: 178.8 },
  { symbol: 'META', name: 'Meta Platforms Inc.', basePrice: 505.5 },
  { symbol: 'AMD', name: 'Advanced Micro Devices', basePrice: 162.4 },
];

const stockData = new Map();

function initialize() {
  for (const stock of STOCKS) {
    const initialPrice = stock.basePrice;
    const prevClose = initialPrice * (1 + (Math.random() - 0.5) * 0.02);
    stockData.set(stock.symbol, {
      ...stock,
      price: initialPrice,
      previousClose: +prevClose.toFixed(2),
      change: 0,
      changePercent: 0,
      high: initialPrice,
      low: initialPrice,
      volume: Math.floor(Math.random() * 10000000) + 1000000,
      timestamp: Date.now(),
      history: Array.from({ length: 100 }, (_, i) => ({
        time: Date.now() - (100 - i) * 1000,
        price: randomChange(initialPrice),
      })),
      candlesticks: Array.from({ length: 30 }, () => generateCandlestick(initialPrice)),
    });
  }
}

function getStocks() {
  return Array.from(stockData.values());
}

function updatePrices() {
  const now = Date.now();
  for (const [symbol, stock] of stockData) {
    const newPrice = randomChange(stock.price);
    const change = +(newPrice - stock.previousClose).toFixed(2);
    const changePercent = +((change / stock.previousClose) * 100).toFixed(2);

    stock.price = newPrice;
    stock.change = change;
    stock.changePercent = changePercent;
    stock.high = Math.max(stock.high, newPrice);
    stock.low = Math.min(stock.low, newPrice);
    stock.volume += Math.floor(Math.random() * 10000);
    stock.timestamp = now;

    stock.history.push({ time: now, price: newPrice });
    if (stock.history.length > 200) stock.history.shift();

    if (stock.history.length % 5 === 0) {
      stock.candlesticks.push(generateCandlestick(newPrice));
      if (stock.candlesticks.length > 100) stock.candlesticks.shift();
    }
  }
  return getStocks();
}

function getStockBySymbol(symbol) {
  return stockData.get(symbol.toUpperCase()) || null;
}

initialize();

module.exports = { getStocks, updatePrices, getStockBySymbol, STOCKS };

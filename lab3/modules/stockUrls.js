// Все запросы выполняются относительно текущего домена.
// В production фронтенд и API раздаются одним сервером, поэтому CORS не требуется.
class StockUrls {
    constructor() {
        this.baseUrl = "";
    }

    getStocks() {
        return `${this.baseUrl}/books`;
    }

    getStockById(id) {
        return `${this.baseUrl}/books/${id}`;
    }

    createStock() {
        return `${this.baseUrl}/books`;
    }

    removeStockById(id) {
        return `${this.baseUrl}/books/${id}`;
    }

    updateStockById(id) {
        return `${this.baseUrl}/books/${id}`;
    }
}

export const stockUrls = new StockUrls();

// lab3/modules/stockUrls.js
class StockUrls {
    constructor() {
        this.baseUrl = 'http://localhost:3000';
    }

    getStocks() {
        return `${this.baseUrl}/books`; // было /stocks
    }

    getStockById(id) {
        return `${this.baseUrl}/books/${id}`; // было /stocks/${id}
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
// Универсальный клиент для работы с API на базе Fetch API и Promise.
class Ajax {
    async request(url, options = {}) {
        const response = await fetch(url, options);
        let data = null;

        if (response.status !== 204) {
            const responseText = await response.text();
            if (responseText) {
                try {
                    data = JSON.parse(responseText);
                } catch {
                    data = responseText;
                }
            }
        }

        if (!response.ok) {
            const message = data && data.error
                ? data.error
                : `Ошибка запроса: HTTP ${response.status}`;
            throw new Error(message);
        }

        return data;
    }

    get(url) {
        return this.request(url);
    }

    post(url, data) {
        return this.request(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    }

    patch(url, data) {
        return this.request(url, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
    }

    delete(url) {
        return this.request(url, { method: "DELETE" });
    }
}

export const ajax = new Ajax();

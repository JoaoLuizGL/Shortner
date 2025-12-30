import db from '../db';

const Repository = {
    save: async (shortKey: string,originalUrl: string) => {
        const query = "INSERT INTO tables.urls (short_key, original_url, created_at) VALUES (?, ?, ?);";
        const params = [shortKey, originalUrl, new Date()];
        await db.execute(query, params);
        return;
    },

    findUrlByKey: async (shortKey: string) => {
        return;
    }
}

export default Repository
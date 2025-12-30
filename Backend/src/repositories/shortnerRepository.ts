import { get } from 'http';
import db from '../db';

const Repository = {
    save: async (shortKey: string,originalUrl: string) => {
        const query = "INSERT INTO tables.urls (short_key, original_url, created_at) VALUES (?, ?, ?);";
        const params = [shortKey, originalUrl, new Date()];
        await db.execute(query, params);
        return;
    },

    getUrl: async (shortKey: string): Promise<string | null> => {
        const query = "SELECT original_url FROM tables.urls WHERE short_key = ?;";
        const params = [shortKey];
        const result = await db.execute(query, params);
        if (result.rowLength === 0) return null;
        return result.rows[0]['original_url'];
    },

    getAll: async (): Promise<Array<{ shortKey: string, originalUrl: string }>> => {
        const query = "SELECT short_key, original_url FROM tables.urls;";
        const allRows = await db.execute(query);
        var result: Array<{ shortKey: string, originalUrl: string }> = [];
        allRows.rows.forEach(element => {
            result.push({ shortKey: element['short_key'], originalUrl: element['original_url'] });
        });
        return result;
    },
}

export default Repository
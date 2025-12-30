import { encode, decode } from 'base62-ts';
import redisClient from './RedisClient';
import Repository from '../repositories/shortnerRepository';

const Service = {
    async shorten(originalUrl: string): Promise<string> {
        if (!validateUrl(originalUrl)) throw new Error("Invalid URL");

        const counter = await redisClient.incr("shortner_url_counter");

        if (!counter) throw new Error("Could not generate short URL");

        const shortKey = encode(counter);

        await Repository.save(shortKey, originalUrl);

        return shortKey;
    },

    async resolve(shortKey: string): Promise<string | null> {
        const originalUrl = await Repository.getUrl(shortKey.toString());
        if (!originalUrl) throw new Error("URL not found");
        return originalUrl;
    },

    async getAll(): Promise<Array<{ shortKey: string, originalUrl: string }>> {
        const urls = await Repository.getAll();
        return urls;
    },
}


function validateUrl(url: string): boolean {
    return url.startsWith("http://") || url.startsWith("https://");
}

export default Service;
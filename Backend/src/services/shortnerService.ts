import { encode, decode } from 'base62-ts';
import redisClient from './RedisClient';
import Repository from '../repositories/shortnerRepository';

const Service = {
    async shorten(originalUrl: string): Promise<string> {
        if (!validateUrl(originalUrl)) throw new Error("Invalid URL");

        await redisClient.setNX("shortner_url_counter", "14776336");
        const counter = await redisClient.incr("shortner_url_counter");

        if (!counter) throw new Error("Could not generate short URL");

        const shortKey = encode(counter);

        await Repository.save(shortKey, originalUrl);

        return shortKey;
    }

}


function validateUrl(url: string): boolean {
    return url.startsWith("http://") || url.startsWith("https://");
}

export default Service;
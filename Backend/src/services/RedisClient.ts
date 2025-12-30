import { createClient } from "redis";

export const redisClient = createClient({
  url: "redis://localhost:6379",
});

redisClient.on("error", (err) => {
  console.error("Redis error", err);
});

redisClient.connect();
redisClient.setNX("shortner_url_counter", "14776336");
export default redisClient;
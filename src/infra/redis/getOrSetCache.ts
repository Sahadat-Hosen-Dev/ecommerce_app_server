import redisClient from "./client";

const getOrSetCache = (cb, key) => {
  const promise = new Promise((resolve, reject) => {
    const REDIS_EXPIRE_TIME = process.env.REDIS_EXPIRE_TIME || 3600;
    const cacheKey = key || "products";

    redisClient.get(cacheKey, (err, data) => {
      if (err) return reject(err);

      if (data) {
        console.log("cache hit");
        try {
          return resolve(JSON.parse(data));
        } catch (parseErr) {
          console.error("Failed to parse cached value:", parseErr);
        }
      }

      Promise.resolve()
        .then(() => cb())
        .then((data) => {
          redisClient.setex(cacheKey, REDIS_EXPIRE_TIME, JSON.stringify(data));
          resolve(data);
        })
        .catch((err) => {
          reject(err);
        });
    });
  });

  return promise;
};

export default getOrSetCache;

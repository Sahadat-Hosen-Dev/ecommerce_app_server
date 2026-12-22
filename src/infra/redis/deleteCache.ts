import error from "@src/utils/error";
import redisClient from "./client";

type DeleteCache = {
  keys?: string[];
  pattern?: string;
};

const deletePatternKey = (pattern) => {
  redisClient
    .scanStream({
      match: pattern,
      count: 1000,
    })
    .on("data", (keys) => {
      if (keys.length > 0) {
        redisClient.del(...keys);
      }
    })
    .on("end", () => {
      console.log("delete pattern key success");
    });
};

const deleteCache = ({ keys = [], pattern }: DeleteCache) => {
  try {
    if (pattern) {
      deletePatternKey(pattern);
    }
    if (keys.length > 0) redisClient.del(...keys);
  } catch (err) {
    throw error(200, "cache not delete");
  }
};

export default deleteCache;

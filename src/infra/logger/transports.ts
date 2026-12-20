import { format, level, transports } from "winston";
import DailyRotateFile from "winston-daily-rotate-file";

import { ElasticsearchTransport } from "winston-elasticsearch";

const { colorize, json, timestamp, combine } = format;

//console
const consoleTransport = new transports.Console({
  level: "info",
  format: combine(timestamp(), json()),
});

//file system
// const fileTransport = (level, filename = "logs/info/info.log") => {
//   return new transports.File({
//     level: level || "info",
//     format: combine(timestamp(), json()),
//     filename: filename,
//   });
// };

//file with daily rotate
const fileTransport = (level, filename = "logs/info/info-%DATE%.log") => {
  return new DailyRotateFile({
    level: level || "info",
    format: combine(timestamp(), json()),
    filename: filename,
    datePattern: "YYYY-MM-DD-HH",
    zippedArchive: true,
    maxSize: "20m",
    maxFiles: "14d",
  });
};

const elasticSearchTransport = new ElasticsearchTransport({
  level: "http",
  clientOpts: {
    node: "http://localhost:9200",
  },
  indexPrefix: "log-express",
  indexSuffixPattern: "YYYY-MM-DD",
});

elasticSearchTransport.on("error", (error) => {
  console.error("Elasticsearch error:", error);
});

const infoFileTransport = fileTransport("info");
const errorFileTransport = fileTransport("error", "logs/error/error.log");

export {
  consoleTransport,
  infoFileTransport,
  errorFileTransport,
  elasticSearchTransport,
};

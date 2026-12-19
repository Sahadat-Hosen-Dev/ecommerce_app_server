import { format, transports } from "winston";

const { colorize, json, timestamp, combine } = format;

const consoleTransport = new transports.Console({
  level: "info",
  format: combine(timestamp(), json()),
});

export { consoleTransport };

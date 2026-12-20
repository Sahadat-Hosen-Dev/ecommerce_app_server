import { createLogger } from "winston";
import {
  consoleTransport,
  elasticSearchTransport,
  errorFileTransport,
  infoFileTransport,
} from "./transports";

const logger = createLogger({
  transports: [
    // consoleTransport,
    // infoFileTransport,
    // errorFileTransport,
    elasticSearchTransport,
  ],
});

export default logger;

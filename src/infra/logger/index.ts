import { createLogger } from "winston";
import { consoleTransport } from "./transports";

const logger = createLogger({
  transports: [consoleTransport],
});

export default logger;

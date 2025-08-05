import { createLogger, format, transports } from "winston";

export const log = createLogger({
  level: "info",
  format: format.combine(format.timestamp(), format.json()),
  transports: [
    new transports.Console(),
    new transports.File({ filename: "combined.log" }),
  ],
});

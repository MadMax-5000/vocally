import "dotenv/config";

import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { logServerWarning } from "../lib/logger";

const dev = process.env.NODE_ENV !== "production";

process.env.NEXT_PRIVATE_STANDALONE = "true";

const app = next({ dev });
const handle = app.getRequestHandler();

const PORT = parseInt(process.env.PORT || "3000", 10);

app.prepare().then(() => {
  const server = createServer((req, res) => {
    const parsedUrl = parse(req.url!, true);
    handle(req, res, parsedUrl);
  });

  const shutdown = (signal: string) => {
    logServerWarning("server.shutdown", { signal, port: PORT });
    server.close(() => process.exit(0));
  };

  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));

  server.listen(PORT, () => {
    logServerWarning("server.started", { port: PORT });
  });
});

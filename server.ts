import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = Number(process.env.PORT) || 3000;
const distDir = path.resolve(__dirname, "dist");

app.use(express.static(distDir, { extensions: ["html"] }));

app.use((_req, res) => {
  const notFoundPage = path.join(distDir, "404.html");
  if (fs.existsSync(notFoundPage)) {
    res.status(404).sendFile(notFoundPage);
    return;
  }
  const indexPage = path.join(distDir, "index.html");
  if (fs.existsSync(indexPage)) {
    res.sendFile(indexPage);
    return;
  }
  res.status(404).send("Not found");
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on http://0.0.0.0:${port}`);
});

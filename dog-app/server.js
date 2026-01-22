const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve arquivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Healthcheck (bom pra Kubernetes depois)
app.get("/healthz", (_req, res) => res.status(200).send("ok"));

app.listen(PORT, () => {
  console.log(`Dog app running on port ${PORT}`);
});

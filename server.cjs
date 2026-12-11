const express = require("express");
const { execFile } = require("node:child_process");
const path = require("node:path");
const os = require("node:os");
const fs = require("node:fs/promises");

const app = express();
app.use(express.json({ limit: "8mb" }));

const infoPath = path.join(__dirname, ".local-data", "screen-info.json");
const emptyInfo = { title: "", status: "", message: "", photo: "" };

app.get("/control", (req, res) => res.sendFile(path.join(__dirname, "control.html")));
app.get("/api/screen-info", async (req, res) => {
  res.set("Cache-Control", "no-store");
  try { res.json(JSON.parse(await fs.readFile(infoPath, "utf8"))); }
  catch (error) {
    if (error.code === "ENOENT") return res.json(emptyInfo);
    console.error(error); res.status(500).json({ error: "Impossible de lire les informations." });
  }
});
app.put("/api/screen-info", async (req, res) => {
  const { message, photo, title = "", status = "", mode = "message", photos = [] } = req.body || {};
  if (!["message", "photos"].includes(mode) || !Array.isArray(photos) || photos.length > 3 || photos.some(image => typeof image !== "string" || !/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(image)) || typeof title !== "string" || title.length > 80 || typeof status !== "string" || status.length > 120 || typeof message !== "string" || message.length > 500 || typeof photo !== "string" || (photo && !/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/.test(photo))) {
    return res.status(400).json({ error: "Message ou photo invalide." });
  }
  try {
    await fs.mkdir(path.dirname(infoPath), { recursive: true });
    await fs.writeFile(infoPath, JSON.stringify({ title, status, message, photo, mode, photos }));
    res.json({ success: true });
  } catch (error) { console.error(error); res.status(500).json({ error: "Impossible d’enregistrer." }); }
});

const home = os.homedir();
const tvCommand = path.join(home, "vidaa-test/.venv/bin/tv");

const commands = {
  youtube: ["app", "youtube"],
  netflix: ["app", "netflix"],
  prime: ["app", "amazon"],
  ps5: ["source", "hdmi3"],
  hdmi1: ["source", "hdmi1"],
  hdmi2: ["source", "hdmi2"],
};

app.post("/api/launch/:name", (req, res) => {
  const command = commands[req.params.name];

  if (!command) {
    return res.status(400).json({ error: "Application inconnue" });
  }

  execFile(
    command[0] === "source"
      ? path.join(home, "vidaa-test/.venv/bin/python")
      : tvCommand,
    [
      ...(command[0] === "source" ? [path.join(__dirname, "launch-source.py")] : []),
      "--ip", "10.0.0.122", ...command,
    ],
    {
      env: {
        ...process.env,
        PYTHONPATH: path.join(home, "vidaa-test/python-fix"),
      },
      timeout: 15000,
    },
    (error, stdout, stderr) => {
      if (error) {
        console.error(stderr || error.message);
        return res.status(500).json({ error: "Commande VIDAA échouée" });
      }

      console.log(stdout);
      res.json({ success: true });
    }
  );
});

app.listen(3001, "0.0.0.0", () => {
  console.log("Serveur VIDAA actif sur le port 3001");
  for (const addresses of Object.values(os.networkInterfaces())) {
    for (const address of addresses || []) {
      if (address.family === "IPv4" && !address.internal) console.log(`Page de contrôle : http://${address.address}:3001/control`);
    }
  }
});

require("dotenv").config();
const express = require("express");
const qrcode = require("qrcode-terminal");
const { Client, LocalAuth } = require("whatsapp-web.js");

const PORT = process.env.PORT || 3000;
const API_SECRET = process.env.API_SECRET || "change-this-secret";
const GROUP_NAME = process.env.WHATSAPP_GROUP_NAME || "ACM-W Community Team";

const app = express();
app.use(express.json());

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: {
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  }
});

let isReady = false;

client.on("qr", qr => {
  console.log("Scan this QR from WhatsApp > Linked devices:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  isReady = true;
  console.log("WhatsApp client is ready.");
});

client.initialize();

async function findGroupChat() {
  const chats = await client.getChats();
  return chats.find(chat => chat.isGroup && chat.name.trim().toLowerCase() === GROUP_NAME.trim().toLowerCase());
}

app.get("/", (req, res) => {
  res.json({ ok: true, ready: isReady, groupName: GROUP_NAME });
});

app.post("/send-task", async (req, res) => {
  try {
    if (req.headers["x-api-secret"] !== API_SECRET) {
      return res.status(401).json({ ok: false, error: "Unauthorized" });
    }

    if (!isReady) {
      return res.status(503).json({ ok: false, error: "WhatsApp client not ready. Scan QR first." });
    }

    const group = await findGroupChat();
    if (!group) {
      return res.status(404).json({ ok: false, error: `Group not found: ${GROUP_NAME}` });
    }

    const b = req.body || {};
    const message =
`📌 *New ACM-W Task Assigned*

*Task ID:* ${b.taskId || "-"}
*Assigned To:* ${b.assignedTo || "-"}
*SEM:* ${b.sem || "-"}
*Event:* ${b.event || "-"}
*Event Date:* ${b.eventDate || "-"}
*Category:* ${b.category || "-"}
*Task:* ${b.task || "-"}
*Due Date:* ${b.dueDate || "-"}
*Priority:* ${b.priority || "-"}
*Status:* ${b.status || "-"}
*Waiting On:* ${b.waitingOn || "-"}

${b.remarks ? `*Remarks:* ${b.remarks}\n\n` : ""}Please update the tracker once done.`;

    await group.sendMessage(message);
    res.json({ ok: true, message: "Sent to WhatsApp group" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

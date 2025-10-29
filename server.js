import express from "express";
import cors from "cors";
import { detectIntent } from "./aiRouter.js";
import { translateText } from "./translator.js";
import { getCountryTime } from "./utils/timezone.js";
import { speakText, listenToVoice } from "./voice.js";
import { saveBackup } from "./backup.js";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/message", async (req, res) => {
  try {
    const { message, language, country } = req.body;

    const intent = await detectIntent(message);
    let aiResponse = "";

    if (intent === "study") {
      aiResponse = "🧠 DeepSeek is analyzing your study query...";
    } else if (intent === "funny") {
      aiResponse = "😂 Claude is ready for fun chat!";
    } else if (intent === "backup") {
      aiResponse = "💾 Your data is being backed up.";
      await saveBackup(message);
    } else {
      aiResponse = "🌍 GyaanGPT AI is processing...";
    }

    const translated = await translateText(aiResponse, language);
    const currentTime = getCountryTime(country);
    const audioUrl = await speakText(translated);

    res.json({
      intent,
      aiResponse: translated,
      time: currentTime,
      voice: audioUrl,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => console.log("⚡ GyaanGPT AI Server running on port 3000"));
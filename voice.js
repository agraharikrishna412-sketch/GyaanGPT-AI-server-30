import fetch from "node-fetch";

export async function speakText(text) {
  const res = await fetch("https://api.elevenlabs.io/v1/text-to-speech", {
    method: "POST",
    headers: {
      "xi-api-key": "YOUR_ELEVENLABS_API_KEY",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      text,
      voice_settings: { stability: 0.3, similarity_boost: 0.7 }
    })
  });
  return res.url;
}

export async function listenToVoice(audioUrl) {
  return "Voice-to-text feature will be connected soon 🔊";
}
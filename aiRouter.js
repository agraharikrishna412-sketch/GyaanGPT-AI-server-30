import fetch from "node-fetch";

export async function detectIntent(message) {
  const response = await fetch("https://api.cohere.ai/classify", {
    method: "POST",
    headers: {
      "Authorization": "Bearer YOUR_COHERE_API_KEY",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "large",
      inputs: [message],
      examples: [
        { text: "Explain gravity", label: "study" },
        { text: "Solve this question", label: "study" },
        { text: "Tell me a joke", label: "funny" },
        { text: "Crack a meme", label: "funny" },
        { text: "Save my progress", label: "backup" },
        { text: "Store this note", label: "backup" }
      ]
    })
  });

  const data = await response.json();
  return data.classifications[0].prediction;
}
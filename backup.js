import fs from "fs";

export async function saveBackup(message) {
  const log = `[${new Date().toLocaleString()}] ${message}\n`;
  fs.appendFileSync("chat_backup.txt", log, "utf8");
}
import { Client, Collection, GatewayIntentBits } from "discord.js";
import { readdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { config } from "./config.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
  ],
});

// --- Load commands ---
client.commands = new Collection();
const commandsPath = join(__dirname, "commands");
for (const file of readdirSync(commandsPath).filter((f) => f.endsWith(".js"))) {
  const command = await import(pathToFileURL(join(commandsPath, file)).href);
  if ("data" in command.default && "execute" in command.default) {
    client.commands.set(command.default.data.name, command.default);
  } else {
    console.warn(`⚠️  Command at ${file} is missing "data" or "execute".`);
  }
}

// --- Load events ---
const eventsPath = join(__dirname, "events");
for (const file of readdirSync(eventsPath).filter((f) => f.endsWith(".js"))) {
  const event = await import(pathToFileURL(join(eventsPath, file)).href);
  const handler = (...args) => event.default.execute(...args);
  if (event.default.once) {
    client.once(event.default.name, handler);
  } else {
    client.on(event.default.name, handler);
  }
}

// --- Global safety nets ---
process.on("unhandledRejection", (err) => console.error("Unhandled promise rejection:", err));
process.on("uncaughtException", (err) => console.error("Uncaught exception:", err));

client.login(config.token);

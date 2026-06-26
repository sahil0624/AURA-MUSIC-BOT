import { REST, Routes } from "discord.js";
import { readdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";
import { config } from "./config.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

const commands = [];
const commandsPath = join(__dirname, "commands");
for (const file of readdirSync(commandsPath).filter((f) => f.endsWith(".js"))) {
  const command = await import(pathToFileURL(join(commandsPath, file)).href);
  if ("data" in command.default) commands.push(command.default.data.toJSON());
}

const rest = new REST().setToken(config.token);

try {
  console.log(`🔄 Registering ${commands.length} slash commands...`);
  await rest.put(
    Routes.applicationGuildCommands(config.clientId, config.guildId),
    { body: commands }
  );
  console.log("✅ Slash commands registered successfully.");
} catch (error) {
  console.error(error);
}

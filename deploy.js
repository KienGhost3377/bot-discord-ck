const { REST, Routes, SlashCommandBuilder } = require("discord.js");

const TOKEN = "MTQ4Mjc5NDIwOTA1MTE1MjUyOA.GoDbAP.1v-bmeGmTwFJFlWYnbeOClUw41afAM3ZOEQhpM";
const CLIENT_ID = "1482794209051152528";
const GUILD_ID = "1481308206499106828";

const commands = [
new SlashCommandBuilder()
.setName("painel")
.setDescription("Criar painel de registro")
].map(c => c.toJSON());

const rest = new REST({ version: "10" }).setToken(TOKEN);

rest.put(
Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
{ body: commands }
).then(() => console.log("Comando criado"));
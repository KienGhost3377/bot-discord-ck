const { 
Client, 
GatewayIntentBits,
Events,
ActionRowBuilder,
ButtonBuilder,
ButtonStyle,
ModalBuilder,
TextInputBuilder,
TextInputStyle
} = require('discord.js');

const client = new Client({
intents: [
GatewayIntentBits.Guilds,
GatewayIntentBits.GuildMembers
]
});

const TOKEN = "MTQ4Mjc5NDIwOTA1MTE1MjUyOA.GgrZ0j.gvLp040ouk7u5sKs4-Bd72eWajkb_USnYzbf-c";
const CARGO_MEMBRO = "1481308206872527022";
const CANAL_LOG = "1481310025921200279";

client.once("ready", () => {
console.log("Bot online!");
});

client.on(Events.InteractionCreate, async interaction => {

if (interaction.isChatInputCommand()) {

if (interaction.commandName === "painel") {

const botao = new ActionRowBuilder().addComponents(
new ButtonBuilder()
.setCustomId("registrar")
.setLabel("Registrar")
.setStyle(ButtonStyle.Success)
);

await interaction.reply({
content:"📋 **REGISTRO DA FACÇÃO**\n\nClique no botão abaixo para se registrar.",
components:[botao]
});

}

}

if (interaction.isButton()) {

if (interaction.customId === "registrar") {

const modal = new ModalBuilder()
.setCustomId("registro")
.setTitle("Registro");

const nome = new TextInputBuilder()
.setCustomId("nome")
.setLabel("Seu nome")
.setStyle(TextInputStyle.Short);

const id = new TextInputBuilder()
.setCustomId("id")
.setLabel("Seu ID")
.setStyle(TextInputStyle.Short);

const recrutador = new TextInputBuilder()
.setCustomId("recrutador")
.setLabel("Quem recrutou?")
.setStyle(TextInputStyle.Short);

const row1 = new ActionRowBuilder().addComponents(nome);
const row2 = new ActionRowBuilder().addComponents(id);
const row3 = new ActionRowBuilder().addComponents(recrutador);

modal.addComponents(row1,row2,row3);

await interaction.showModal(modal);

}

}

if (interaction.isModalSubmit()) {

if (interaction.customId === "registro") {

const nome = interaction.fields.getTextInputValue("nome");
const id = interaction.fields.getTextInputValue("id");
const recrutador = interaction.fields.getTextInputValue("recrutador");

await interaction.member.roles.add(CARGO_MEMBRO);

try{
await interaction.member.setNickname(`${nome} | ${id}`);
}catch{}

const canal = await client.channels.fetch(CANAL_LOG);

await canal.send(`📋 **NOVO REGISTRO**

👤 Usuário: ${interaction.user}
📛 Nome: ${nome}
🆔 ID: ${id}
📌 Recrutador: ${recrutador}
`);

await interaction.reply({
content:"✅ Registro enviado para a facção.",
ephemeral:true
});

}

}

});

client.login(process.env.TOKEN);
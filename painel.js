const { Client, GatewayIntentBits, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

const client = new Client({
intents: [GatewayIntentBits.Guilds]
});

const TOKEN = "MTQ4Mjc5NDIwOTA1MTE1MjUyOA.GgrZ0j.gvLp040ouk7u5sKs4-Bd72eWajkb_USnYzbf-c";
const CANAL = "1481308207636025459";

client.once('ready', async () => {

const canal = await client.channels.fetch(CANAL);

const botao = new ActionRowBuilder().addComponents(
new ButtonBuilder()
.setCustomId("registrar")
.setLabel("Registrar")
.setStyle(ButtonStyle.Success)
);

canal.send({
content:"📋 **REGISTRO DA FACÇÃO**\n\nClique no botão abaixo para se registrar.",
components:[botao]
});

});

client.login(MTQ4Mjc5NDIwOTA1MTE1MjUyOA.G6B1xx.ouovYcSluiAVRWzyj5wbzM_iasiOxH2zxYvsKg);
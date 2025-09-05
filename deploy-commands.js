const { REST, Routes } = require('discord.js');
const fs = require('node:fs');
const path = require('node:path');
require('dotenv').config(); // Garante que o .env seja carregado primeiro
const config = require('./config.js');

const commands = [];
const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
    const commandsPath = path.join(foldersPath, folder);
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const command = require(filePath);
        if ('data' in command && 'execute' in command) {
            commands.push(command.data.toJSON());
        } else {
            console.log(`[AVISO] O comando em ${filePath} está faltando a propriedade "data" ou "execute" necessária.`);
        }
    }
}

const rest = new REST().setToken(config.bot.token);

(async () => {
    try {
        console.log(`Começou a recarregar ${commands.length} comandos de aplicação (/) .`);

        const data = await rest.put(
            Routes.applicationGuildCommands('SEU_ID_DO_BOT', config.bot.guildId), // Substitua 'SEU_ID_DO_BOT'
            { body: commands },
        );

        console.log(`Recarregou com sucesso ${data.length} comandos de aplicação (/).`);
    } catch (error) {
        console.error(error);
    }
})();
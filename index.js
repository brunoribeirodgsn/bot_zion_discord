const fs = require('node:fs'); const path = require('node:path');
const { Client, Collection, GatewayIntentBits, REST, Routes, ActivityType, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, user, displayAvatarURL } = require('discord.js');
const config = require('./config.js');
const client = new Client({ 
    intents: [ 
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildVoiceStates
    ] });

// =============== FUNÇÃO ATUALIZAR CONTADOR ===============
async function atualizarContador(guild) {
    const canalContador = guild.channels.cache.get("1412891853597966337"); // ID do canal de voz
    if (!canalContador) return;

    const totalMembros = guild.memberCount;
    await canalContador.setName(`👥 Membros: ${totalMembros}`);
}

// =============== QUANDO O USUÁRIO ENTRA ===============
client.on("guildMemberAdd", async (member) => {
    const canal = member.guild.channels.cache.get("951577343552544818"); // ID do canal de boas-vindas
    if (!canal) return;

    const embed = new EmbedBuilder()
        .setColor("#00FF00")
        .setTitle("📥 ziON Design | Entrada")
        .setDescription(`Bem-vindo(a) ${member}! Você acaba de entrar no **ziON Designer**.\nAtualmente estamos com **${member.guild.memberCount}** membros.\n\nCaso você deseje ser redirecionado para o **Ticket** da loja, clique no botão abaixo, ou se deseja verificar as avaliações da loja, clique no segundo botão.`)
        .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 64 }))
        .setImage("https://media.discordapp.net/attachments/1064645682587238520/1065300441920974918/image.png?ex=68b9b859&is=68b866d9&hm=85eb1a6e508dad675105bac5c8e15cc24ff257f8964bd2e67dd7fb0f7ab30459&=&format=webp&quality=lossless&width=1284&height=213") // imagem da loja
        .setFooter({ text: `ID do membro: ${member.id}` });

    const botoes = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
            .setLabel("🎫 Abrir Ticket")
            .setStyle(ButtonStyle.Link)
            .setURL("https://discord.com/channels/620618348404801536/1016019340539219998"),
        new ButtonBuilder()
            .setLabel("⭐ Avaliações")
            .setStyle(ButtonStyle.Link)
            .setURL("https://discord.com/channels/620618348404801536/940409989812596798")
    );

    canal.send({ embeds: [embed], components: [botoes] });

    // Atualiza contador
    atualizarContador(member.guild);
});

// =============== QUANDO O USUÁRIO SAI ===============
client.on("guildMemberRemove", async (member) => {
    const canal = member.guild.channels.cache.get("951578819150630982"); // ID do canal de saída
    if (!canal) return;

    const embed = new EmbedBuilder()
        .setColor("#FF0000")
        .setTitle("📤 ziON Design | Saída")
        .setDescription(`O usuário **${member.user.tag}** saiu do servidor.\nAgora estamos com **${member.guild.memberCount}** membros.`)
        .setFooter({ text: `ID do membro: ${member.id}` });

    canal.send({ embeds: [embed] });

    // Atualiza contador
    atualizarContador(member.guild);
});

// =============== COMANDOS ===============
client.commands = new Collection();
const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);

for (const folder of commandFolders) {
    const commandsPath = path.join(foldersPath, folder);
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const command = require(filePath);
        if ('data' in command && 'execute' in command) {
            client.commands.set(command.data.name, command);
        } else {
            console.log(`[AVISO] O comando em ${filePath} está faltando a propriedade "data" ou "execute".`);
        }
    }
}

// =============== READY ===============
client.once('clientReady', async () => { // <- corrigido
    console.log(`\n\n✅ Pronto! Logado como ${client.user.tag}\n\n`);

    // Lista de atividades
    const activities = [
        { name: 'ziON Designer', type: ActivityType.Listening },
        { name: 'seus comandos /help', type: ActivityType.Playing },
        { name: 'o servidor crescer 🚀', type: ActivityType.Watching },
        { name: 'um design novo 💻', type: ActivityType.Streaming, url: 'https://twitch.tv/ziON' } // streaming precisa de URL
    ];

    let i = 0;
    setInterval(() => {
        const activity = activities[i];
        if (activity.type === ActivityType.Streaming) {
            client.user.setActivity(activity.name, { type: activity.type, url: activity.url });
        } else {
            client.user.setActivity(activity.name, { type: activity.type });
        }
        i = (i + 1) % activities.length;
    }, 10 * 1000); // troca a cada 10 segundos

    // 🔄 Deploy automático dos comandos
    const commands = client.commands.map(cmd => cmd.data.toJSON());
    const rest = new REST({ version: '10' }).setToken(config.bot.token);

    try {
        console.log(`Começou a recarregar ${commands.length} comandos de aplicação (/)\n\n`);
        await rest.put(
            Routes.applicationGuildCommands(config.bot.clientId, config.bot.guildId),
            { body: commands }
        );
        console.log(`✅ Recarregou com sucesso ${commands.length} comandos de aplicação (/)\n\n`);
    } catch (error) {
        console.error(error);
    }
});

// =============== INTERAÇÕES ===============
client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);
    if (!command) return;

    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(error);
        if (interaction.replied || interaction.deferred) {
            await interaction.reply({ content: 'Ocorreu um erro ao executar este comando!', ephemeral: true });
        } else {
            await interaction.reply({ content: 'Ocorreu um erro ao executar este comando!', ephemeral: true });
        }
    }
});

client.login(config.bot.token);

const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Mostra a lista de comandos disponíveis'),

    async execute(interaction) {
        const helpEmbed = new EmbedBuilder()
            .setColor('#2aff00')
            .setTitle('📖 Lista de Comandos')
            .setDescription('Aqui estão os comandos disponíveis do bot:')
            .addFields(
                { name: '⚙️ Misc', value: '`/clear`, `/embed`, `/help`, `/text`', inline: false },
                { name: '🛠️ Moderação', value: '`/ban`, `/kick`, `/mute`', inline: false },
                { name: '🎫 Tickets', value: '`/ticket`, `/close`', inline: false }
            )
            .setFooter({ text: 'Use /help <comando> para mais detalhes (se disponível)' })
            .setTimestamp();

        await interaction.reply({ embeds: [helpEmbed], ephemeral: true });
    }
};

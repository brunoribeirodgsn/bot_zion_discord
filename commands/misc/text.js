const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags, Permissions } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName('texto')
        .setDescription('Envia uma mensagem de texto simples.')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator) // só admins podem ver/use
        .addStringOption(option =>
            option.setName('mensagem')
                .setDescription('O texto que você quer enviar.')
                .setRequired(true)),
    async execute(interaction) {
        const mensagem = interaction.options.getString('mensagem');
        await interaction.reply(mensagem);
    },
};

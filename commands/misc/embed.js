const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits, Permissions } = require('discord.js');
const config = require('../../config.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('embed')
        .setDescription('Envia uma mensagem de embed personalizada.')
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator)
        .addStringOption(option =>
            option.setName('titulo')
                .setDescription('O título do embed.')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('descricao')
                .setDescription('A descrição do embed.')
                .setRequired(true))
        .addStringOption(option =>
            option.setName('cor')
                .setDescription('A cor da barra lateral do embed (ex: #2aff00).')
                .setRequired(false))
        .addStringOption(option =>
            option.setName('imagem')
                .setDescription('URL da imagem para o embed.')
                .setRequired(false)),
    async execute(interaction) {
        const titulo = interaction.options.getString('titulo');
        const descricao = interaction.options.getString('descricao');
        const cor = interaction.options.getString('cor') || config.embed.defaultColor;
        const imagem = interaction.options.getString('imagem');

        const embed = new EmbedBuilder()
            .setTitle(titulo)
            .setDescription(descricao)
            .setColor(cor)
            .setTimestamp();

        if (imagem) embed.setImage(imagem);

        try {
            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error('Erro ao enviar embed:', error);
        }
    },
};

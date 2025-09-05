const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags, Permissions } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("clear")
        .setDescription("Apaga uma quantidade de mensagens do chat")
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator) // só admins podem ver/use
        .addIntegerOption(option =>
            option
                .setName("quantidade")
                .setDescription("Número de mensagens para apagar")
                .setRequired(true)
        ),

    async execute(interaction) {
        const quantidade = interaction.options.getInteger("quantidade");

        if (quantidade < 1 || quantidade > 100) {
            return interaction.reply({
                content: "⚠️ Informe um número entre **1 e 1000**.",
                flags: MessageFlags.Ephemeral
            });
        }

        // defer para evitar "Interaction already acknowledged"
        await interaction.deferReply({ flags: MessageFlags.Ephemeral });

        try {
            const mensagens = await interaction.channel.bulkDelete(quantidade, true);

            await interaction.editReply({
                content: `🧹 Foram apagadas **${mensagens.size}** mensagens!`
            });
        } catch (err) {
            console.error(err);
            await interaction.editReply({
                content: "❌ Não consegui apagar as mensagens. Verifique minhas permissões."
            });
        }
    }
};

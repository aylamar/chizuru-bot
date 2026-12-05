import { Events, Guild } from 'discord.js';
import { prisma } from '../../services/index.js';
import { Bot } from '../../structures/bot.js';
import { Event } from '../../structures/event.js';

export default new Event({
    name: Events.GuildCreate,
    execute: async (client: Bot, guild: Guild) => {
        if (!guild || !guild.id) return;
        try {
            await prisma.guild.upsert({
                where: { guildId: guild.id },
                create: { guildId: guild.id },
                update: { guildId: guild.id },
            });
            client.logger.info(
                `Joined ${guild.name} (${guild.id}), and successfully created a record in the database.`,
                { label: 'event' }
            );
        } catch (err) {
            client.logger.error(
                `Joined ${guild.name} (${guild.id}), errored while creating a record in the database.`,
                { label: 'event' }
            );
            client.logger.error(err);
        }
    },
});

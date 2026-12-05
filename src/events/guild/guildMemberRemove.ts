import { Events, GuildMember, PartialGuildMember } from 'discord.js';
import { Prisma } from '../../generated/prisma/client.js';
import { prisma } from '../../services/index.js';
import { Bot } from '../../structures/bot.js';
import { Event } from '../../structures/event.js';

// Requires the Server Members privileged intent; see PRIVILEGED_INTENTS in structures/bot.ts
export default new Event({
    name: Events.GuildMemberRemove,
    execute: async (client: Bot, member: GuildMember | PartialGuildMember) => {
        if (!member || !member.id) return;
        try {
            await prisma.user.update({
                where: { userId: member.id },
                data: { guilds: { disconnect: { guildId: member.guild.id } } },
            });
            client.logger.info(
                `${member.user.tag} (${member.user.id}) left ${member.guild.name}, successfully disconnected them from the guild`,
                { label: 'event' }
            );
        } catch (err) {
            // users are only stored once they've sent a message, so most members won't have a record
            if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2025') {
                client.logger.debug(
                    `${member.user.tag} (${member.user.id}) left ${member.guild.name}, no user record to update`,
                    { label: 'event' }
                );
                return;
            }
            client.logger.error(
                `Left ${member.guild.name} (${member.guild.id}), errored while disconnected a user in the database`,
                { label: 'event' }
            );
            client.logger.error(err);
        }
    },
});

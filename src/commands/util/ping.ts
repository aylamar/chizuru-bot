import { Chizuru } from '../../interfaces/index.js';
import { Command } from '../../structures/command.js';
import { replyMessage } from '../../utils/index.js';

export default new Command({
    name: 'ping',
    description: 'Replies with the latency between the bot and Discord',
    isDisabled: false,
    dmPermission: false,
    defaultMemberPermissions: ['SendMessages'],
    module: Chizuru.CommandModule.Global,
    options: [],

    execute: async (client, interaction) => {
        let curTime = Date.now();
        let ping = curTime - interaction.createdTimestamp;

        let msg = `:ping_pong: ~${ping}ms delay between when you ran the command and when I received it.`;
        return await replyMessage(interaction, msg);
    },
});

import 'package:mineral/api.dart';

import 'package:mineral_landing_snippets/docs/mon_bot/lib/settings/guild_settings.dart';

GuildStore<BotSettings> open(Client client) {
  // #region open
  final settings = client.guildStore(
    name: 'settings',
    decode: BotSettings.fromJson,
    encode: (value) => value.toJson(),
    defaults: BotSettings.new,
    eraseOnLeave: true,
  );
  // #endregion
  return settings;
}

Future<void> write(
  GuildStore<BotSettings> settings,
  GuildCommandContext ctx,
  CommandOptions options,
) async {
  // #region update
  final channel = options.require<GuildTextChannel>('channel');

  await settings.update(
    ctx.guild.id,
    (current) => BotSettings(logChannelId: channel.id),
  );
  await ctx.interaction.reply(
    builder: MessageBuilder.text('Salon des logs enregistré.'),
    ephemeral: true,
  );
  // #endregion
}

void read(Client client, GuildStore<BotSettings> settings) {
  // #region read
  client.events.guild.memberAdd((member, guild) async {
    final current = await settings.get(guild.id);
    final channelId = current.logChannelId;
    if (channelId == null) {
      return;
    }

    final logs = await guild.channels.get<GuildTextChannel>(channelId.value);
    await logs?.send(
      MessageBuilder.text('${member.username} a rejoint le serveur.'),
    );
  });
  // #endregion
}

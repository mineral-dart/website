import 'package:mineral/api.dart';

Future<void> readGuild(GuildCommandContext ctx, CommandOptions options) async {
  // #region read
  final guild = ctx.guild;
  final owner = await guild.resolveOwner();

  await ctx.interaction.reply(
    builder: MessageBuilder.text(
      '**${guild.name}**, created on ${guild.createdAt}, owner: $owner',
    ),
  );
  // #endregion
}

Future<void> updateGuild(Guild guild) async {
  // #region update
  await guild.setName('Mineral EN', reason: 'Rename');
  await guild.setDescription('The English-speaking Mineral server');
  await guild.channels.setSystemChannel('1091121140090535958');
  // #endregion
}

Future<void> specialChannels(Guild guild) async {
  // #region channels
  final system = await guild.channels.resolveSystemChannel();
  final rules = await guild.channels.resolveRulesChannel();
  final afk = await guild.channels.resolveAfkChannel();
  // #endregion
  print([system, rules, afk]);
}

Future<void> listEvents(GuildCommandContext ctx, CommandOptions options) async {
  // #region scheduled_list
  final events = await ctx.guild.scheduledEvents.fetch();

  final lines = events.values
      .map((event) => '- **${event.name}**: ${event.scheduledStartTime}')
      .join('\n');

  await ctx.interaction.reply(
    builder: MessageBuilder.text(lines.isEmpty ? 'No events.' : lines),
    ephemeral: true,
  );
  // #endregion
}

Future<void> createEvent(Guild guild) async {
  // #region scheduled_create
  final event = await guild.scheduledEvents.create(
    name: 'Mineral workshop',
    privacyLevel: GuildScheduledEventPrivacyLevel.guildOnly,
    entityType: GuildScheduledEventEntityType.voice,
    channelId: '1091121140090535960',
    scheduledStartTime: DateTime.now().add(const Duration(days: 7)),
    description: 'Write your first bot',
  );
  // #endregion
  print(event.id);
}

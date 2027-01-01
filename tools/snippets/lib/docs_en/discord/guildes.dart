import 'package:mineral/api.dart';

Future<void> readGuild(GuildCommandContext ctx, CommandOptions options) async {
  // #region read
  final guild = await ctx.resolveServer();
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
  final guild = await ctx.resolveServer();
  final events = await guild.scheduledEvents.fetch();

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

Future<void> searchMessages(Guild guild) async {
  // #region search
  try {
    final result = await guild.searchMessages(
      const MessageSearchQuery(
        content: 'release',
        has: [MessageSearchHas.image],
        sortBy: MessageSearchSortBy.timestamp,
        sortOrder: MessageSearchSortOrder.desc,
        limit: 10,
      ),
    );

    print('${result.totalResults} results');
    for (final message in result.messages) {
      print('${message.createdAt}: ${message.content}');
    }
  } on MessageSearchIndexNotReady catch (error) {
    // Discord has not indexed the guild yet: try again later.
    print('Try again in ${error.retryAfter.inSeconds} s');
  }
  // #endregion
}

void inviteTargets(Client client) {
  // #region invite_targets
  client.events.inviteCreate((invite) async {
    await invite.addTargetUser('1091121140090535956');
    await invite.bulkAddTargetUsers([
      '1091121140090535957',
      '1091121140090535958',
    ]);

    final allowed = await invite.fetchTargetUsers();
    print('${invite.code}: ${allowed.length} allowed users');

    await invite.removeTargetUser('1091121140090535956');
  });
  // #endregion
}

import 'package:mineral/api.dart';

Future<void> getChannels(Guild guild) async {
  // #region get
  final channel = await guild.channels.get<GuildTextChannel>(
    '1091121140090535958',
  );
  print(channel?.name);

  final channels = await guild.channels.fetch();
  final texts = channels.values.whereType<GuildTextChannel>();
  // #endregion
  print(texts.length);
}

Future<void> fromContext(
  GuildCommandContext ctx,
  CommandOptions options,
) async {
  // #region context
  final channel = await ctx.resolveChannel();
  if (channel is GuildTextChannel) {
    await channel.setRateLimitPerUser(const Duration(seconds: 10));
  }
  // #endregion
  await ctx.interaction.reply(
    builder: MessageBuilder.text('Slow mode enabled.'),
  );
}

Future<void> createChannels(Guild guild) async {
  // #region create
  final category = await guild.channels.create<GuildCategoryChannel>(
    ChannelBuilder.category()..setName('Support'),
  );

  final text = await guild.channels.create<GuildTextChannel>(
    ChannelBuilder.text()
      ..setName('help')
      ..setTopic('Ask your questions here')
      ..setParentId(category.id.value),
    reason: 'New support area',
  );

  final voice = await guild.channels.create<GuildVoiceChannel>(
    ChannelBuilder.voice()
      ..setName('Support voice')
      ..setUserLimit(5)
      ..setParentId(category.id.value),
  );
  // #endregion
  print([text, voice]);
}

Future<void> updateChannel(GuildTextChannel channel) async {
  // #region update
  await channel.setName('announcements');
  await channel.setDescription('Server news');
  await channel.setNsfw(false);
  await channel.setPosition(0);
  // #endregion
}

Future<void> updateWithBuilder(GuildTextChannel channel) async {
  // #region update_builder
  await channel.update(
    ChannelBuilder(null)
      ..setName('announcements')
      ..setTopic('Server news'),
    reason: 'Reorganization',
  );
  // #endregion
}

Future<void> deleteChannel(GuildTextChannel channel) async {
  // #region delete
  await channel.delete(reason: 'Channel archived');
  // #endregion
}

Future<void> parentCategory(GuildTextChannel channel) async {
  // #region category
  final category = await channel.resolveCategory();
  print(category?.name ?? 'No category');
  // #endregion
}

Future<void> visibleChannels(Guild guild) async {
  // #region obfuscated
  final channels = await guild.channels.fetch();

  final visible = channels.values.whereType<GuildChannel>().where(
    (channel) => !channel.isObfuscated,
  );

  for (final channel in visible) {
    final flags = channel.properties.channelFlags;
    print('${channel.name}: spoiler=${flags.contains(ChannelFlag.spoiler)}');
  }
  // #endregion
}

Future<void> sendDirectMessage(User user) async {
  // #region dm
  final dm = await user.createDm();
  await dm.send(MessageBuilder.text('Hello, a word from the server.'));
  // #endregion
}

Future<void> access(GuildTextChannel ticket, Guild guild, Member member) async {
  // #region overwrites
  await ticket.setPermissionOverwrite(
    ChannelPermissionOverwrite.role(guild.id, deny: [Permission.viewChannel]),
  );
  await ticket.setPermissionOverwrite(
    ChannelPermissionOverwrite.member(
      member.id,
      allow: [Permission.viewChannel, Permission.sendMessages],
    ),
    reason: 'Access to the ticket',
  );

  await ticket.removePermissionOverwrite(member.id, reason: 'Ticket closed');
  // #endregion
}

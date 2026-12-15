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
  final channel = ctx.channel;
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

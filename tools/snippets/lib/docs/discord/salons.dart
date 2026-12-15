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
    builder: MessageBuilder.text('Mode lent activé.'),
  );
}

Future<void> createChannels(Guild guild) async {
  // #region create
  final category = await guild.channels.create<GuildCategoryChannel>(
    ChannelBuilder.category()..setName('Support'),
  );

  final text = await guild.channels.create<GuildTextChannel>(
    ChannelBuilder.text()
      ..setName('aide')
      ..setTopic('Posez vos questions ici')
      ..setParentId(category.id.value),
    reason: 'Nouvel espace de support',
  );

  final voice = await guild.channels.create<GuildVoiceChannel>(
    ChannelBuilder.voice()
      ..setName('Vocal support')
      ..setUserLimit(5)
      ..setParentId(category.id.value),
  );
  // #endregion
  print([text, voice]);
}

Future<void> updateChannel(GuildTextChannel channel) async {
  // #region update
  await channel.setName('annonces');
  await channel.setDescription('Les nouveautés du serveur');
  await channel.setNsfw(false);
  await channel.setPosition(0);
  // #endregion
}

Future<void> updateWithBuilder(GuildTextChannel channel) async {
  // #region update_builder
  await channel.update(
    ChannelBuilder(null)
      ..setName('annonces')
      ..setTopic('Les nouveautés du serveur'),
    reason: 'Réorganisation',
  );
  // #endregion
}

Future<void> deleteChannel(GuildTextChannel channel) async {
  // #region delete
  await channel.delete(reason: 'Salon archivé');
  // #endregion
}

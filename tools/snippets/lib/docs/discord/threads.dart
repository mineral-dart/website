import 'package:mineral/api.dart';

Future<void> fromMessage(GuildMessage message) async {
  // #region from_message
  final thread = await message.createThread(
    ChannelBuilder.thread(ChannelType.guildPublicThread)..setName('Discussion'),
  );
  print(thread.id);
  // #endregion
}

Future<void> withoutMessage(GuildTextChannel channel) async {
  // #region without_message
  final thread = await channel.threads.createWithoutMessage(
    ChannelBuilder.thread(ChannelType.guildPublicThread)
      ..setName('Idées pour la v2'),
  );
  // #endregion
  print(thread.id);
}

Future<void> sendInThread(GuildTextChannel channel) async {
  // #region send
  final thread = await channel.threads
      .createWithoutMessage<PublicThreadChannel>(
        ChannelBuilder.thread(ChannelType.guildPublicThread)
          ..setName('Idées pour la v2'),
      );

  final message = await thread.send(
    MessageBuilder.text('Proposez vos idées ici.'),
  );
  await message.reactions.add(PartialEmoji.fromUnicode('💡'));
  // #endregion
}

// #region reply_in_thread
void answerInThreads(Client client) {
  client.events.guild.messageCreate((message) async {
    final channel = await message.resolveChannel();
    if (channel.type == ChannelType.guildPublicThread && !message.authorIsBot) {
      await message.reply(MessageBuilder.text('Bien reçu.'));
    }
  });
}
// #endregion

Future<void> privateThread(GuildTextChannel channel) async {
  // #region private
  final thread = await channel.threads
      .createWithoutMessage<PrivateThreadChannel>(
        ChannelBuilder.thread(ChannelType.guildPrivateThread)
          ..setName('Équipe')
          ..setAutoArchiveDuration(const Duration(hours: 24)),
      );

  await thread.send(MessageBuilder.text('Ce fil est réservé à l\'équipe.'));
  // #endregion
}

Future<void> listThreads(Guild guild, GuildTextChannel channel) async {
  // #region list
  final active = await guild.threads.fetchActives();
  print(active.publicChannels.length);
  print(active.privateChannels.length);

  final archived = await channel.threads.fetchPublicArchived();
  print(archived.values.map((thread) => thread.name));
  // #endregion
}

void syncThreads(Client client) {
  // #region list_sync
  client.events.guild.threadListSync((threads, guild) async {
    client.logger.info('${threads.length} fils synchronisés sur ${guild.name}');
  });
  // #endregion
}

Future<void> closeThread(PublicThreadChannel thread) async {
  // #region archive
  await thread.setLocked(true, reason: 'Sujet clos');
  await thread.setArchived(true, reason: 'Sujet clos');
  // #endregion
}

Future<void> threadMembers(PrivateThreadChannel thread, Member member) async {
  // #region members
  await thread.addMember(member.id);
  await thread.removeMember(member.id);
  // #endregion
}

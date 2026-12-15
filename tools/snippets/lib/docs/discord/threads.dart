import 'package:mineral/api.dart';
import 'package:mineral/events.dart';

Future<void> fromMessage(GuildMessage message) async {
  // #region from_message
  if (message is Message) {
    final thread = await message.createThread(
      ChannelBuilder.thread(ChannelType.guildPublicThread)
        ..setName('Discussion'),
    );
    print(thread.id);
  }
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
  final thread = await channel.threads.createWithoutMessage(
    ChannelBuilder.thread(ChannelType.guildPublicThread)
      ..setName('Idées pour la v2'),
  );

  if (thread is GuildChannel) {
    final guildThread = thread as GuildChannel;
    await guildThread.methods.send(
      guildId: guildThread.guildId,
      builder: MessageBuilder.text('Proposez vos idées ici.'),
    );
  }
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

// #region events
final class ThreadOpened extends GuildThreadCreateEvent {
  @override
  Future<void> handle(Guild guild, ThreadChannel channel) async {
    final system = await guild.channels.resolveSystemChannel();
    await system?.send(MessageBuilder.text('Nouveau fil : <#${channel.id}>'));
  }
}
// #endregion
